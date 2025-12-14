import { motion } from "framer-motion";

const About = () => (
    <motion.section
        id="about"
        className="section"
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.8 }}
    >
        <h2>About Me</h2>
        <p>
            I’m an Information Science student passionate about building
            scalable web applications and solving real-world problems using React
            and modern frontend tools.
        </p>
    </motion.section>
);

export default About;
