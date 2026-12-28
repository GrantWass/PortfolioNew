// The 3D desk. Loaded only when a browser can show it, see Desk.jsx.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

// Where each spot sits: the node names three.js gives the model's objects start like this.
const OWNERS = [["Monitor", "screen"], ["Keyboard", "screen"], ["Globe", "globe"], ["Plant", "plant"], ["Cabinet", "plant"], ["Shoe", "shoes"]];
const ownerOf = (object) => {
  for (let o = object; o; o = o.parent) {
    const hit = OWNERS.find(([start]) => o.name.startsWith(start));
    if (hit) return hit[1];
  }
  return null;
};

// Lays a picture over four corners (top left, top right, bottom left, bottom right) of a part of the model.
function picture(corners, texture) {
  const shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.Float32BufferAttribute(corners.flat(), 3));
  shape.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 0, 0, 1, 0], 2));
  shape.setIndex([0, 2, 1, 2, 3, 1]);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
}

export async function startDesk({ canvas, onMove, onPick, onHover }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.6;
  const sun = new THREE.DirectionalLight("#fff4e6", 2.2);
  sun.position.set(-2.5, 5, 3.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 6;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
  scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  floor.receiveShadow = true;
  scene.add(floor);

  const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 50);
  camera.position.set(0.9, 3.05, 4.85);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(-0.02, 0.66, 0);
  Object.assign(controls, { enableZoom: false, enablePan: false, enableDamping: true, minPolarAngle: 0.7, maxPolarAngle: 1.45, rotateSpeed: 0.6, minAzimuthAngle: -0.65, maxAzimuthAngle: 0.85 });
  controls.update();

  const textures = new THREE.TextureLoader();
  const [gltf, screen, photo] = await Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync("/desk.glb"),
    textures.loadAsync("/desk-screen.webp"),
    textures.loadAsync("/desk-photo.webp"),
  ]);
  const model = gltf.scene;
  model.rotation.y = Math.PI / 2;
  const box = {};
  const find = (start) => { let hit; model.traverse((o) => { if (!hit && o.name.startsWith(start)) hit = o; }); return hit; };
  model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  scene.add(model);
  // Offsets are the original positions of the monitor and frame inside their groups.
  const place = (group, offset, corners, texture) => { const m = picture(corners, texture); m.position.set(...offset); find(group).add(m); };
  place("Moniter", [-9.4, 0, 0.342], [[2.6, 52.6, 27.8], [2.6, 52.6, -27.8], [8.2, 21.7, 27.8], [8.2, 21.7, -27.8]], screen);
  place("Frame", [0.155, 0, -0.239], [[0.172, 0.266, -0.045], [-0.161, 0.268, -0.047], [0.169, -0.22, -0.093], [-0.164, -0.217, -0.095]], photo);
  // Pull the chair aside so it doesn't hide the desk.
  const chair = find("Chair");
  chair.position.x -= 0.12;
  chair.position.z -= 0.3;

  model.updateMatrixWorld(true);
  model.traverse((o) => { const id = o.isMesh && !o.name.startsWith("Keyboard") && !o.name.startsWith("Cabinet") && ownerOf(o); if (id) (box[id] ??= new THREE.Box3()).expandByObject(o); });
  const anchors = Object.entries(box).map(([id, b]) => [id, b.getCenter(new THREE.Vector3())]);
  box.screen && (anchors.find(([id]) => id === "screen")[1].y = box.screen.min.y + 0.2);

  let queued = false, stopped = false;
  // The canvas is 120% of the box, so the scene can turn without being cut off. Spots are placed in percent of the box.
  const render = () => {
    queued = false;
    if (stopped) return;
    if (controls.update()) draw();
    renderer.render(scene, camera);
    onMove(Object.fromEntries(anchors.map(([id, p]) => { const v = p.clone().project(camera); return [id, [(v.x + 1) * 60 - 10, (1 - v.y) * 60 - 10]]; })));
  };
  const draw = () => { if (!queued) { queued = true; requestAnimationFrame(render); } };
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  };
  const watcher = new ResizeObserver(resize);
  watcher.observe(canvas.parentElement);
  controls.addEventListener("change", draw);
  controls.addEventListener("start", draw);

  const ray = new THREE.Raycaster();
  const under = (e) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    const hit = ray.intersectObject(model, true)[0];
    return hit ? ownerOf(hit.object) : null;
  };
  let down = null, last = 0;
  const onDown = (e) => { down = [e.clientX, e.clientY]; };
  const onUp = (e) => {
    if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 5) { const id = under(e); if (id) onPick(id); }
    down = null;
  };
  const onPointer = (e) => { if (e.buttons || e.timeStamp - last < 60) return; last = e.timeStamp; onHover(under(e)); };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointermove", onPointer);
  resize();

  return () => {
    stopped = true;
    watcher.disconnect();
    controls.dispose();
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointermove", onPointer);
    pmrem.dispose();
    renderer.dispose();
  };
}
