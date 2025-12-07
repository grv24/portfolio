import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Github, Linkedin, Mail } from "lucide-react";
import Scene3D from "./Scene3D";

// Constants
const SOCIAL_LINKS = [
  { icon: Github, href: "https://github.com/grv24", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/gourav-mahobe",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:gouravmahobeofficial@gmail.com",
    label: "Email",
  },
];

const Hero = ({ onViewResume }) => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    // Guard clause for refs
    if (!titleRef.current || !subtitleRef.current || !heroRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Animate title with split text effect
      if (titleRef.current?.children) {
        gsap.from(titleRef.current.children, {
          opacity: 0,
          y: 100,
          rotateX: -90,
          stagger: 0.1,
          duration: 1,
          ease: "back.out(1.7)",
        });
      }

      // Animate subtitle
      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, {
          opacity: 0,
          y: 50,
          duration: 1,
          delay: 0.8,
          ease: "power3.out",
        });
      }

      // Floating animation for hero section
      if (heroRef.current) {
        gsap.to(heroRef.current, {
          y: -20,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900"
      aria-label="Hero section"
    >
      {/* 3D Animated Background */}
      <Scene3D />

      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900/80"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-medium border border-white/20">
            3+ Years Experience
          </span>
        </motion.div>

        <h1
          ref={titleRef}
          className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight"
        >
          <span className="inline-block">Gourav</span>{" "}
          <span className="inline-block bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Mahobe
          </span>
        </h1>

        <div
          ref={subtitleRef}
          className="text-xl sm:text-2xl lg:text-3xl text-blue-100 mb-8 font-light"
        >
          <p className="mb-2">Full-Stack MERN Developer</p>
          <p className="text-lg text-blue-200">
            Building exceptional digital experiences
          </p>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center gap-4 mb-12"
          aria-label="Social media links"
        >
          {SOCIAL_LINKS.map((social) => {
            const IconComponent = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${social.label} profile`}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white hover:bg-white/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                <IconComponent size={24} aria-hidden="true" />
              </motion.a>
            );
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewResume}
            className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label="View or download resume as PDF"
          >
            View Resume
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
