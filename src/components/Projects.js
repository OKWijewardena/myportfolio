import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import proj1 from '../assets/img/smartco.jpg';
import proj2 from '../assets/img/localshop.jpg';
import proj3 from '../assets/img/thinkable.jpg';
import proj4 from '../assets/img/ministore.jpg';
import proj5 from '../assets/img/smartco-mobile.jpg';
import proj6 from '../assets/img/social-media-ai.jpg';
import proj7 from '../assets/img/7.jpg';
import proj8 from '../assets/img/8.jpg';
import proj9 from '../assets/img/9.jpg';
import proj10 from '../assets/img/10.jpg';
import proj11 from '../assets/img/11.jpg';
import proj12 from '../assets/img/12.jpg';
import proj13 from '../assets/img/13.jpeg';
import arviHealth from '../assets/img/arvi-health.jpg';
import aiCodeGenerator from '../assets/img/ai-code-generator.jpg';
import aiTableCreator from '../assets/img/ai-table-creator.jpg';
import pdfQa from '../assets/img/pdf-qa.jpg';

const ease = [0.22, 1, 0.36, 1];
const vp = { once: false, amount: 0.2 };

// Heading: wipes in from the left like a curtain.
const wipeHead = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };
const eyebrowV = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};
const wipeV = {
  hidden: { clipPath: 'inset(-20% 100% -20% 0%)', opacity: 0, x: -40 },
  show: { clipPath: 'inset(-20% -5% -20% -5%)', opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};

// Tabs: drop in, buttons pop one by one.
const tabsV = {
  hidden: { opacity: 0, y: -24, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease, staggerChildren: 0.1, delayChildren: 0.15 } },
};
const tabBtnV = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 400, damping: 15 } },
};

