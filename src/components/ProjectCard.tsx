import Link from "next/link";
import styles from "./ProjectCard.module.css";
import { ReactNode } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image?: string;
  icon?: ReactNode;
}

export default function ProjectCard({ title, description, tags, link, image, icon }: ProjectCardProps) {
  return (
    <div className={`glass-panel ${styles.card}`}>
      <div className={styles.imageContainer}>
        {image ? (
          <img src={image} alt={title} className={styles.image} />
        ) : (
          <div className={styles.placeholder}>
            <div className={styles.placeholderIcon}>
              {icon || <span className={styles.defaultIcon}>&lt;/&gt;</span>}
            </div>
            <div className={styles.placeholderPattern}></div>
          </div>
        )}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <div className={styles.tags}>
        {tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
      <Link href={link} className={styles.link}>
        View Project →
      </Link>
    </div>
  );
}
