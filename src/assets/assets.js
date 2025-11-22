import Profile from "./images/Profile.jpg";
import CounselDesk from "./images/CounselDesk Home.png";
import ReadSphere from "./images/ReadSphere Home.png";
import KernelChat from "./images/KernelChat_SS.png";
import ManavRachna from "./images/Manav Rachna.jpg";
import SilverOak from "./images/silver oak.png";
import html from "./images/html.png";
import css from "./images/css.png";
import javascript from "./images/javascript.png";
import react from "./images/reactjs.png";
import bootstrap from "./images/bootstrap.png";
import tailwind from "./images/tailwindcss.png";
import node from "./images/nodejs.png";
import express from "./images/express.png";
import mysql from "./images/mysql.png";
import mongodb from "./images/mongodb.png";
import c from "./images/c.png";
import cpp from "./images/cpp.png";
import python from "./images/python.png";
import git from "./images/git.png";
import github from "./images/github.png";
import postman from "./images/postman.png";
import vscode from "./images/vscode.png";
import versel from "./images/vercel.png";
import netlify from "./images/netlify.png";
import compass from "./images/mc.png";
import xampp from "./images/xampp.png";

export const profile = Profile;

export const profileLinks = {
    github: 'https://github.com/Aayush6377',
    linkedin: 'https://www.linkedin.com/in/aayush-kukreja-b5885324a',
    instagram: "https://www.instagram.com/aayush_kukreja_75",
    resume: "https://drive.google.com/file/d/1_eocl-dytD5oomLzc9V2Mo9yXWTxspGM/view?usp=drive_link",
};

export const skillsInfo = [
    {
        title: "Frontend",
        skills: [
            { name: "HTML", logo: html },
            { name: "CSS", logo: css },
            { name: "JavaScript", logo: javascript },
            { name: "React JS", logo: react },
            { name: "Bootstrap", logo: bootstrap },
            { name: "Tailwind", logo: tailwind }
        ]
    },
    {
        title: "Backend",
        skills: [
            { name: "Node JS", logo: node },
            { name: "Express JS", logo: express },
            { name: "MySQL", logo: mysql },
            { name: "MongoDB", logo: mongodb }
        ]
    },
    {
        title: "Languages",
        skills: [
            { name: "C", logo: c },
            { name: "C++", logo: cpp },
            { name: "Python", logo: python },
            { name: "JavaScript", logo: javascript }
        ]
    },
    {
        title: "Tools",
        skills: [
            { name: "Git", logo: git },
            { name: "GitHub", logo: github },
            { name: "VS Code", logo: vscode },
            { name: "Postman", logo: postman },
            { name: "Compass", logo: compass },
            { name: "Xampp", logo: xampp },
            { name: "Vercel", logo: versel },
            { name: "Netlify", logo: netlify }
        ]
    }
];

export const experiences = [
    {
        id: 0,
        img: ManavRachna,
        role: "Student", 
        company: "Manav Rachna International Institute of Research and Studies",
        date: "Aug 2022 - Present",
        desc: "Currently pursuing a Bachelor’s in Computer Science Engineering with a focus on full-stack web development, artificial intelligence, and software engineering. Engaged in multiple academic and technical projects showcasing problem-solving and innovation.",
        skills: ["HTML", "CSS", "JavaScript", "ReactJS", "NodeJS"]
    },
    {
        id: 1,
        img: SilverOak,
        role: "Student", 
        company: "Silver Oak School",
        date: "Apr 2020 - Mar 2021",
        desc: "Completed higher secondary education with a specialization in Physics, Chemistry, Mathematics, and Information Technology, building a strong foundation for computing and analytical skills.",
        skills: ["HTML", "CSS", "JavaScript", "ReactJS", "NodeJS"]
    },
    {
        id: 2,
        img: SilverOak,
        role: "Student",
        company: "Silver Oak School",
        date: "Apr 2018 - Mar 2019",
        desc: "Completed secondary education with distinction, developing early interest in science and technology through academic and extracurricular participation.",
        skills: ["HTML", "CSS", "JavaScript", "ReactJS", "NodeJS"]
    }
];

export const education = [
    {
        id: 0,
        img: ManavRachna, 
        school: "Manav Rachna International Institute of Research and Studies",
        date: "Aug 2022 - Present",
        grade: "9.02 CGPA (till 6th Sem)",
        desc: "Currently pursuing a Bachelor’s in Computer Science Engineering with a focus on full-stack web development, artificial intelligence, and software engineering. Engaged in multiple academic and technical projects showcasing problem-solving and innovation.",
        degree: "Bachelor of Technology - B.Tech (Computer Science)"
    },
    {
        id: 1,
        img: SilverOak, 
        school: "Silver Oak School",
        date: "Apr 2020 - Mar 2021",
        grade: "95%",
        desc: "Completed higher secondary education with a specialization in Physics, Chemistry, Mathematics, and Information Technology, building a strong foundation for computing and analytical skills.",
        degree: "CBSE (XII) - PCM with Information Technology"
    },
    {
        id: 2,
        img: SilverOak,
        school: "Silver Oak School",
        date: "Apr 2018 - Mar 2019",
        grade: "89%",
        desc: "Completed secondary education with distinction, developing early interest in science and technology through academic and extracurricular participation.",
        degree: "CBSE (X)"
    }
];

export const projects = [
    {
        id: 0,
        title: "CounselDesk: AI-Powered Legal Services Platform",
        description: "CounselDesk is an AI-driven legal services platform designed to simplify access to legal guidance. It provides intelligent document drafting, case consultation, and lawyer-user communication through a secure and scalable MERN stack architecture. Integrated with Google Auth and JWT authentication, it ensures seamless, secure user management and real-time interactions.",
        image: CounselDesk,
        tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
        github: "https://github.com/Aayush6377/CounselDesk",
        webapp: "https://counsel-desk.vercel.app"
    },
    {
        id: 2,
        title: "KernelChat: Real-Time Secure Messaging App",
        description: "KernelChat is a modern, real-time messaging platform engineered for seamless communication. Built on the MERN stack with Socket.io, it features instant message delivery, at-rest encryption for privacy, and robust media sharing via Cloudinary. The application offers a responsive dark-mode UI, global state management with Zustand, and secure authentication flows.",
        image: KernelChat,
        tags: ["React", "Node.js", "Socket.io", "MongoDB", "Express", "Tailwind CSS", "Zustand"],
        github: "https://github.com/Aayush6377/KernelChat",
        webapp: "https://kernel-chat-six.vercel.app" 
    },
    {
        id: 2,
        title: "ReadSphere – Content Management System",
        description: "ReadSphere is a dynamic CMS platform that allows users to create, manage, and share blogs effortlessly. It features user authentication, post categorization, and a clean, EJS-powered interface for smooth content delivery. Built with the Node.js and Express backend, it provides robust CRUD functionality and MongoDB integration for efficient data handling.",
        image: ReadSphere,
        tags: ["Node.js", "MongoDB", "Express", "EJS", "HTML", "CSS", "JavaScript"],
        github: "https://github.com/Aayush6377/ReadSphere",
        webapp: "https://read-sphere-tan.vercel.app"
    }
]
