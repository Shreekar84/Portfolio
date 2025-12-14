import { motion } from "framer-motion";

const skills = ["Java", "SQL", "React", "HTML", "CSS", "Git", "DSA"];

const Skills = () => (
    <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="skills-grid">
            {skills.map(skill => (
                <motion.div
                    key={skill}
                    className="skill-card"
                    whileHover={{ scale: 1.1 }}
                >
                    {skill}
                </motion.div>
            ))}
        </div>
    </section>
);

export default Skills;
