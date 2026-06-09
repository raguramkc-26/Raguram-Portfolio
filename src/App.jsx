import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowUp,
} from "react-icons/fa";

import profilePhoto from "./assets/Raguram.jpg";

function App() {
  const [showTop, setShowTop] = useState(false);
  const projects = [
  {
    title: "Library Management System",
    description:
      "A full-stack MERN library management application with JWT authentication, role-based dashboards and REST APIs.",

    features: [
      "JWT Authentication",
      "Role Based Access Control",
      "CRUD Operations",
      "Responsive React Frontend",
    ],

    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JWT",
    ],

    frontend:
      "https://github.com/raguramkc-26/Library-Management-System-Frontend",

    backend:
      "https://github.com/raguramkc-26/Library-Management-System-Backend",

    live:
      "https://library-management-system-frontend-seven.vercel.app/login",
  },

  {
    title: "Bank Registration System",

    description:
      "A complete MERN stack banking registration portal with secure onboarding and account management.",

    features: [
      "User Registration & Login",
      "Account Dashboard",
      "Redux State Management",
      "REST API Backend",
    ],

    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Redux",
    ],

    frontend:
      "https://github.com/raguramkc-26/BANK-REGISTRATION",

    backend:
      "https://github.com/raguramkc-26/BANK-REGISTRATION-Back-End-",

    live:
      "https://bank-registration-red.vercel.app/register-type",
  },

  {
    title: "Government Majority Calculator",

    description:
      "A MERN application for calculating government majority requirements and parliamentary seat analysis.",

    features: [
      "Seat Calculations",
      "Political Analysis",
      "REST API Backend",
      "JWT Authentication",
    ],

    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JWT",
    ],

    frontend:
      "https://github.com/raguramkc-26/Government-Majority-Calculator-Front-end-",

    backend:
      "https://github.com/raguramkc-26/Government-Majority-Calculator-Back-End-",

    live:
      "https://government-majority-calculator.vercel.app/login",
  },
];
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-slate-950 text-white min-h-screen overflow-hidden">

      {/* BACKGROUND GLOW */}

      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div
          className="absolute
          top-[-100px]
          left-[-100px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-cyan-500/20
          blur-[140px]"
        />

        <div
          className="absolute
          bottom-[-100px]
          right-[-100px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-blue-500/20
          blur-[140px]"
        />

      </div>

      {/* NAVBAR */}

      <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <h1 className="text-2xl font-bold text-cyan-400">
            Raguram KC
          </h1>

          <div className="hidden md:flex gap-8">

            <Link
              to="about"
              smooth={true}
              duration={500}
              offset={-90}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              About
            </Link>

            <Link
              to="skills"
              smooth={true}
              duration={500}
              offset={-90}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Skills
            </Link>

            <Link
              to="experience"
              smooth={true}
              duration={500}
              offset={-90}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Experience
            </Link>

            <Link
              to="certifications"
              smooth={true}
              duration={500}
              offset={-90}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Certifications
            </Link>

            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-90}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Projects
            </Link>

            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-90}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Contact
            </Link>

          </div>
        </div>
      </nav>

      {/* HERO */}

      <section className="pt-32 pb-10 max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-16 items-center w-full">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="text-cyan-400 font-semibold tracking-widest uppercase">
              Welcome To My Portfolio
            </span>

            <h1 className="text-6xl md:text-7xl font-black mt-5">
  Raguram KC
</h1>

<div className="mt-3 mb-8 min-h-[40px]">
  <TypeAnimation
    sequence={[
      "MERN Full Stack Developer",
      2000,
      "AWS Certified Developer Associate",
      2000,
      "Frontend Developer",
      2000,
      "React Developer",
      2000,
    ]}
    wrapper="span"
    speed={50}
    repeat={Infinity}
    className="text-cyan-400 text-xl md:text-2xl font-semibold" 
  />
