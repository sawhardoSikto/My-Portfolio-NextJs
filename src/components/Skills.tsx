"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  FiCheckSquare, FiCode, FiCpu, FiDatabase, FiGitBranch, FiGlobe,
  FiHardDrive, FiHeadphones, FiLayers, FiLock, FiMessageSquare, FiMonitor,
  FiPlayCircle, FiRepeat, FiServer, FiSettings, FiShare2, FiTerminal, FiWifi, FiZap,
} from "react-icons/fi";
import { SiDotnet, SiNestjs, SiPostman, SiPython, SiReact } from "react-icons/si";
import styles from "./Skills.module.css";

const groups = [
  {
    name: "IT support",
    icon: FiHeadphones,
    items: [
      [FiHeadphones, "Troubleshooting", "Reproduce issues, explain the fix and follow up with customers."],
      [FiPlayCircle, "User onboarding", "Walk new customers through product features with live demonstrations."],
      [FiMessageSquare, "Issue reporting", "Document bugs, user feedback and improvement requests for the team."],
      [FiMonitor, "Operating systems", "Install and troubleshoot applications on Windows, Linux and macOS."],
      [FiCpu, "Hardware", "Identify basic PC hardware issues and troubleshoot peripherals."],
      [FiCheckSquare, "Software testing", "Apply quality assurance and testing practices from 80 hours of EDGE training."],
    ],
  },
  {
    name: "Networking",
    icon: FiWifi,
    items: [
      [FiWifi, "Connectivity", "LAN, WAN and Wi-Fi fundamentals for local and remote connections."],
      [FiLayers, "Network models", "Use the OSI model and TCP/IP layers to narrow down connectivity issues."],
      [FiShare2, "IP addressing", "IPv4 addresses, subnetting, CIDR notation and variable-length subnet masks (VLSM)."],
      [FiServer, "Network services", "DNS for name resolution, DHCP for address assignment and ARP for local delivery."],
      [FiRepeat, "Routing & switching", "How switches, routers and network address translation (NAT) move traffic."],
      [FiGlobe, "Protocols", "TCP and UDP transport, plus HTTP and HTTPS for web traffic."],
    ],
  },
  {
    name: "Development",
    icon: FiCode,
    items: [
      [SiDotnet, "C# & .NET", "ASP.NET Core APIs, three-layer architecture, MVC and Windows Forms."],
      [SiReact, "Frontend", "Build responsive interfaces with React, Next.js, TypeScript and Tailwind CSS."],
      [SiNestjs, "Backend", "Create REST APIs with NestJS and JavaScript or TypeScript."],
      [SiPython, "Python", "Process meal records with Pandas and deliver balance updates through Telegram."],
      [FiLock, "Access control", "JWT authentication and role-based permissions for accounts and admin tools."],
      [FiTerminal, "Other languages", "PHP for web applications, plus programming in Java and C++."],
    ],
  },
  {
    name: "Data & tools",
    icon: FiDatabase,
    items: [
      [FiDatabase, "Relational databases", "Microsoft SQL Server, PostgreSQL and MySQL for structured application data."],
      [FiHardDrive, "Document databases", "Store and retrieve document-based data with MongoDB."],
      [FiSettings, "Object mapping", "Connect .NET and TypeScript applications to databases using Entity Framework Core and TypeORM."],
      [FiGitBranch, "Version control", "Track changes with Git and manage project repositories on GitHub."],
      [SiPostman, "API testing", "Inspect requests, authentication headers and API responses with Postman."],
      [FiZap, "Automation", "Schedule GitHub Actions workflows and read financial records through the Google Sheets API."],
    ],
  },
] as const;

export default function Skills() {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (active + 1) % groups.length; break;
      case "ArrowLeft": next = (active + groups.length - 1) % groups.length; break;
      case "Home": next = 0; break;
      case "End": next = groups.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current?.querySelectorAll("button")[next].focus();
  }

  return (
    <div data-reveal="70">
      <div className={styles.tabs} ref={tabs} role="tablist" aria-label="Skill categories">
        {groups.map(({ name, icon: Icon }, index) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={`tab-${index}`}
            aria-controls={`skills-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onKeyDown={navigate}
            onClick={() => setActive(index)}
          >
            <Icon aria-hidden /> {name}
          </button>
        ))}
      </div>
      {groups.map(({ name, items }, index) => (
        <div
          key={name}
          role="tabpanel"
          className={styles.panel}
          id={`skills-${index}`}
          aria-labelledby={`tab-${index}`}
          hidden={index !== active}
          tabIndex={0}
        >
          {items.map(([Icon, title, description]) => (
            <article key={title}>
              <Icon aria-hidden />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      ))}
    </div>
  );
}
