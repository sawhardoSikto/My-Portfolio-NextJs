"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";
// import emailjs from "@emailjs/browser"; // Switched to Web3Forms for easier setup
import ProjectCard from "@/components/ProjectCard";
import { FaGithub, FaLinkedin, FaFacebook, FaTwitter, FaReact, FaGitAlt, FaLaptopCode, FaUserTie, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaDatabase, FaUniversity, FaShoppingCart, FaShareAlt, FaWallet } from "react-icons/fa";
import { SiLeetcode, SiJavascript, SiTypescript, SiNextdotjs, SiTailwindcss, SiMongodb, SiMysql } from "react-icons/si";
import { MdDownload } from "react-icons/md";
import { RiContactsFill, RiSendPlaneFill } from "react-icons/ri";
import { SiDotnet } from "react-icons/si";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey || accessKey.includes("your_")) {
      alert("Email service is not configured yet. Please add your Web3Forms Access Key to .env.local");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("access_key", accessKey);
      formData.append("name", formState.name);
      formData.append("email", formState.email);
      formData.append("message", formState.message);
      formData.append("subject", "New Contact Form Submission from Portfolio");
      formData.append("from_name", "Portfolio Contact Form");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        alert("Message sent successfully!");
        setFormState({ name: "", email: "", message: "" });
      } else {
        throw new Error(data.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Email Error:", error);
      alert("Failed to send message. Please check the console or your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) {
    return <div style={{ minHeight: '100vh', backgroundColor: '#0d1224' }} />;
  }
  
  const experiences = [
    {
      id: 1,
      title: "BACKEND DEVELOPER",
      company: "Enterkey, Dhaka, Bangladesh",
      duration: "Sep 2023 - Oct 2025"
    },
    {
      id: 2,
      title: "SENIOR ADVISOR",
      company: "Willes Photography Club",
      duration: "May 2023 - Present"
    },
    {
      id: 3,
      title: "ASSISTANT GENERAL SECRETARY - EVENTS",
      company: "AIUB Computer Club",
      duration: "Aug 2023 - Aug 2025"
    },
    {
      id: 4,
      title: "INTERN",
      company: "Admission Assistant",
      duration: "Jul 2023 - Feb 2024"
    }
  ];

  const education = [
    {
      degree: "B.Sc. in Computer Science & Engineering",
      institution: "American International University-Bangladesh",
      cgpa: "CGPA: 3.73/4",
      duration: "2022 - 2026"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Cambrian College, Dhaka",
      duration: "2019 - 2021"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Pangsha Govt. George High School",
      duration: "2017 - 2019"
    }
  ];

  const skills = [
    { name: "Javascript", icon: <SiJavascript size={40} color="#f7df1e" /> },
    { name: "Typescript", icon: <SiTypescript size={40} color="#3178c6" /> },
    { name: "React", icon: <FaReact size={40} color="#61dafb" /> },
    { name: "Next JS", icon: <SiNextdotjs size={40} color="#ffffff" /> },
    { name: "Tailwind", icon: <SiTailwindcss size={40} color="#38bdf8" /> },
    { name: ".NET", icon: <SiDotnet size={40} color="#512bd4" /> },
    { name: "MSSQL", icon: <FaDatabase size={40} color="#CC2927" /> },
    { name: "MongoDB", icon: <SiMongodb size={40} color="#47a248" /> },
    { name: "MySQL", icon: <SiMysql size={40} color="#4479a1" /> },
    { name: "Git", icon: <FaGitAlt size={40} color="#f05032" /> }
  ];

  const projects = [
    {
      title: "University Management System API",
      description: "Developed backend using 3-layer architecture (DAL, BLL, API). Implemented JWT Authentication and Role-based Authorization.",
      tags: ["ASP.NET Core", "JWT", "C#", "SQL Server"],
      link: "#",
      icon: <FaUniversity size={60} />,
    },
    {
      title: "A Role-Based E-Commerce Management System",
      description: "Scalable RESTful backend API using NestJS and TypeScript, integrated with a Next.js frontend. Implemented JWT authentication and role-based authorization.",
      tags: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "TypeScript"],
      link: "#",
      icon: <FaShoppingCart size={60} />,
    },
    {
      title: "Social Media Dashboard",
      description: "Built authentication system with roles and admin panel for social media management.",
      tags: ["PHP", "MySQL", "Admin Panel", "Authentication"],
      link: "#",
      icon: <FaShareAlt size={60} />,
    },
    {
      title: "Amar Cash - Digital Wallet System",
      description: "Desktop application simulating a digital wallet system with balance and transaction management.",
      tags: ["C#", ".NET", "MSSQL", "WinForms"],
      link: "#",
      icon: <FaWallet size={60} />,
    },
  ];

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroLeft}>
            <h1 className={styles.heroTitle}>
              Hello, <br />
              This is <span className={styles.nameHighlight}>SAWHARDO</span><br />
              <span className={styles.nameHighlight}>BISWAS,</span><br />
              I'm a Professional <span className={styles.roleHighlight}>Web</span><br />
              <span className={styles.roleHighlight}>Developer.</span>
            </h1>
            
            <div className={styles.socialIcons}>
              <a href="https://github.com/sawhardoSikto" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}><FaGithub size={24} /></a>
              <a href="https://www.linkedin.com/in/sawhardo-biswas-sikto-81b707171/" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}><FaLinkedin size={24} /></a>
              <a href="https://www.facebook.com/sikto123.biswas" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}><FaFacebook size={24} /></a>
              <a href="https://leetcode.com/u/Sikto_Biswas/" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}><SiLeetcode size={24} /></a>
              <a href="#" className={styles.socialIcon}><FaTwitter size={24} /></a>
            </div>

            <div className={styles.ctaButtons}>
              <a href="#contact" className={styles.btnOutline} style={{ textDecoration: 'none' }}>
                CONTACT ME <RiContactsFill style={{ marginLeft: "8px" }} />
              </a>
              <a href="/resume.pdf" download="Sawhardo_Biswas_Resume.pdf" className={styles.btnPrimary} style={{ textDecoration: 'none' }}>
                GET RESUME <MdDownload style={{ marginLeft: "8px" }} />
              </a>
            </div>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.codeBlock}>
              <div className={styles.codeHeader}>
                <span className={styles.dot} style={{ backgroundColor: "#ff5f56" }}></span>
                <span className={styles.dot} style={{ backgroundColor: "#ffbd2e" }}></span>
                <span className={styles.dot} style={{ backgroundColor: "#27c93f" }}></span>
              </div>
              <pre className={styles.codeContent}>
                <code>
