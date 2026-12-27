"use client"; 
import Link from "next/link";
import Image from "next/image";
import "./projectSlider.css"


export default function ClientSideProjects({project, activeProject}) {
  return (
        <li className="item">
            <div className="sideContent">
                <Image className="sideContentImage" src={project.image} alt={project.title} width={100} height={100} />
                <h3 className="sideContentTitle"><Link href={`/project/${project.slug}`}>{project.title}</Link></h3>
            </div>
            {project.title == activeProject ?
            <div className="content">
                <div className="imageContainer">
                    <Image src={project.image} alt={project.title} height={700} width={400} priority/>
                </div>
                <h3>{project.title}</h3>
                <div className="links">
                <Link href={`/project/${project.slug}`}>Learn More<span className="sr-only"> about {project.title}</span></Link>
                {project.title === "Interactive Neural Network" && <a href="https://nn-visual.com" target="_blank" rel="noopener noreferrer">nn-visual.com</a>}
                </div>
                <div className="technologies">
                    {project.technologies.map((tech, idx) => (
                    <span key={idx} aria-hidden="true" style={{ color: tech.color }}>
                        {tech.icon}
                    </span>
                    ))}
                </div>
            </div> : false}
        </li>
  );
}