// Cards: 3D flip-up from the bottom edge; image is revealed by a wipe.
const cardV = {
  hidden: { opacity: 0, rotateX: -70, y: 80, scale: 0.9, transformOrigin: '50% 100%' },
  show: (i = 0) => ({
    opacity: 1, rotateX: 0, y: 0, scale: 1,
    transition: { duration: 0.9, ease, delay: (i % 3) * 0.12, staggerChildren: 0.15, delayChildren: 0.3 + (i % 3) * 0.12 },
  }),
};
const imgV = {
  hidden: { clipPath: 'inset(100% 0 0 0)' },
  show: { clipPath: 'inset(0% 0 0 0)', transition: { duration: 0.9, ease } },
};
const bodyV = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export const Projects = () => {
  const [activeTab, setActiveTab] = useState('industrial');

  const tabs = [
    { id: 'industrial', label: 'Industry' },
    { id: 'university', label: 'University' },
    { id: 'research', label: 'Research' },
    { id: 'personal', label: 'Personal' },
  ];

  const projectData = {
    industrial: [
      { title: 'Arvi Health Mobile App', description: 'Mobile app for clinicians to manage patients on the go. Browse and search the full patient list, add new patients, create and review letters, record voice notes, and keep files in storage — all in one place.', imgUrl: `${process.env.PUBLIC_URL}/project_imgs/arvi-health.jpg`, projectLink: 'https://play.google.com/store/apps/details?id=com.healthai.mobile&hl=en&pli=1' },
      { title: 'Arvi Health', description: 'Medical SaaS platform for clinicians. Manages patient records and appointments with search by name, date of birth, appointment date and Medicare number, CSV patient import, letters, meeting minutes, tasks, templates and an AI assistant.', imgUrl: arviHealth, projectLink: 'https://platform.arvihealth.com/login' },
      { title: 'Thinkable', description: 'Event management platform with dual user roles — hosts and attendees. Hosts request admin approval, then list events with details and ticketing. Built with Strapi + Node.js backend and Next.js frontend.', imgUrl: proj3, projectLink: 'https://github.com/OKWijewardena/Thinkable_Frontend.git' },
      { title: 'SmartCo', description: 'SaaS platform for a Qatar-based company. Supports admin, employee, super admin, and customer roles. Built with Node.js + Express backend and React.js with Material UI.', imgUrl: proj1, projectLink: 'https://github.com/OKWijewardena/SmarCo.git' },
      { title: 'LocalShop', description: 'SaaS web app that lets customers create and manage their own online stores. Implemented with PHP Laravel.', imgUrl: proj2, projectLink: 'https://app.localshop.lk/login' },
      { title: 'SmartCo Mobile', description: 'Flutter mobile app for SmartCo Qatar customers, consuming Express.js APIs for data handling.', imgUrl: proj5, projectLink: 'https://github.com/OKWijewardena/SmartCo_monile_app.git' },
      { title: 'Ministore', description: 'SaaS platform enabling customers to build and run their own online stores, built with PHP Laravel.', imgUrl: proj4, projectLink: 'https://app.ministore.lk/login' },
      { title: 'AI Code Generator', description: 'Python + OpenAI powered app that generates style-matched code snippets based on user requirements.', imgUrl: aiCodeGenerator, projectLink: 'https://github.com/OKWijewardena/Table-converter-App.git' },
      { title: 'AI Table Creator', description: 'Python + OpenAI app that auto-generates structured tables from natural language descriptions.', imgUrl: aiTableCreator, projectLink: 'https://github.com/OKWijewardena/Table-converter-App.git' },
      { title: 'PDF Q&A App', description: 'AI-powered tool that reads PDF files and answers multiple questions using OpenAI and Python.', imgUrl: pdfQa, projectLink: 'https://github.com/OKWijewardena/PDF-Questions-App.git' },
      { title: 'Social Media AI', description: 'Python + OpenAI app that generates complete social media marketing strategies from a brief.', imgUrl: proj6, projectLink: 'https://github.com/OKWijewardena/Social-media-marketing-app.git' },
    ],
    university: [
      { title: 'Institute Management (MERN)', description: 'Class management system for a coaching institute built with MongoDB, Express, React, and Node.js.', imgUrl: proj7, projectLink: 'https://github.com/OKWijewardena/Institute-Management-System-MERN' },
      { title: 'Tea Collecting App', description: 'Finance management module for a tea factory using the MERN stack.', imgUrl: proj8, projectLink: 'https://github.com/OKWijewardena/Tea-Collecting-Website' },
      { title: 'IoT Button Mobile App', description: 'Doctor/nurse calling system connected to a physical IoT button, built with Java and Firebase in Android Studio.', imgUrl: proj9, projectLink: 'https://github.com/OKWijewardena/IotButtonMobileApp.git' },
      { title: 'Hotel Event Planner', description: 'Hotel event planning system built with Java and Apache Tomcat.', imgUrl: proj10, projectLink: 'https://github.com/OKWijewardena/Hotel-Management.git' },
      { title: 'AutoCare Mobile App', description: 'Supplier item management for a vehicle service and spare parts system, built with Java and SQLite.', imgUrl: proj11, projectLink: 'https://github.com/OKWijewardena/AutoCare-MAD-Project-.git' },
      { title: 'SoundSpace Store', description: 'Musical instruments e-commerce store built with HTML, CSS, JavaScript, and PHP.', imgUrl: proj12, projectLink: 'https://github.com/OKWijewardena/SoundSpace.git' },
    ],
    personal: [
      { title: 'TicketsMoon', description: 'Online event ticketing platform for Sri Lanka covering concerts, stage dramas, dinner dances and festivals. Users browse events by category and city, pick an exact seat or table on an interactive map, pay securely in rupees through Genie Business, and receive QR e-tickets by email instantly.', imgUrl: `${process.env.PUBLIC_URL}/project_imgs/ticketsmoon.jpg`, projectLink: 'https://ticketsmoon.com/' },
      { title: 'BusMate', description: 'Intercity bus ticket booking platform for Sri Lanka, in Sinhala, Tamil and English. Passengers search routes by date, pick window or aisle seats on a real seat map, pay by card through GeniePay, and get a QR ticket by SMS or email. Bus operators can register their buses and get passenger lists, QR check-in and booking reports.', imgUrl: `${process.env.PUBLIC_URL}/project_imgs/busmate.jpg`, projectLink: 'https://busmate.lk/' },
    ],
    research: [
      { title: 'ML Movie Casting App', description: 'Machine learning web application using Python Flask as the backend and React.js as the frontend for intelligent movie casting recommendations.', imgUrl: proj13, projectLink: 'https://github.com/OKWijewardena/Movie-Casting-App.git' },
    ],
  };

  return (
    <section className="projects-section" id="projects">
      <div className="container-custom">
        <motion.div
          className="section-header"
          variants={wipeHead}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.4 }}
        >
          <motion.div className="section-eyebrow" variants={eyebrowV}>What I've built</motion.div>
          <motion.h2 className="section-title" variants={wipeV}>Featured <span>Projects</span></motion.h2>
        </motion.div>

        <motion.div
          className="tab-nav-wrap"
          variants={tabsV}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.6 }}
        >
        <div className="tab-nav">
          {tabs.map(tab => (
            <motion.button
              key={tab.id}
              variants={tabBtnV}
              className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>
        </motion.div>

        <AnimatePresence mode="wait">
        <motion.div
          className="projects-grid"
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {projectData[activeTab].map((project, i) => (
            <motion.div
              className="reveal-fill"
              key={i}
              custom={i}
              variants={cardV}
              initial="hidden"
              whileInView="show"
              viewport={vp}
              style={{ transformPerspective: 1100 }}
            >
            <div className="project-card">
              <motion.div className="project-img-wrap" variants={imgV}>
                <img src={project.imgUrl} alt={project.title} />
                <div className="project-img-overlay" />
              </motion.div>
              <motion.div className="project-body" variants={bodyV}>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                {project.projectLink && (
                  <a
                    href={project.projectLink}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link-btn link-arrow"
                  >
                    View Project
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                )}
              </motion.div>
            </div>
            </motion.div>
          ))}
        </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};