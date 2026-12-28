import Image from "next/image";
import { FaFacebook, FaGithub, FaLinkedin, FaWindows } from "react-icons/fa";
import { FiArrowDown, FiArrowUpRight, FiChevronDown, FiDownload, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { SiDotnet, SiGit, SiJavascript, SiTypescript, SiMysql, SiNextdotjs, SiNestjs, SiReact, SiLeetcode, SiLinux, SiPostgresql, SiPostman, SiPython } from "react-icons/si";
import Certificate from "@/components/Certificate";
import ScrollReveal from "@/components/ScrollReveal";
import Skills from "@/components/Skills";
import ContactForm from "@/components/ContactForm";
import SkillsMarquee from "@/components/SkillsMarquee";
import ProjectCard from "@/components/ProjectCard";
import LocalTime from "@/components/LocalTime";
import { certificates, education, github, linkedin, papers, projects, supportWork } from "./portfolio";
import styles from "./page.module.css";

const socials = [
  { name: "GitHub", url: github, Icon: FaGithub },
  { name: "LinkedIn", url: linkedin, Icon: FaLinkedin },
  { name: "LeetCode", url: "https://leetcode.com/u/Sikto_Biswas/", Icon: SiLeetcode },
  { name: "Facebook", url: "https://www.facebook.com/sikto123.biswas", Icon: FaFacebook },
];

const tools = [
  { name: "Windows", Icon: FaWindows },
  { name: "Linux", Icon: SiLinux },
  { name: ".NET", Icon: SiDotnet },
  { name: "Python", Icon: SiPython },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Git", Icon: SiGit },
  { name: "Postman", Icon: SiPostman },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "NestJS", Icon: SiNestjs },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "React", Icon: SiReact },
  { name: "MySQL", Icon: SiMysql },
];

function SocialLinks({ primary = false }: { primary?: boolean }) {
  return (
    <div className={styles.socials}>
      {socials.slice(0, primary ? 2 : socials.length).map(({ name, url, Icon }) => (
        <a key={name} href={url} aria-label={name} title={name} target="_blank" rel="noopener noreferrer">
          <Icon aria-hidden />
        </a>
      ))}
    </div>
  );
}

function Education() {
  return education.map(([title, institution, dates]) => (
    <div className={styles.entry} key={title} data-reveal="">
      <div>
        <h3>{title}</h3>
        <p>{institution}</p>
      </div>
      <span>{dates}</span>
    </div>
  ));
}

