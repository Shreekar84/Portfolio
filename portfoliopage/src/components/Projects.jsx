import { motion } from "framer-motion";

const Projects = () => (
    <section id="projects" className="section">
        <h2>Projects</h2>

        <motion.div
            className="project-card"
            whileHover={{ scale: 1.05 }}
        >
            <h3>Online Coding Platform</h3>
            <p>Competitive programming platform with real-time submissions.</p>
            <a href="https://github.com/ProjectGroupIS/CodingPlatform" target="_blank" rel="noreferrer">
                GitHub →
            </a>
        </motion.div>
    </section>
);

export default Projects;
