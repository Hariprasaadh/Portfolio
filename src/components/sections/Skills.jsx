import { memo } from "react";
import { motion } from "framer-motion";
import { useInViewOnce } from "../../hooks/useInViewOnce";
import { skillCards } from "../../data/skillCards";

// Memoized animation variants
const CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      staggerChildren: 0.1,
    },
  },
};

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const TITLE_VARIANTS = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

// Memoized Skill Card component
const SkillCard = memo(({ skill, index, isVisible }) => {
  return (
    <motion.div
      className="skill-card-v2"
      variants={ITEM_VARIANTS}
      whileHover={{
        y: -15,
        scale: 1.02,
        transition: { duration: 0.3 },
      }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="skill-card-inner">
        <div className="skill-header">
          <div className="skill-icon-v2">
            <span className="emoji-icon" role="img" aria-label={skill.title}>
              {skill.icon}
            </span>
          </div>
          <div className="skill-info">
            <h3 className="skill-name">{skill.title}</h3>
            <p className="skill-tech">{skill.description}</p>
          </div>
        </div>

        <div className="skill-progress-v2">
          <div className="progress-label">
            <span>Proficiency</span>
            <span className="progress-percent">{skill.level}%</span>
          </div>
          <div className="progress-track">
            <motion.div
              className={`progress-fill-v2 bg-gradient-to-r ${skill.color}`}
              initial={{ width: 0 }}
              animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
              transition={{
                duration: 1.5,
                delay: index * 0.15,
                ease: "easeOut",
              }}
            />
          </div>
        </div>

        <div className="skill-glow-v2"></div>
      </div>
    </motion.div>
  );
});

SkillCard.displayName = "SkillCard";

export const Skills = memo(() => {
  const isVisible = useInViewOnce("skills", 0.2);

  return (
    <section className="modern-skills-v2" id="skills">
      <div className="container">
        <motion.div
          className="skills-header"
          variants={TITLE_VARIANTS}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          <h2 className="skills-title">
            <span className="title-accent">Skills</span> & Expertise
          </h2>
          <p className="skills-subtitle">
            Crafting the future with cutting-edge technologies and innovative solutions
          </p>
        </motion.div>

        <motion.div
          className="skills-container"
          variants={CONTAINER_VARIANTS}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          <div className="skills-grid-v2">
            {skillCards.map((skill, index) => (
              <SkillCard key={skill.title} skill={skill} index={index} isVisible={isVisible} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
});

Skills.displayName = "Skills";
