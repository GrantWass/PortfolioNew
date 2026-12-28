"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import experience from "../app/experience";
import WorkDemo from "./WorkDemos";

export default function Experience() {
  const [active, setActive] = useState(0);
  return (
    <ol className="work">
      {experience.map((job, i) => (
        <li key={job.company} className={i === active ? "job active" : "job"}>
          <div className="job-text">
            <button type="button" className="job-pick" aria-expanded={i === active} onClick={() => setActive(i)}>
              <Image src={job.logo} alt="" width={44} height={44} />
              <span><b>{job.company}</b><span>{job.role}</span></span>
              <span className="job-dates">{job.dates}</span>
            </button>
            <p>{job.result} <Link href={job.href}>Read more<span className="sr-only"> about {job.company}</span></Link></p>
          </div>
          {i === active && <div className="stage"><WorkDemo name={job.demo} /></div>}
        </li>
      ))}
    </ol>
  );
}
