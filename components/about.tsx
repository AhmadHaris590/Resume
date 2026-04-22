'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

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
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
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
              <span className="gradient-text">About Me</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </motion.div>

          {/* Content grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left column - Text */}
            <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I&apos;m a second-year Software Engineering student at the University of Karachi, passionate about
                building modern, interactive web applications. With strong fundamentals in JavaScript and frontend
                development, I create practical solutions that combine clean code with beautiful design.
              </motion.p>

              <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-6 leading-relaxed">
                My journey in web development started with HTML and CSS basics, evolving into proficiency with modern
                frameworks like React. I specialize in creating responsive, user-friendly interfaces while continuously
                expanding my knowledge in Data Structures, Algorithms, and backend technologies.
              </motion.p>

              <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Beyond coding, I&apos;m a continuous learner who enjoys problem-solving, contributing to open-source
                projects, and staying updated with the latest web technologies and best practices.
              </motion.p>

              {/* Stats */}
              <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Projects', value: '10+' },
                  { label: 'Skills', value: '15+' },
                  { label: 'Years', value: '2+' },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 rounded-lg bg-card/50 border border-border/30">
                    <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right column - Info boxes */}
            <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              {[
                {
                  title: 'Education',
                  items: ['B.S. Software Engineering', 'University of Karachi', 'CGPA: 3.3/4.0'],
                },
                {
                  title: 'Career Goal',
                  items: ['Develop scalable applications', 'Improve user experiences', 'Contribute to innovative projects'],
                },
                {
                  title: 'Interests',
                  items: ['Web Development', 'UI/UX Design', 'Open Source'],
                },
              ].map((box, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="p-6 rounded-lg bg-card/50 border border-border/30 backdrop-blur hover:border-primary/50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-primary mb-4">{box.title}</h3>
                  <ul className="space-y-2">
                    {box.items.map((item, i) => (
                      <li key={i} className="text-muted-foreground text-sm flex items-start">
                        <span className="text-secondary mr-3">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