</div>
          <ul className="text-gray-300 text-lg leading-relaxed max-w-xl space-y-3">
  <li>✓ BE Computer Science Engineering Graduate</li>

  <li>✓ AWS Certified Developer Associate</li>

  <li>✓ AWS Certified Cloud Practitioner</li>

  <li>✓ MERN Stack Developer</li>

  <li>✓ React.js, Node.js, Express.js & MongoDB</li>
</ul>

            <div className="flex flex-wrap gap-4 mt-8">

              <a
                href="/RAGURAM KC MERN Stack Resume Corrected.pdf"
                download
                className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl flex items-center gap-2 transition"
              >
                <FaDownload />
                Download Resume
              </a>

              <a
                href="/RAGURAM KC MERN Stack Resume Corrected.pdf"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-500 hover:text-black transition"
              >
                View Resume
              </a>

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >

            <motion.img
              src={profilePhoto}
              alt="Raguram"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="w-96 h-96 object-cover rounded-full border-4 border-cyan-500 shadow-[0_0_50px_rgba(6,182,212,0.4)]"
            />

          </motion.div>

        </div>

      </section>

      {/* STATS */}

      <section className="max-w-7xl mx-auto px-6 pb-12">

        <div className="grid md:grid-cols-4 gap-6">

          {[
            ["3+", "Projects"],
            ["2", "AWS Certifications"],
            ["6", "Months Experience"],
            ["7.97", "CGPA"],
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="h-40 flex flex-col justify-center items-center bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-8 text-center"
            >
              <h3 className="text-4xl font-bold text-cyan-400">
                {item[0]}
              </h3>

              <p className="text-slate-300 mt-2">
                {item[1]}
              </p>
            </motion.div>
          ))}

        </div>

      </section>
            {/* ABOUT */}

      <section
        id="about"
        className="max-w-7xl mx-auto px-6 py-12"
      >

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <h2 className="text-5xl font-bold mb-12 text-center">
            About Me
          </h2>

          <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-3xl p-8">
  <ul className="space-y-6 text-slate-300 text-lg leading-8">
    <li>
      • BE Computer Science Engineering graduate from Francis Xavier Engineering College with a CGPA of 7.97/10.
    </li>

    <li>
      • AWS Certified Developer Associate and AWS Certified Cloud Practitioner with hands-on MERN Stack development experience.
    </li>

    <li>
      • Skilled in React.js, Node.js, Express.js, MongoDB, REST APIs and modern full-stack application development.
    </li>

    <li>
      • Passionate about building scalable web applications and continuously improving software development skills.
    </li>
  </ul>
</div>

        </motion.div>

      </section>

      {/* SKILLS */}

      <section
        id="skills"
        className="max-w-7xl mx-auto px-6 py-12"
      >

        <h2 className="text-5xl font-bold text-center mb-10">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="h-full bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-8"
          >
            <h3 className="text-cyan-400 text-xl font-bold mb-6">
              Frontend
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>React.js</li>
              <li>JavaScript</li>
              <li>HTML5</li>
              <li>CSS3</li>
              <li>Bootstrap</li>
              <li>Tailwind CSS</li>
            </ul>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="h-full bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-8"
          >
            <h3 className="text-cyan-400 text-xl font-bold mb-6">
              Backend
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>Node.js</li>
              <li>Express.js</li>
              <li>REST APIs</li>
              <li>JWT Authentication</li>
              <li>RBAC</li>
            </ul>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="h-full bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-8"
          >
            <h3 className="text-cyan-400 text-xl font-bold mb-6">
              Database
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>MongoDB</li>
              <li>SQL</li>
              <li>Mongoose</li>
              <li>CRUD Operations</li>
            </ul>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="h-full bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-8"
          >
            <h3 className="text-cyan-400 text-xl font-bold mb-6">
              Tools & Cloud
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>AWS</li>
              <li>Git</li>
              <li>GitHub</li>
              <li>Postman</li>
            </ul>
          </motion.div>

          <motion.div
  whileHover={{ scale: 1.05 }}
  className="h-full bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-8"
