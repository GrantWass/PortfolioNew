// A small neural network (2 inputs, two hidden layers of 6, 1 output) trained with
// backpropagation and Adam. No libraries, so it can run live on the home page.
export const LAYERS = [2, 6, 6, 1];

export function random(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Points are [x, y, label] with x and y between -1 and 1.
export function makeData(kind, seed = 7, n = 160) {
  const r = random(seed);
  return Array.from({ length: n }, (_, i) => {
    const label = i % 2;
    if (kind === "ring") {
      const angle = r() * Math.PI * 2;
      const radius = label ? r() * 0.38 : 0.62 + r() * 0.3;
      return [Math.cos(angle) * radius, Math.sin(angle) * radius, label];
    }
    if (kind === "corners") {
      const x = (0.1 + r() * 0.82) * (r() < 0.5 ? -1 : 1);
      const side = label ? Math.sign(x) : -Math.sign(x);
      return [x, (0.1 + r() * 0.82) * side, label];
    }
    const t = r();
    const angle = t * Math.PI * 2.4 + (label ? Math.PI : 0);
    const radius = 0.12 + t * 0.76;
    return [Math.cos(angle) * radius + (r() - 0.5) * 0.06, Math.sin(angle) * radius + (r() - 0.5) * 0.06, label];
  });
}

export function createNet(seed = 3) {
  const r = random(seed);
  const layers = LAYERS.slice(1).map((size, l) => {
    const inputs = LAYERS[l];
    const scale = Math.sqrt(6 / (inputs + size));
    const w = Array.from({ length: size }, () => Array.from({ length: inputs + 1 }, (_, i) => (i === inputs ? 0 : (r() * 2 - 1) * scale)));
    const zeros = () => w.map((row) => row.map(() => 0));
    return { w, m: zeros(), v: zeros() };
  });
  return { layers, step: 0 };
}

function forward(net, x, y) {
  const activations = [[x, y]];
  net.layers.forEach(({ w }, l) => {
    const input = activations[l];
    const last = l === net.layers.length - 1;
    activations.push(w.map((row) => {
      let z = row[input.length];
      for (let i = 0; i < input.length; i++) z += row[i] * input[i];
      return last ? 1 / (1 + Math.exp(-z)) : Math.tanh(z);
    }));
  });
  return activations;
}

export const predict = (net, x, y) => forward(net, x, y).at(-1)[0];

export function trainEpoch(net, data, rate = 0.03) {
  const grads = net.layers.map(({ w }) => w.map((row) => row.map(() => 0)));
  for (const [x, y, label] of data) {
    const a = forward(net, x, y);
    let delta = [a.at(-1)[0] - label];
    for (let l = net.layers.length - 1; l >= 0; l--) {
      const input = a[l];
      delta.forEach((d, j) => {
        input.forEach((value, i) => (grads[l][j][i] += d * value));
        grads[l][j][input.length] += d;
      });
      if (l > 0) delta = input.map((value, i) => (1 - value * value) * delta.reduce((sum, d, j) => sum + d * net.layers[l].w[j][i], 0));
    }
  }
  net.step++;
  net.layers.forEach((layer, l) => layer.w.forEach((row, j) => row.forEach((_, i) => {
    const g = grads[l][j][i] / data.length;
    layer.m[j][i] = 0.9 * layer.m[j][i] + 0.1 * g;
    layer.v[j][i] = 0.999 * layer.v[j][i] + 0.001 * g * g;
    row[i] -= (rate * (layer.m[j][i] / (1 - 0.9 ** net.step))) / (Math.sqrt(layer.v[j][i] / (1 - 0.999 ** net.step)) + 1e-8);
  })));
}

export const accuracy = (net, data) => data.filter(([x, y, label]) => predict(net, x, y) > 0.5 === Boolean(label)).length / data.length;
