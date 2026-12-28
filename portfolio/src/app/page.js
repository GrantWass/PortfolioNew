import Header from "../Header/Header";
import styles from "./home.module.css";
import Education from "../Education/Education";
import Timeline from "../Timeline/Timeline";
import Model from "../Model/DeskSection";
import SkillMap from "@/Skills/Skills";
import { GiClick } from "react-icons/gi";
import Projects from "../Projects/ProjectSlider";

export const metadata = {
  title: "Grant Wasserman | Software Engineer",
  description:
    "Portfolio of Grant Wasserman, a software engineer: projects, work at Google, Garmin, Signature Performance, Kiewit and Speedway Motors, and a blog.",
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

export default function Home() {
  return (
    <div className={styles.container}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Header />

      <main className={styles.main}>
        <section
          className={styles.section}
          style={{ marginBottom: "-20px", marginTop: "-50px" }}
        >
          <h2 style={{ marginBottom: "50px" }}>Projects</h2>
          <Projects />
        </section>

        <section className={styles.section}>
          <h2>
            Professional Experience <GiClick size={30} />
          </h2>
          <Timeline />
        </section>

        <section
          className={`${styles.section} ${styles.hideOnMobile}`} //Todo
          style={{ marginBottom: "-20px" }}
        >
          <h2>
            A Look Into My Life <GiClick size={30} />
          </h2>
          <Model />
        </section>

        <section className={styles.section}>
          <h2>Education</h2>
          <Education />
        </section>

        <section className={styles.section}>
          <h2>
            My Skills <GiClick size={30} />
          </h2>
          <SkillMap />
        </section>
      </main>

      <footer className={styles.footer}>
        <p>
          &copy; {new Date().getFullYear()} Grant. All rights reserved. 3D
          model: Desk by dook [CC-BY] via Poly Pizza.
        </p>
      </footer>

      <div className={styles.tooltip}>
        <GiClick size={18} />
        <span>indicates this section is interactive</span>
      </div>
    </div>
  );
}
