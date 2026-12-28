import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import type { projects } from "@/app/portfolio";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: typeof projects[number] }) {
  const { title, category, year, description, details, tags, link, demo } = project;
  return (
    <article className={styles.card} data-reveal="">
      <div className={styles.category}>
        {category}
        {year && <span>{year}</span>}
      </div>
      <h3>{title}</h3>
      <p>{description} {details}</p>
      <ul>
        {tags.map(tag => <li key={tag}>{tag}</li>)}
      </ul>
      {link && (
        <div className={styles.links}>
          <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on GitHub`}>
            <FiGithub /> GitHub <FiArrowUpRight />
          </a>
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer">Live demo <FiArrowUpRight /></a>}
        </div>
      )}
    </article>
  );
}
