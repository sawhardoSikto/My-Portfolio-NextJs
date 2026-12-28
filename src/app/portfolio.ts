export const github = "https://github.com/sawhardoSikto";
export const linkedin = "https://www.linkedin.com/in/sawhardo-biswas-sikto-81b707171/";

export const supportWork = [
  "Troubleshoot reported issues with customers, explain the steps to resolve them and follow up to check that the fix worked.",
  "Onboard customers with live software demonstrations and guide them through common tasks.",
  "Document bugs, customer feedback and feature requests for the team responsible for each issue.",
];

export const certificates = [
  {
    title: "Quality Assurance and Software Testing",
    issuer: "IIT, Jahangirnagar University",
    date: "30 January 2025",
    description: "Completed 80 hours of training from November 2024 to January 2025 through the Bangladesh Computer Council’s EDGE project.",
    file: "edge-software-testing",
  },
  {
    title: "IT Essentials: PC Hardware and Software",
    issuer: "Cisco Networking Academy",
    date: "31 August 2022",
    description: "Completed Cisco’s IT Essentials course on computer components, operating systems and hardware and software troubleshooting.",
    file: "cisco-it-essentials",
  },
];

export const projects = [
  {
    title: "Ushaan",
    category: "Community fund management",
    year: "2026",
    description: "Built and deployed a fund management system for 20+ active members. It automates monthly bills and fines, tracks income and expenses, and generates monthly summaries.",
    details: "Admins, accountants, secretaries and members each have different permissions.",
    tags: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "TypeORM", "JWT"],
    link: `${github}/Community-Fund-Management-System`,
    demo: "https://ushaan.vercel.app",
  },
  {
    title: "Meal & Expense Tracking Bot",
    category: "Automation",
    description: "Built a Telegram bot that reads hostel accounts from Google Sheets, calculates meal rates and outstanding dues, and sends balance summaries to members.",
    details: "Scheduled GitHub Actions workflows run recurring checks and cache snapshots of the accounts.",
    link: `${github}/AI-Integrated-Telegram-Bot`,
    tags: ["Python", "Telegram Bot API", "Google Sheets API", "Pandas", "GitHub Actions"],
  },
  {
    title: "E-commerce Platform",
    category: "Full-stack application",
    year: "2026",
    description: "Built a responsive storefront for managing products, carts, orders and users. The REST API handles sign-in, role-based permissions and email notifications.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "Tailwind CSS", "DaisyUI", "JWT"],
    link: `${github}/E_Commerce_Project_with_Next_and_Nest`,
  },
  {
    title: "University Management System API",
    category: "Backend engineering",
    year: "2025",
    description: "Separated data access, business logic and API endpoints into three layers. Added role-based CRUD operations for university records, email verification and password recovery.",
    tags: ["ASP.NET Core", "C#", "Entity Framework Core", "SQL Server", "JWT"],
    link: `${github}/learning-Advanced-Programming-with-.NET-Fall_24_25/tree/main/UniMS%20Project`,
  },
  {
    title: "Amar Cash",
    category: "Digital wallet",
    year: "2023",
    description: "Developed a Windows desktop simulator for digital wallet transactions, including money transfers, customer cash-outs and agent cash-ins.",
    tags: ["C#", ".NET", "Windows Forms", "SQL Server"],
    link: `${github}/Amar_Cash`,
  },
  {
    title: "Social Media Dashboard",
    category: "Web application",
    description: "Built a dashboard with user authentication and an admin panel that controls which features each account can access.",
    tags: ["PHP", "MySQL"],
    link: `${github}/Social-Media-Dashboard`,
  },
];

export const papers = [
  {
    title: "A Comparative Analysis of BiLSTM, CNN-BiLSTM, and Transformer Models for Bangla Sentiment Analysis",
    event: "IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence and Networking",
    venue: "CUET, Bangladesh",
    conference: "QPAIN",
    date: "April 2026",
    url: "https://doi.org/10.1109/QPAIN69676.2026.11545819",
  },
  {
    title: "Predictive Modeling Using Hematological Features for Dengue Fever Diagnosis in Bangladesh",
    event: "International Conference on Intelligent Data Analysis and Applications",
    venue: "Daffodil International University, Dhaka, Bangladesh",
    conference: "IDAA",
    date: "December 2025",
    url: "https://www.atlantis-press.com/proceedings/idaa-25/126024909",
  },
];

export const education = [
  ["B.Sc. in Computer Science & Engineering", "American International University-Bangladesh (AIUB) · CGPA 3.73/4.00", "2022 – 2026"],
  ["Higher Secondary Certificate (HSC)", "Cambrian College, Dhaka", "2019 – 2021"],
  ["Secondary School Certificate (SSC)", "Pangsha Govt. George High School", "2017 – 2019"],
];
