
import supportai from "./assets/supportai-dashboard.png"
import portal_img from "./assets/portal_img.png"
import appointment from "./assets/appointment.png"
import main_banner_bg from "./assets/main_banner_bg.png"
import header_img from "./assets/header_img.png"
import { CgPerformance } from "react-icons/cg";
import { DiResponsive } from "react-icons/di";
import { GiMatterStates } from "react-icons/gi";
import { SiSpeedtest } from "react-icons/si";
import { GrGithub } from "react-icons/gr";
import { GrLinkedin } from "react-icons/gr";
import { AiOutlineMail } from "react-icons/ai";
import { FaArrowCircleRight } from "react-icons/fa";
export const specialized = [
    {
        id: "1",
        name: "Backend APIs & Databases",
        description: "REST APIs with FastAPI, SQLAlchemy, Pydantic and PostgreSQL.",
        performance: "Ownership checks, transactions and rollback",
        icon: CgPerformance
    },
    {
        id: "2",
        name: "AI & Workflow Automation",
        description: "Groq API tool calling, human approval, background notifications and APScheduler reporting.",
        performance: "Retry mechanisms and idempotent workflows",
        icon: GiMatterStates
    },
    {
        id: "3",
        name: "Frontend Development",
        description: "HTML, CSS, JavaScript, React, Next.js, TypeScript and Tailwind CSS.",
        performance: "Accessible, reusable UI components and API integration",
        icon: DiResponsive
    },
    {
        id: "4",
        name: "Testing & Deployment",
        description: "pytest, Vitest, Git, structured logging, Docker and Render deployment.",
        performance: "SupportAI: 181 backend tests passed",
        icon: SiSpeedtest
    },
]

export const NavItems = [
    { id: '1', Link: 'Home', Href: '#home' },
    { id: '3', Link: 'Projects', Href: '#featured' },
    { id: '2', Link: 'About', Href: '#about' },
    { id: '5', Link: 'Skills', Href: '#services' },
    { id: '4', Link: 'Contact', Href: '#contact' }
 ]

export const PageLoad = [
    { id: '1', performance: "181", name: "Backend tests passed" },
    { id: '2', performance: "58", name: "Frontend tests passed" },
    { id: '3', performance: "5", name: "Portfolio projects" }
]

export const featuredProject = [
  {
        id: 'supportai',
        name: "SupportAI — Customer Support Automation V2",
        description: "Full-stack portfolio demo for AI-assisted support, with human-approved ticket creation, authenticated workflows, scheduled reports, notifications, retries and transaction safety. Documented test results: 181 backend and 58 frontend tests passed. Demo uses simulated orders; email and scheduling are configurable.",
        image: supportai,
        techStack: ["Python", "FastAPI", "PostgreSQL", "React"],
        Icon: FaArrowCircleRight,
        url: "https://supportai-frontend-qqu6.onrender.com",
        repo: "https://github.com/slimA456/ai--support-customer-support",
        docs: "https://ai-support-customer-support.onrender.com/docs"
  },
  {
        id: '1',
        name: "Appointment App",
        description: "Responsive appointment-booking interface for browsing doctors and booking appointments.",
        image: appointment,
        techStack: ["React", "Tailwind", "Clerk", "TypeScript"],
        Icon: FaArrowCircleRight,
         url :"https://slimA456.github.io/-appointment/"
  },
  {
        id: '2',
        name: "Job Portal App",
        description: "Job portal interface for browsing opportunities and employer recruitment workflows.",
        image: portal_img,
        techStack: ["React", "Tailwind", "Clerk", "TypeScript"],
        Icon: FaArrowCircleRight,
        url :"https://slimA456.github.io/job-portal/"
  },
  {
        id: '3',
        name: "Grocery Delivery App",
        description: "Online grocery shopping interface with product browsing and cart workflows.",
        image: main_banner_bg,
        techStack: ["React", "Tailwind", "Clerk", "TypeScript"],
        icon: FaArrowCircleRight,
        url :"https://slimA456.github.io/grocery-delivery/"
  },
  {
        id: '4',
        name: "Restaurant Website",
        description: "Responsive restaurant website for exploring menus and ordering.",
        image: header_img,
        techStack: ["React", "Tailwind", "Clerk", "TypeScript"],
        Icon: FaArrowCircleRight,
         url :"https://slimA456.github.io/restaurant-website"
  },
]

export const Additional = [
    { id: '1', Name: "SQLAlchemy & Pydantic", Description: "Database models and API validation" },
    { id: '2', Name: "APScheduler & Groq API", Description: "Scheduled jobs and AI tool calling" },
    { id: '3', Name: "Git, Docker & Render", Description: "Version control and deployment" }
]

export const QuickLinks = [
 
    {
        id:"1",
        name:"About",
        Link:"#about"
    },
    {
        id:"2",
        name:"Projects",
         Link:"#featured"
    },
    {
        id:"3",
        name:"Skills",
        Link:"#services"
    },
    {
        id:"4",
        name:"Contact",
        Link:"#contact"
    },
    

]

export const connect = [
    {
        id:"1",
        name:"GitHub",
        url:"https://github.com/slimA456",
        icon:  GrGithub
    },
    {
        id:"2",
        name:"LinkedIn",
        url:"https://www.linkedin.com/in/abu-samura-386897340/",
        icon: GrLinkedin
    },
    {
        id:"3",
        name:"Email",
        url:"mailto:abubakarrsamura105@gmail.com",
        icon: AiOutlineMail
    }
]