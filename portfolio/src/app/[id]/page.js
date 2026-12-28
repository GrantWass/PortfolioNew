import Link from "next/link";
import professionalData from "./professionalData";
import JsonLd from "../../JsonLd";
import { Page } from "../../components/Shell";

// Any other address is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(professionalData).map((id) => ({ id }));
}

export function generateMetadata({ params }) {
  const { title, company, duration } = professionalData[params.id];
  const description = `What Grant Wasserman did as a ${title} at ${company}, ${duration.split(" · ")[0]}.`;
  return {
    title: `${title} at ${company} | Grant Wasserman`,
    description,
    openGraph: { title: `${title} at ${company}`, description, url: `/${params.id}`, type: "website", images: ["/opengraph-image"] },
  };
}

export default function ProfessionalPage({ params }) {
  const job = professionalData[params.id];
  return (
    <Page title={job.company} intro={job.title} meta={`${job.duration.split(" · ")[0]}, ${job.location.replace(" · ", ", ")}`}>
      <JsonLd path={`/${params.id}`} {...{ "@type": "WebPage" }} name={`${job.title} at ${job.company}`} />
      <div className="prose">
        <h2>What I did</h2>
        <ul>
          {job.tasks.map((task) => {
            const [, label, text] = task.match(/^([A-Z][\w\s-]{2,40}): (.*)$/) ?? [null, null, task];
            return <li key={task}>{label && <strong>{label}. </strong>}{text}</li>;
          })}
        </ul>
        <p className="back"><Link href="/#work">All work</Link></p>
      </div>
    </Page>
  );
}
