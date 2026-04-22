'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Timeline = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const timelineEvents = [
    {
      year: '2024 - Present',
      title: 'B.S. Software Engineering',
      subtitle: 'University of Karachi',
      description: 'Pursuing degree in Software Engineering with focus on web development and algorithms. CGPA: 3.3/4.0',
      type: 'education',
    },
    {
      year: '2023',
      title: 'Intermediate (Pre-Engineering)',
      subtitle: 'Govt. Delhi College, Karachi',
      description: 'Completed high school with focus on science subjects, building foundation for computer science.',
      type: 'education',
    },
    {
      year: '2022 - Present',
      title: 'Self-Learning Journey',
      subtitle: 'Frontend Development',
      description:
        'Started learning web development with HTML, CSS, JavaScript. Progressed to React and modern frameworks.',
      type: 'experience',
    },
    {
      year: '2024',
      title: 'Web Development Specialization',
      subtitle: 'Coursework & Projects',
      description:
        'Completed courses in Data Structures, Web Application Development, and Software Engineering. Built 10+ projects.',
      type: 'experience',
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="timeline" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Education & Experience</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </motion.div>

          {/* Timeline */}
          <motion.div variants={containerVariants} className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary transform md:-translate-x-1/2" />

            {/* Timeline items */}
            <div className="space-y-8 md:space-y-12">
              {timelineEvents.map((event, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className={`relative flex flex-col md:flex-row md:gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 top-6 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary transform -translate-x-1.5 md:-translate-x-1/2 md:-translate-y-1/2 ring-4 ring-background" />

                  {/* Content */}
                  <div className="ml-8 md:ml-0 md:w-1/2">
                    <div className="p-6 rounded-lg bg-card border border-border/30 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/20">
                      {/* Year */}
                      <div className="text-sm font-semibold text-primary mb-2">{event.year}</div>

                      {/* Type badge */}
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full ${
                            event.type === 'education'
                              ? 'bg-primary/10 text-primary'
                              : 'bg-secondary/10 text-secondary'
                          }`}
                        >
                          {event.type === 'education' ? '🎓 Education' : '💼 Experience'}
                        </span>
                      </div>

                      {/* Title and subtitle */}
                      <h3 className="text-lg font-bold text-foreground mb-1">{event.title}</h3>
                      <p className="text-sm text-muted-foreground font-medium mb-3">{event.subtitle}</p>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to action */}
          <motion.div variants={itemVariants} className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">Want to know more about my journey?</p>
            <a
              href="user_read_only_context/text_attachments/Ahmad_Haris_Resume.pdf-Z6fbw.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105"
            >
              Download Full Resume
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
