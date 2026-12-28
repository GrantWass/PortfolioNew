import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import projectData from "./projectData";
import JsonLd from "../../../JsonLd";
import { Page } from "../../../components/Shell";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(projectData).map((id) => ({ id }));
}

export function generateMetadata({ params }) {
  const { title, summary, images } = projectData[params.id];
  return {
    title: `${title} | Grant Wasserman`,
    description: summary,
    openGraph: { title, description: summary, url: `/project/${params.id}`, type: "website", images: [images[0]] },
  };
}

export default function ProjectPage({ params }) {
  const p = projectData[params.id];
  const sections = [["The problem", p.problem], ["A decision that mattered", p.decision], ["How it turned out", p.outcome], ["Background", p.background]];
  return (
    <Page title={p.title} intro={p.summary}
      meta={(p.url || p.github) && <span className="links">{p.url && <a href={p.url}>Open {new URL(p.url).hostname.replace("www.", "")}</a>}{p.github && <a href={p.github}>View the code</a>}</span>}>
      <JsonLd path={`/project/${params.id}`} {...{ "@type": "CreativeWork" }} name={p.title} description={p.summary} />
      <div className={p.images.length === 1 ? "shots one" : "shots"}>
        {p.images.map((src, i) => <Image key={src} src={src} alt={`${p.title}, picture ${i + 1}`} width={1200} height={680} sizes="(max-width: 900px) 92vw, 830px" priority={i === 0} />)}
      </div>
      {p.caption && <p className="note">{p.caption}</p>}
      <div className="prose">
        {sections.filter(([, text]) => text).map(([heading, text]) => <Fragment key={heading}><h2>{heading}</h2><p>{text}</p></Fragment>)}
        <h2>What I built</h2>
        <ul>{p.whatIDid.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="back"><Link href="/#projects">All projects</Link></p>
      </div>
    </Page>
  );
}
