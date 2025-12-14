import { motion } from "framer-motion";
import profile from "../assets/cllgpic.jpg";

const Hero = () => (
    <motion.section
        className="hero"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
    >
        <motion.img
            src={profile}
            alt="Shreekar K"
            className="profile-img"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
        />

        <h1>Shreekar K</h1>
        <p>Frontend Developer • React • Problem Solver</p>

        <a href="#projects" className="btn">View Projects</a>
    </motion.section>
);

export default Hero;