export default function Home() {
  return (
    <div className={styles.page}>
      <ScrollReveal />
      <section className={`container ${styles.hero}`} aria-label="Introduction">
        <div className={styles.intro}>
          <p className={styles.status}>Open to opportunities</p>
          <h1>Sawhardo<br />Biswas Sikto<span>.</span></h1>
          <p className={styles.role}>IT &amp; Software Support Engineer</p>
          <p className={styles.bio}>
            I help customers get started with software, troubleshoot issues and build tools that automate everyday tasks.
          </p>
          <div className={styles.actions}>
            <a className="button" href="/Sawhardo-Biswas-Sikto-CV.pdf" download>
              Download CV <FiDownload />
            </a>
            <a className={`button ${styles.outline}`} href="#projects">View projects <FiArrowDown /></a>
            <SocialLinks primary />
          </div>
        </div>
        <figure className={styles.portrait}>
          <Image src="/portrait.webp" alt="Sawhardo Biswas Sikto" width={900} height={1200} preload />
          <figcaption>
            <span><FiMapPin />Dhaka, Bangladesh</span>
            <LocalTime />
          </figcaption>
        </figure>
      </section>

      <SkillsMarquee>
        {tools.map(({ name, Icon }) => (
          <li key={name} aria-label={name}>
            <Icon aria-hidden />{name !== ".NET" && name}
          </li>
        ))}
      </SkillsMarquee>

      <section id="about" className={`container ${styles.split}`}>
        <h2 data-reveal="">About me</h2>
        <div className={styles.about} data-reveal="70">
          <p>
            I’m a software support engineer at Vobon in Dhaka and a Computer Science and
            Engineering graduate of American International University-Bangladesh.
          </p>
          <p>
            My work starts with what a customer was trying to do. I walk through the
            problem with them, find a way forward and document the steps for the team.
            Building APIs and web apps helps me understand what’s happening behind the screen.
          </p>
          <h3>How I can help</h3>
          <details name="services">
            <summary>Application support &amp; onboarding <FiChevronDown /></summary>
            <p>I guide new users through everyday tasks, troubleshoot reported issues and pass reproducible bugs to the development team.</p>
          </details>
          <details name="services">
            <summary>Web applications &amp; APIs <FiChevronDown /></summary>
            <p>I build interfaces, APIs and database-backed workflows. For Ushaan, I set up different permissions for members and the people managing the fund.</p>
          </details>
          <details name="services">
            <summary>Reporting &amp; automation <FiChevronDown /></summary>
            <p>I turn recurring spreadsheet work into scheduled reports. My hostel expense bot calculates meal rates from Google Sheets and sends balances through Telegram.</p>
          </details>
        </div>
      </section>

      <section id="experience" className={`container ${styles.split}`}>
        <h2 data-reveal="">Experience</h2>
        <div className={styles.current} data-reveal="70">
          <div className={styles.entry}>
            <div>
              <h3>Software Support Engineer</h3>
              <p>Vobon · Internship to permanent employment</p>
            </div>
            <span>Present</span>
          </div>
          <ul>
            {supportWork.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section id="skills" className={`container ${styles.showcase}`}>
        <h2 data-reveal="">Technical skills</h2>
        <Skills />
      </section>

      <section id="projects" className={`container ${styles.showcase}`}>
        <div className={styles.sectionHead} data-reveal="">
          <div>
            <h2>Selected projects</h2>
            <p>From managing a community fund to settling shared meal expenses.</p>
          </div>
          <a className="textLink" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
            All repositories <FiArrowUpRight />
          </a>
        </div>
        <div className={styles.grid}>
          {projects.map(project => <ProjectCard key={project.title} project={project} />)}
        </div>
      </section>

      <section id="research" className={`container ${styles.split}`}>
        <h2 data-reveal="">Research &amp; publications</h2>
        <div>
          {papers.map(paper => (
            <article data-reveal="" className={styles.paper} key={paper.title}>
              <span>{paper.conference} · {paper.date}</span>
              <h3>{paper.title}</h3>
              <p>Presented at the {paper.event}, {paper.venue}.</p>
              {paper.url && (
                <a href={paper.url} className="textLink" target="_blank" rel="noopener noreferrer">
                  View publication <FiArrowUpRight />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="education" className={`container ${styles.split}`}>
        <h2 data-reveal="">Education</h2>
        <div><Education /></div>
      </section>

      <section id="certificates" className={`container ${styles.showcase}`}>
        <div className={styles.sectionHead} data-reveal="">
          <h2>Certificates &amp; training</h2>
        </div>
        <div className={styles.grid}>
          {certificates.map(certificate => <Certificate key={certificate.file} certificate={certificate} />)}
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <div className="container" data-reveal="">
          <div className={styles.details}>
            <h2>Get in touch</h2>
            <p>For support roles, software projects or research collaborations, reach me by email or phone.</p>
            <a className="textLink" href="mailto:siktobiswas@gmail.com"><FiMail />siktobiswas@gmail.com</a>
            <a className="textLink" href="tel:+8801785613540"><FiPhone />+880 1785 613540</a>
            <span><FiMapPin />Basundhara R/A, Dhaka, Bangladesh</span>
            <SocialLinks />
          </div>
          <ContactForm siteUrl={process.env.SITE_URL || "https://siktobiswas.netlify.app/"} />
        </div>
      </section>
    </div>
  );
}
