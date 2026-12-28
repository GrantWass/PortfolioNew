import styles from './header.module.css'; 
import Image from 'next/image';
import Link from 'next/link';
import { FaLinkedin, FaInstagram, FaStrava, FaFileAlt, FaGithub } from 'react-icons/fa'; 
import Headshot from '/public/Headshot.webp';
import WordTransition from './WordTransition'; 

export default function Header() {
  return (
    <header className={styles.container}>
      <div className={styles.textContainer}>
        <h1 className={styles.title}>
          Hi, I am <strong className={styles.highlight}>Grant Wasserman</strong>
        </h1>
        <div className={styles.subtitle}>
          I am a <WordTransition /> 
        </div>
        <p className={styles.news}>
          Joining Google in Seattle as a Software Engineer in August 2027
        </p>
      </div>
      <div className={styles.imgContactContainer}>
        <div className={styles.imgContainer}>
          <Image
            src={Headshot}
            alt="Grant's Headshot"
            width={300}
            height={300}
            className={styles.headshot}
            priority
            fetchPriority='high'
          />
        </div>
        <div className={styles.contactText}>
          <span>
            <a href="mailto:grantmwasserman@gmail.com" className={styles.contactLink}>
              grantmwasserman@gmail.com
            </a>
          </span>
          <span>
            <a href="tel:4025607989" className={styles.contactLink}>
              402-560-7989
            </a>
          </span>
          <span>
            <Link href="/blog" className={styles.contactLink}>
              Link to Blog
            </Link>
          </span>
        </div>
        <div className={styles.iconsContainer}>
          <a href="https://github.com/GrantWass" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <FaGithub className={`${styles.icon} ${styles.iconGithub}`} />
          </a>
          <a href="https://www.linkedin.com/in/grant-wass/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <FaLinkedin className={`${styles.icon} ${styles.iconLinkedin}`} />
          </a>
          <a href="https://www.instagram.com/gran_t12/" target="_blank" rel="noopener noreferrer" aria-label="Instagram profile">
            <FaInstagram className={`${styles.icon} ${styles.iconInstagram}`} />
          </a>
          <a href="https://www.strava.com/athletes/39084065" target="_blank" rel="noopener noreferrer" aria-label="Strava profile">
            <FaStrava className={`${styles.icon} ${styles.iconStrava}`} />
          </a>
          <a href="/Resume_2026.pdf" target="_blank" rel="noopener noreferrer" aria-label="View resume">
            <FaFileAlt className={`${styles.icon} ${styles.iconResume}`} />
          </a>
        </div>
      </div>
    </header>
  );
}
