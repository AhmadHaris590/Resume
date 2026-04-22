'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ExternalLink } from 'lucide-react';

const Projects = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const projects = [
    {
      title: 'Todo Application',
      description:
        'A feature-rich todo app with state management, dark mode, and persistent storage. Built with React Context API for centralized state management.',
      technologies: ['React', 'Context API', 'Tailwind CSS', 'LocalStorage'],
      image: '📝',
      github: 'https://github.com/AhmadHaris590/TodoContext',
      demo: 'https://todo-context-jet.vercel.app',
      features: ['Theme switching', 'Responsive design', 'Task management', 'Local persistence'],
    },
    {
      title: 'E-Commerce Website',
      description:
        'Multi-page e-commerce application with product listing, detail views, and shopping cart functionality. Integrated with public product APIs.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
      image: '🛒',
      github: 'https://github.com/AhmadHaris590/E-Commerce-Web',
      demo: '',
      features: ['Product catalog', 'Shopping cart', 'API integration', 'Dynamic UI'],
    },
    {
      title: 'Sorting Algorithm Visualizer',
      description:
        'Interactive visualization of sorting algorithms with animations. Learn how Bubble Sort, Selection Sort, and Heap Sort work visually.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Animations'],
      image: '📊',
      github: 'https://github.com/AhmadHaris590/sort-visualizer',
      demo: '',
      features: ['Algorithm visualization', 'Speed controls', 'Interactive learning', 'Visual feedback'],
    },
    {
      title: 'CGPA Calculator',
      description:
        'Semester result management tool with automatic grade calculation and downloadable transcript generation. User-friendly interface for academic tracking.',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      image: '📈',
      github: 'https://github.com/AhmadHaris590/GPA-Calculator-Transcript-Generator',
      demo: '',
      features: ['Grade calculation', 'CGPA tracking', 'Transcript export', 'Clean design'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Featured Projects</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </motion.div>

          {/* Projects grid */}
          <motion.div variants={containerVariants} className="grid md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-lg bg-card border border-border/30 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                {/* Background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative p-6 h-full flex flex-col">
                  {/* Icon */}
                  <div className="text-5xl mb-4">{project.image}</div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4 flex-grow leading-relaxed">{project.description}</p>

                  {/* Features */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-primary mb-2">Key Features:</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="text-xs text-muted-foreground flex items-center">
                          <span className="text-secondary mr-1.5">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/50 text-primary hover:bg-primary/10 transition-colors text-sm font-medium"
                    >
                      <Github size={16} />
                      Code
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-background hover:shadow-lg hover:shadow-primary/50 transition-all text-sm font-medium"
                      >
                        <ExternalLink size={16} />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