>
  <h3 className="text-cyan-400 text-xl font-bold mb-6">
    Soft Skills
  </h3>

  <ul className="space-y-3 text-slate-300">
    <li>Problem Solving</li>
    <li>Communication</li>
    <li>Team Collaboration</li>
    <li>Time Management</li>
    <li>Adaptability</li>
  </ul>
</motion.div>

        </div>

      </section>

      {/* EXPERIENCE */}

      <section
        id="experience"
        className="max-w-7xl mx-auto px-6 py-12"
      >

        <h2 className="text-5xl font-bold text-center mb-10">
          Experience
        </h2>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-3xl p-8"
        >

          <div className="flex flex-col md:flex-row md:justify-between">

            <div>
              <h3 className="text-2xl font-bold">
                Frontend Developer Intern
              </h3>

              <p className="text-cyan-400 mt-2">
                Muthu Soft Labs
              </p>
            </div>

            <div className="text-slate-400 mt-4 md:mt-0">
              Jul 2025 - Dec 2025
            </div>

          </div>

          <ul className="mt-8 space-y-4 text-slate-300">

            <li>
              Built UI components using React concepts,
              HTML, CSS and JavaScript.
            </li>

            <li>
              Integrated REST APIs and handled asynchronous
              operations using async/await.
            </li>

            <li>
              Applied ES6 features including arrow functions,
              destructuring and modules.
            </li>

            <li>
              Collaborated with team members to debug issues
              and improve application performance.
            </li>

          </ul>

        </motion.div>

      </section>

      {/* CERTIFICATIONS */}

      <section
        id="certifications"
        className="max-w-7xl mx-auto px-6 py-12"
      >

        <h2 className="text-5xl font-bold text-center mb-10">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {[
            "AWS Certified Developer Associate",
            "AWS Certified Cloud Practitioner",
            "IIT-M Pravartak Certified MERN Full Stack Developer",
            "Career Edge - TCS iON",
          ].map((cert, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              className="min-h-[120px] flex items-center bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-8"
            >
              <h3 className="text-xl font-semibold text-cyan-400">
                {cert}
              </h3>
            </motion.div>
          ))}

        </div>

      </section>
            {/* PROJECTS */}

      <section
        id="projects"
        className="max-w-7xl mx-auto px-6 py-12"
      >

        <h2 className="text-5xl font-bold text-center mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
  key={index}
  whileHover={{
    y: -10,
    scale: 1.03,
  }}
  className="
  bg-slate-900/80
  border
  border-cyan-500/20
  rounded-3xl
  p-6
  backdrop-blur-xl
  hover:border-cyan-400
  hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]
  transition-all
  duration-300
  "
>
  <div className="flex items-center gap-3 mb-4">
    <span className="bg-cyan-500 text-black text-xs px-3 py-1 rounded-full font-semibold">
      MERN
    </span>
  </div>

  <h3 className="text-2xl font-bold mb-4">
    {project.title}
  </h3>

  <p className="text-slate-300 leading-7 mb-5">
    {project.description}
  </p>

  <ul className="space-y-2 mb-5 text-slate-300 text-sm">
    {project.features.map((feature, i) => (
      <li key={i}>• {feature}</li>
    ))}
  </ul>

  <h4 className="text-xs uppercase text-slate-500 mb-3 tracking-wider">
    Tech Stack
  </h4>

  <div className="flex flex-wrap gap-2 mb-6">
    {project.techStack.map((tech, i) => (
      <span
        key={i}
        className="
        px-3
        py-1
        rounded-full
        text-xs
        border
        border-cyan-500/30
        bg-slate-800
        text-cyan-300
        "
      >
        {tech}
      </span>
    ))}
  </div>

  <div className="grid grid-cols-3 gap-2">
    <a
      href={project.frontend}
      target="_blank"
      rel="noreferrer"
      className="
      text-center
      border
      border-cyan-500
      rounded-lg
      py-2
      text-sm
      hover:bg-cyan-500
      hover:text-black
      transition
      "
    >
      Frontend
    </a>

    <a
      href={project.backend}
      target="_blank"
      rel="noreferrer"
      className="
      text-center
      border
      border-cyan-500
      rounded-lg
      py-2
      text-sm
      hover:bg-cyan-500
      hover:text-black
      transition
      "
    >
      Backend
    </a>

    <a
      href={project.live}
      target="_blank"
      rel="noreferrer"
      className="
      text-center
      bg-cyan-500
      rounded-lg
      py-2
      text-black
      text-sm
      font-semibold
      hover:bg-cyan-400
      transition
      "
    >
      Live Demo
    </a>
  </div>
