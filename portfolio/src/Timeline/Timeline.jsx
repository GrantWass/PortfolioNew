"use client"
import React from 'react';
import Link from "next/link";
import styles from './timeline.module.css';
import Image from 'next/image'

const experiences = [
  {
    title: "Software Developer",
    company: "Speedway Motors",
    type: "Internship",
    dates: "May 2024 - May 2025",
    image: "/speedwayicon.png",
    link: "/speedway",
    start: 0,
    end: 25,
    position: 'above',
    color: "#b084cc"
  },
  {
    title: "Software Engineer",
    company: "Kiewit",
    type: "Design Studio",
    dates: "August 2024 - April 2025",
    image: "/kiewiticon.png",
    link: "/kiewit",
    start: 12.5,
    end: 25,
    position: 'below',
    color: "#FFCD23"
  },
  {
    title: "Software Engineering Intern",
    company: "Garmin",
    type: "Internship",
    dates: "May 2025 - August 2025",
    image: "/garminicon.png",
    link: "/garmin",
    start: 25,
    end: 45,
    position: 'above',
    color: "#6DCFF6"
  },
  {
    title: "Learning Assistant, Math",
    company: "UNL",
    type: "Student Worker",
    dates: "August 2025 - May 2026",
    image: "/unl.png",
    link: "/blog/teaching-calculus-taught-me-how-to-think-again",
    start: 45,
    end: 75,
    position: 'below',
    color: "#FF4C4C" 
  },
  {
    title: "Development Manager",
    company: "Signature Performance",
    type: "Design Studio",
    dates: "August 2025 - May 2026",
    image: "/sig.jpg",
    link: "/signature",
    start: 45,
    end: 75,
    position: 'above',
    color: "#4CAF50" // green
  },
  {
    title: "Software Engineering Intern",
    company: "Google",
    type: "Internship",
    dates: "May 2026 - August 2026",
    image: "/google.png",
    link: "/google",
    start: 75,
    end: 100,
    position: 'below',
    color: "#e6b63c" // orange
  }
];


const Timeline = () => {

  return (
    <div className={styles.timeline}>
      {experiences.map(event => {
        const width = event.end - event.start; 

        return (
        <div key={event.company} className={styles.eventContainer}>
            <div 
                className={styles.eventLine} 
                style={{ 
                    width: `${width}%`, 
                    left: `${event.start}%`, 
                    top: event.position === 'above' ? "-5px" : "7px",
                    borderRadius: event.position === 'above' ? "10px 10px 0 0" : "0 0 10px 10px",
                    backgroundColor: event.color,
                }} 
                >
                <Event event={event}/>
            </div>
        </div>
        );
      })}
        <div className={styles.arrowLeft}></div>
        <div className={styles.arrowRight}></div>
    </div>
  );
};

const Event = ({event}) => {
    const logo = (
        <Image
            src={event.image}
            height={100}
            width={100}
            className={styles.image}
            alt={event.company}
        />
    );

    return (
        <div className={`${styles.event} ${event.position === 'above' ? styles.cardAbove : styles.cardBelow}`}>
            {event.link ? (
                <Link href={event.link} className={styles.imageLink}>
                    {logo}
                </Link>
            ) : (
                logo
            )}
            <div className={styles.eventDescription}>
                <h2>{event.company}</h2>
                <p className={styles.role}>{event.title}</p>
                <h3>{event.type}</h3>
                <h4>{event.dates}</h4>
            </div>
        </div>
    )
}

export default Timeline;
