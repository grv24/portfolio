import { Mail, Phone, Github, Linkedin, MapPin, Download, Printer, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import gsap from 'gsap';

const Resume = () => {
  useEffect(() => {
    // Animate resume entrance
    gsap.from('#resume', {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out'
    });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-20 bg-gradient-to-b from-slate-50 to-white relative print:py-0 print:pt-0 print:mt-0">
      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 no-print"
      >
        <ArrowUp size={24} />
      </motion.button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 print:px-0 print:max-w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 print:hidden"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Resume
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Download my complete resume or print it for your reference
          </p>
        </motion.div>

        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 py-8 px-4 sm:px-6 lg:px-8 rounded-3xl print:min-h-0 print:py-0 print:px-0 print:bg-white print:rounded-none">
          {/* Action Buttons - Hidden in print */}
          <div className="max-w-4xl mx-auto mb-6 flex gap-3 justify-end no-print">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200"
            >
              <Printer size={18} />
              <span className="font-medium">Print</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:bg-blue-700"
            >
              <Download size={18} />
              <span className="font-medium">Download PDF</span>
            </motion.button>
          </div>

          {/* Resume Container */}
          <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden print:shadow-none print:rounded-none print:max-w-full print:mt-0 print:pt-0">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white px-8 sm:px-12 py-10 print:!bg-white print:!text-gray-900 print:py-1 print:pt-1 print:px-6 print:border-b print:border-gray-900 print:bg-none print:mt-0">
              {/* Web View */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 print:hidden">
                <div className="flex-1">
                  <h1 className="text-4xl sm:text-5xl font-bold mb-3 tracking-tight">Gourav Mahobe</h1>
                  <p className="text-blue-100 text-lg font-medium">Full-Stack MERN Developer</p>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-blue-50">
                    <Mail size={16} />
                    <a href="mailto:gouravmahobeofficial@gmail.com" className="hover:text-white transition-colors">
                      gouravmahobeofficial@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-blue-50">
                    <Phone size={16} />
                    <span>(+91) 9340097119</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-50">
                    <Github size={16} />
                    <a href="https://github.com/grv24" className="hover:text-white transition-colors">
                      github.com/grv24
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-blue-50">
                    <Linkedin size={16} />
                    <a href="https://linkedin.com/in/gourav-mahobe" className="hover:text-white transition-colors">
                      linkedin.com/in/gourav-mahobe
                    </a>
                  </div>
                </div>
              </div>

              {/* Print View - Compact Header */}
              <div className="hidden print:block text-center">
                <h1 className="text-xl font-bold mb-0.5 text-gray-900">Gourav Mahobe</h1>
                <p className="text-[10px] text-gray-700 mb-0.5">Full-Stack MERN Developer</p>
                <div className="text-[9px] text-gray-900 flex items-center justify-center flex-wrap gap-x-2 gap-y-0">
                  <span>gouravmahobeofficial@gmail.com</span>
                  <span>•</span>
                  <span>(+91) 9340097119</span>
                  <span>•</span>
                  <span>github.com/grv24</span>
                  <span>•</span>
                  <span>linkedin.com/in/gourav-mahobe</span>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="px-8 sm:px-12 py-10 print:px-6 print:py-2">
              {/* Professional Experience */}
              <Section title="Professional Experience">
                <Job
                  company="Umpteen Innovation"
                  location="Bhopal, India"
                  date="Apr 2023 - Sep 2023"
                  role="Frontend Developer (React JS)"
                  achievements={[
                    "Developed dynamic user interfaces using React.js with advanced animations powered by GSAP and Framer Motion, enhancing user engagement and visual appeal.",
                    "Engineered interactive components with smooth animations and transitions to improve the overall user experience and create an engaging, intuitive UI.",
                    "Collaborated closely with cross-functional teams to implement UI features and ensure consistent design across applications."
                  ]}
                />
                <Job
                  company="Appbirds Technologies"
                  location="Ahmedabad Gujarat, India"
                  date="Nov 2023 - Nov 2024"
                  role="MERN Stack Developer"
                  achievements={[
                    "Developed and maintained server-side applications using Node.js, Express, and Next.js, optimizing API integrations and enhancing client experiences across various platforms.",
                    "Integrated Razorpay payment gateway, configuring secure and reliable transactions to ensure smooth operation and compliance with industry standards.",
                    "Redesigned and optimized UI components with React and modern styling libraries, creating responsive and intuitive user interfaces that improved usability and performance.",
                    "Implemented state management using Redux and Redux Thunk to handle asynchronous operations, enhancing data flow consistency and improving the maintainability and performance of application components.",
                    "Focused on API development and integration, working with RESTful APIs to streamline backend communication and improve the user experience with faster, more reliable interactions."
                  ]}
                />
                <Job
                  company="Businessroom, India"
                  location=""
                  date="Mar 2025 - Aug 2025"
                  role="Team Lead (MERN Stack)"
                  achievements={[
                    "Led a MERN development team, managing planning, architecture, and delivery.",
                    "Mentored developers and maintained code quality and workflows.",
                    "Designed scalable backend & frontend systems using Node.js, React, and MongoDB."
                  ]}
                />
              </Section>

              {/* Freelancing Experience */}
              <Section title="Freelancing Experience">
                <Job
                  company="Oroinfo Tech"
                  location=""
                  date="Aug 2025 - Present"
                  role="Full-Stack MERN Developer (Project Basis)"
                  achievements={[
                    "Built a multi-panel application ecosystem with hierarchical admin roles and multiple client dashboards.",
                    "Engineered a high-performance Node.js & Redis backend for real-time data sync and low-latency updates.",
                    "Implemented a cron-server infrastructure capable of processing 700+ third-party API requests per second and updating Redis for real-time propagation.",
                    "Developed complex commission, settlement, and partnership settlement logic with auditability and scale.",
                    "Managed containerized deployments with Docker and VPS-based scaling strategies."
                  ]}
                />
                <Job
                  company="IBookExch"
                  location=""
                  date="Aug 2024 - Jan 2025"
                  role="Frontend Developer (React JS)"
                  achievements={[
                    "Developed the frontend of a real-time, multi-panel application using React.js, Tailwind CSS, and React Query, handling complex state management and efficient data fetching.",
                    "Built custom themes for a personalized user experience, ensuring a responsive and visually appealing UI across devices.",
                    "Integrated WebSockets to enable real-time communication, delivering live updates and notifications to users, enhancing interactivity and engagement."
                  ]}
                />
                <Job
                  company="Independent Automation & Scraping Projects"
                  location=""
                  date=""
                  role=""
                  achievements={[
                    "Built automation and scraping systems using Puppeteer & Playwright optimized for large-scale parallel execution.",
                    "Developed distributed worker systems and queues for high-frequency tasks.",
                    "Implemented Redis Pub/Sub messaging pipelines for reliable workload distribution.",
                    "Created Dockerized microservice environments for automation workers and API pipelines.",
                    "Managed VPS deployments using PM2, Nginx and performed scaling & performance tuning."
                  ]}
                />
              </Section>

              {/* Education */}
              <Section title="Education">
                <div className="space-y-4 print:space-y-0.5">
                  <div className="border-l-4 border-blue-500 pl-4 print:border-l-2 print:pl-2 print:border-gray-600">
                    <h3 className="font-bold text-gray-900 text-base print:text-[10px] print:inline">B.Tech in Electrical Engineering</h3>
                    <p className="text-gray-700 font-medium print:text-[10px] print:inline print:ml-1 print:before:content-[',_']">Indira Gandhi Engineering College, Sagar M.P.</p>
                    <p className="text-gray-600 text-sm print:text-[10px] print:inline print:ml-1">2017 - 2022</p>
                  </div>
                  <div className="border-l-4 border-blue-400 pl-4 print:border-l-2 print:pl-2 print:border-gray-600">
                    <h3 className="font-bold text-gray-900 text-base print:text-[10px] print:inline">Intermediate</h3>
                    <p className="text-gray-700 font-medium print:text-[10px] print:inline print:ml-1 print:before:content-[',_']">Madhya Pradesh Board of Secondary Education (MPBSE)</p>
                  </div>
                </div>
              </Section>

              {/* Skills */}
              <Section title="Skills">
                <div className="space-y-4 print:space-y-0">
                  <SkillCategory
                    category="Proficient"
                    skills={[
                      "React", "Redux", "React Query", "JavaScript (ES6+)", "TypeScript",
                      "Node.js", "Express.js", "MongoDB", "Next.js", "Git"
                    ]}
                  />
                  <SkillCategory
                    category="Experienced"
                    skills={[
                      "Docker", "Redis Pub/Sub", "Puppeteer", "Playwright",
                      "AWS EC2", "S3 buckets", "React Native", "Jenkins", "Linux"
                    ]}
                  />
                </div>
              </Section>
            </div>
          </div>

          {/* Footer */}
          <div className="max-w-4xl mx-auto mt-6 text-center text-sm text-slate-600 no-print">
            <p>This resume is built with React, Vite, and Tailwind CSS</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Section Component
function Section({ title, children }) {
  return (
    <section className="mb-10 last:mb-0 print:mb-2 print:last:mb-0 print:avoid-break">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-4 border-blue-600 inline-block print:text-base print:mb-1 print:pb-0.5 print:border-b print:border-gray-800">
        {title}
      </h2>
      <div className="mt-6 space-y-6 print:mt-1 print:space-y-1">
        {children}
      </div>
    </section>
  );
}

// Job Component
function Job({ company, location, date, role, achievements }) {
  return (
    <div className="relative pl-6 pb-6 border-l-2 border-slate-200 last:border-l-0 last:pb-0 hover:border-blue-400 transition-colors group print:pl-0 print:pb-1 print:mb-1 print:border-l-0 print:avoid-break">
      {/* Timeline dot */}
      <div className="absolute -left-2 top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-md group-hover:scale-125 transition-transform print:hidden"></div>
      
      <div className="bg-slate-50 rounded-lg p-5 group-hover:bg-blue-50 transition-colors shadow-sm print:bg-white print:p-0 print:shadow-none print:rounded-none">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3 print:flex-row print:mb-0.5">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 print:text-xs print:inline">{company}</h3>
            {location && (
              <p className="text-sm text-gray-600 flex items-center gap-1 mt-1 print:text-[10px] print:mt-0 print:inline print:ml-1">
                <MapPin size={14} className="print:hidden" />
                <span className="print:before:content-[',_']">{location}</span>
              </p>
            )}
          </div>
          {date && (
            <span className="text-sm font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full whitespace-nowrap print:text-[10px] print:bg-transparent print:text-gray-900 print:px-0 print:py-0 print:font-normal">
              {date}
            </span>
          )}
        </div>
        
        {role && (
          <p className="text-base font-semibold text-gray-800 mb-3 italic print:text-[10px] print:mb-0.5 print:font-semibold print:not-italic">{role}</p>
        )}
        
        <ul className="space-y-2 print:space-y-0">
          {achievements.map((achievement, index) => (
            <li key={index} className="flex gap-3 text-gray-700 text-sm leading-relaxed print:gap-1 print:text-[10px] print:leading-tight">
              <span className="text-blue-600 font-bold mt-1 flex-shrink-0 print:text-gray-900 print:mt-0">•</span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Skill Category Component
function SkillCategory({ category, skills }) {
  return (
    <div className="print:mb-0">
      <h3 className="font-bold text-gray-900 mb-3 text-base print:text-[10px] print:mb-0 print:inline">{category}: </h3>
      <div className="flex flex-wrap gap-2 print:inline print:gap-0">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-900 rounded-lg text-sm font-medium border border-blue-200 hover:shadow-md hover:scale-105 transition-all duration-200 print:px-0 print:py-0 print:bg-transparent print:text-gray-900 print:border-0 print:text-[10px] print:font-normal print:after:content-[',_'] last:print:after:content-['']"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Resume;