</motion.div>
          ))}

        </div>

      </section>
{/* CONTACT */}

<section
  id="contact"
  className="max-w-6xl mx-auto px-6 py-20"
>
  <h2 className="text-5xl font-bold text-center mb-8">
    Contact Me
  </h2>

  <p className="text-center text-slate-400 max-w-2xl mx-auto mb-12">
    Interested in collaborating or discussing opportunities?
    Feel free to reach out through email or LinkedIn.
  </p>

  <div className="grid md:grid-cols-2 gap-10 items-start">

    {/* Left Side */}

    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 self-start">

      <h3 className="text-2xl font-bold text-cyan-400 mb-8">
        Let's Connect
      </h3>

      <div className="space-y-6">

        <div>
          <p className="text-slate-500 uppercase text-sm tracking-wider">
            Email
          </p>

          <p className="text-xl font-semibold mt-2">
            raguramkc038@gmail.com
          </p>
        </div>

        <div>
          <p className="text-slate-500 uppercase text-sm tracking-wider">
            Location
          </p>

          <p className="text-xl font-semibold mt-2">
            Chennai, Tamil Nadu
          </p>
        </div>

        <div>
          <p className="text-slate-500 uppercase text-sm tracking-wider mb-4">
            Connect With Me
          </p>

          <div className="flex gap-6 mt-2">

            <a
              href="https://github.com/raguramkc-26"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center text-2xl hover:bg-cyan-500 hover:text-black transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/raguramkc"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center text-2xl hover:bg-cyan-500 hover:text-black transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:raguramkc038@gmail.com"
              className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center text-2xl hover:bg-cyan-500 hover:text-black transition"
            >
              <FaEnvelope />
            </a>

          </div>
        </div>

      </div>

    </div>

    {/* Right Side */}

    <motion.div
      whileHover={{ scale: 1.01 }}
      className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8"
    >
    <form
  className="space-y-6"
  onSubmit={(e) => e.preventDefault()}
>

  <input
  type="text"
  placeholder="Your Name"
  required
  className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:border-cyan-500 outline-none"
/>

<input
  type="email"
  placeholder="Your Email"
  required
  className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:border-cyan-500 outline-none"
/>

<textarea
  rows="1.6"
  placeholder="Your Message"
  required
  className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:border-cyan-500 outline-none resize-none"
/>

  <button
    type="submit"
    className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-xl font-semibold transition"
  >
    Send Message
  </button>

</form>

    </motion.div>

  </div>

</section>

      {/* FOOTER */}

<footer className="border-t border-slate-800 mt-8">
  <div className="max-w-7xl mx-auto px-6 py-8">

    <p className="text-center text-slate-400">
      © {new Date().getFullYear()} Raguram KC | MERN Full Stack Developer
    </p>

  </div>
</footer>

      {/* BACK TO TOP */}

      {showTop && (
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          className="fixed bottom-6 right-6 bg-cyan-500 hover:bg-cyan-600 p-4 rounded-full shadow-lg transition"
        >
          <FaArrowUp />
        </button>
      )}

    </div>
  );
}

export default App;