<span style={{ color: "#c678dd" }}>public class</span> <span style={{ color: "#e5c07b" }}>Coder</span> {"{"}{"\n"}
  <span style={{ color: "#c678dd" }}>public string</span> <span style={{ color: "#abb2bf" }}>Name</span> {"{ "}<span style={{ color: "#c678dd" }}>get; set;</span>{" }"} <span style={{ color: "#c678dd" }}>=</span> <span style={{ color: "#98c379" }}>"Sawhardo Biswas"</span>;{"\n"}
  <span style={{ color: "#c678dd" }}>public string[]</span> <span style={{ color: "#abb2bf" }}>Skills</span> {"{ "}<span style={{ color: "#c678dd" }}>get; set;</span>{" }"} <span style={{ color: "#c678dd" }}>=</span> {"{"} {"\n"}
    <span style={{ color: "#98c379" }}>".NET"</span>, <span style={{ color: "#98c379" }}>"MSSQL"</span>, <span style={{ color: "#98c379" }}>"NextJS"</span>, <span style={{ color: "#98c379" }}>"React"</span>, <span style={{ color: "#98c379" }}>"MySQL"</span> {"\n"}
  {"}"};{"\n"}
  <span style={{ color: "#c678dd" }}>public bool</span> <span style={{ color: "#abb2bf" }}>HardWorker</span> {"{ "}<span style={{ color: "#c678dd" }}>get; set;</span>{" }"} <span style={{ color: "#c678dd" }}>=</span> <span style={{ color: "#d19a66" }}>true</span>;{"\n"}
  <span style={{ color: "#c678dd" }}>public bool</span> <span style={{ color: "#abb2bf" }}>QuickLearner</span> {"{ "}<span style={{ color: "#c678dd" }}>get; set;</span>{" }"} <span style={{ color: "#c678dd" }}>=</span> <span style={{ color: "#d19a66" }}>true</span>;{"\n"}
  <span style={{ color: "#c678dd" }}>public bool</span> <span style={{ color: "#abb2bf" }}>ProblemSolver</span> {"{ "}<span style={{ color: "#c678dd" }}>get; set;</span>{" }"} <span style={{ color: "#c678dd" }}>=</span> <span style={{ color: "#d19a66" }}>true</span>;{"\n"}
{"\n"}
  <span style={{ color: "#c678dd" }}>public bool</span> <span style={{ color: "#61afef" }}>IsHireable</span>() {"{"}{"\n"}
    <span style={{ color: "#c678dd" }}>return</span> <span style={{ color: "#abb2bf" }}>HardWorker</span> <span style={{ color: "#c678dd" }}>{"&&"}</span> <span style={{ color: "#abb2bf" }}>ProblemSolver</span> <span style={{ color: "#c678dd" }}>{"&&"}</span> <span style={{ color: "#abb2bf" }}>Skills.Length</span> <span style={{ color: "#c678dd" }}>{">="}</span> <span style={{ color: "#d19a66" }}>5</span>;{"\n"}
  {"}"}{"\n"}
{"}"}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* WHO I AM SECTION */}
      <section id="about" className={styles.section}>
        <div className={`container ${styles.aboutContainer}`}>
          <div className={styles.aboutContent}>
            <h2 className={styles.sectionTitleLeft}>WHO I AM?</h2>
            <div className={styles.aboutText}>
              <p>
                My name is SAWHARDO BISWAS. I'm currently studying Computer Science and Engineering. Punctuality and hard work define my approach, while my curiosity drives me to understand tasks deeply.
              </p>
              <p>
                I thrive in collaborative learning environments and always seek out opportunities to expand my skill set. Building robust, scalable web applications is my primary focus.
              </p>
            </div>
          </div>
          <div className={styles.aboutImageWrapper}>
            <div className={styles.profileBox}>
              <img src="/profile.jpg" alt="Profile" className={styles.profileImage} />
              <div className={styles.imageFallback}>Upload profile.jpg to public folder</div>
            </div>
            <div className={styles.verticalText}>ABOUT ME</div>
          </div>
        </div>
      </section>



      {/* SKILLS SECTION */}
      <section id="skills" className={styles.section}>
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <div className={styles.sectionBadgeLine}></div>
            <div className={styles.sectionBadge}>Skills</div>
            <div className={styles.sectionBadgeLine}></div>
          </div>

          <div className={styles.marqueeContainer}>
            <div className={styles.skillsMarquee}>
              {[...skills, ...skills, ...skills].map((skill, index) => (
                <div key={index} className={styles.skillCard}>
                  <div className={styles.skillIconWrapper}>
                    {skill.icon}
                  </div>
                  <p className={styles.skillName}>{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className={styles.section}>
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <div className={styles.sectionBadgeLine}></div>
            <div className={styles.sectionBadge}>Education</div>
            <div className={styles.sectionBadgeLine}></div>
          </div>

          <div className={styles.educationGrid}>
            {education.map((edu, index) => (
              <div key={index} className={styles.eduCard}>
                <div className={styles.eduInfo}>
                  <h3>{edu.degree}</h3>
                  <p>{edu.institution}{edu.cgpa ? `, ${edu.cgpa}` : ""}</p>
                </div>
                <div className={styles.eduDate}>{edu.duration}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className={styles.section} style={{ background: "var(--bg-primary)" }}>
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <div className={styles.sectionBadgeLine}></div>
            <div className={styles.sectionBadge}>Projects</div>
            <div className={styles.sectionBadgeLine}></div>
          </div>
          <div className={styles.projectsGrid}>
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className={styles.section}>
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <div className={styles.sectionBadgeLine}></div>
            <div className={styles.sectionBadge}>Contact</div>
            <div className={styles.sectionBadgeLine}></div>
          </div>

          <div className={styles.contactContainer}>
            <div className={styles.contactFormWrapper}>
              <p>If you have any questions or concerns, please don't hesitate to contact me. I am open to any work opportunities that align with my skills and interests.</p>
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label>Your Name:</label>
                  <input type="text" name="name" value={formState.name} onChange={handleInputChange} required />
                </div>
                <div className={styles.formGroup}>
                  <label>Your Email:</label>
                  <input type="email" name="email" value={formState.email} onChange={handleInputChange} required />
                </div>
                <div className={styles.formGroup}>
                  <label>Your Message:</label>
                  <textarea name="message" rows={4} value={formState.message} onChange={handleInputChange} required></textarea>
                </div>
                <button type="submit" className={styles.submitBtn} disabled={loading}>
                  {loading ? "SENDING..." : "SEND MESSAGE"} <RiSendPlaneFill />
                </button>
              </form>
            </div>

            <div className={styles.contactInfoWrapper}>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}><FaEnvelope /></div>
                <div className={styles.infoText}>
                  <p>siktobiswas@gmail.com</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}><FaPhoneAlt /></div>
                <div className={styles.infoText}>
                  <p>+8801785613540</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}><FaMapMarkerAlt /></div>
                <div className={styles.infoText}>
                  <p>Basundhara R/A, Dhaka, Bangladesh</p>
                </div>
              </div>

              <div className={styles.contactSocials}>
                <a href="https://github.com/sawhardoSikto" target="_blank" rel="noopener noreferrer" className={styles.contactSocialIcon}><FaGithub /></a>
                <a href="https://www.linkedin.com/in/sawhardo-biswas-sikto-81b707171/" target="_blank" rel="noopener noreferrer" className={styles.contactSocialIcon}><FaLinkedin /></a>
                <a href="https://www.facebook.com/sikto123.biswas" target="_blank" rel="noopener noreferrer" className={styles.contactSocialIcon}><FaFacebook /></a>
                 <a href="https://leetcode.com/u/Sikto_Biswas/" target="_blank" rel="noopener noreferrer" className={styles.contactSocialIcon}><SiLeetcode /></a>
                 <a href="#" className={styles.contactSocialIcon}><FaTwitter /></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
