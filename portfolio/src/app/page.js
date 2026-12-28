import Image from "next/image";
import Link from "next/link";
import experience from "./experience";
import Desk from "../components/Desk";
import TrainDemo from "../components/TrainDemo";
import { BreakDemo, GuessDemo } from "../components/ProjectDemos";
import { EMAIL, Footer, Nav } from "../components/Shell";
import projectData from "./project/[id]/projectData";
import { blogData } from "./blog/[id]/blogData";
import portrait from "/public/portrait.webp";

export const metadata = {
  title: "Grant Wasserman | Software Engineer",
  description:
    "Grant Wasserman is a software engineer joining Google in Seattle in 2027. See his work at Google, Garmin, Signature Performance, Kiewit and Speedway Motors, and try his projects.",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Grant Wasserman",
  url: "https://www.grantwasserman.com",
  image: "https://www.grantwasserman.com/Headshot.webp",
  jobTitle: "Software Engineer",
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Nebraska-Lincoln" },
  sameAs: ["https://github.com/GrantWass", "https://www.linkedin.com/in/grant-wass/"],
};

const skills = [
  ["Languages", "Python, TypeScript, SQL, C#, Java, C++"],
  ["Machine learning", "PyTorch, LightGBM, scikit-learn, Pandas, Spark"],
  ["Building and shipping", "React, Next.js, FastAPI, .NET, Docker, AWS"],
];

const photos = [
  ["/travel1.JPG", "Grant beside a river with mountains behind"],
  ["/test1.jpg", "Grant on a beach with a surfboard"],
  ["/nature2.JPG", "Grant hiking up a rocky mountain trail"],
  ["/xc3.JPG", "Grant at a cross country meet in a Nebraska uniform"],
];

function ProjectText({ id }) {
  const p = projectData[id];
  return (
    <div className="project-text">
      <h3>{p.title}</h3>
      <p>{p.result}</p>
      <p className="links">
        <Link href={`/project/${id}`}>How I built it<span className="sr-only">: {p.title}</span></Link>
        {p.url && <a href={p.url}>{new URL(p.url).hostname.replace("www.", "")}</a>}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <header className="hero">
        <Nav />
        <div className="wrap hero-grid">
          <div className="hero-text">
            <Image src={portrait} alt="Grant Wasserman" className="portrait" priority sizes="128px" />
            <h1>Grant Wasserman</h1>
            <p className="lead">
              Software engineer finishing a master&apos;s in computer science at Nebraska. Joining Google in Seattle in August 2027.
            </p>
            <p className="hero-links">
              <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
              <a href="https://www.linkedin.com/in/grant-wass/">LinkedIn</a>
              <a href="https://github.com/GrantWass">GitHub</a>
            </p>
          </div>
          <Desk />
        </div>
      </header>

      <main>
        <section id="work" className="wrap section">
          <h2>Where I&apos;ve worked</h2>
          <ol className="work">
            {experience.map((job) => (
              <li key={job.company}>
                <Image src={job.logo} alt="" width={56} height={56} />
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                  <p className="work-dates">{job.dates}</p>
                </div>
                <div>
                  <p className="work-did">{job.did}</p>
                  <p>{job.more}{job.href && <> <Link href={job.href}>{job.link}</Link></>}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="wrap section">
          <h2>Things I&apos;ve built</h2>
          <div className="projects">
            {[["neural-network", TrainDemo, "A small real network, training in your browser."],
              ["ultron", BreakDemo, "Your browser really throws these errors. The fixes are prewritten here; Ultron writes its own."],
              ["skeptic", GuessDemo, "This price is random, so any winning streak is luck."]].map(([id, Demo, note]) => (
              <article key={id}><Demo /><p className="note">{note}</p><ProjectText id={id} /></article>
            ))}
          </div>
          <div className="projects four">
            {[["travela", "/thumb-travela.webp"], ["run-tracker", "/thumb-runs.webp"], ["agent-orchestration", "/agents.png"], ["secret-gitler", "/thumb-game.webp"]].map(([id, src]) => (
              <article key={id}>
                <Image src={src} alt="" width={960} height={540} sizes="(max-width: 600px) 92vw, (max-width: 1000px) 46vw, 300px" />
                <ProjectText id={id} />
              </article>
            ))}
          </div>
        </section>

        <section className="facts">
          <div className="wrap">
            <div>
              <h2>Education</h2>
              <h3>Master&apos;s in Computer Science</h3>
              <p>University of Nebraska, focused on machine learning and AI. Finishing May 2027.</p>
              <h3>Bachelor&apos;s in Computer Science, Data Science, and Mathematics</h3>
              <p>Raikes School, University of Nebraska, with a business minor. Graduated May 2026 with Highest Honors and a 3.98 GPA.</p>
              <p>Big Ten Distinguished Scholar and Academic All-Conference. AWS Certified Cloud Practitioner and IBM Data Engineering, both 2025.</p>
            </div>
            <div>
              <h2>Tools I use</h2>
              <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          </div>
        </section>

        <section className="wrap section writing">
          <h2>Writing</h2>
          <ul>
            {Object.values(blogData).reverse().map((b) => (
              <li key={b.id}><Link href={`/blog/${b.id}`}>{b.title}</Link><span>{b.date}</span></li>
            ))}
          </ul>
        </section>

        <section className="wrap section away">
          <h2>Away from the keyboard</h2>
          <p className="section-intro">I plan more trips than I could ever take, and I&apos;m happiest outside, usually hiking somewhere new with friends. I also ran cross country and track for Nebraska.</p>
          <div className="photos">
            {photos.map(([src, alt]) => <Image key={src} src={src} alt={alt} width={600} height={800} sizes="(max-width: 700px) 46vw, 290px" />)}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
