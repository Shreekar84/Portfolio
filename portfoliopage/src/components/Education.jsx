import { motion } from "framer-motion";

const Education = () => (
    <motion.section
        id="education"
        className="section"
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
    >
        <h2>Education</h2>
        <p><strong>B.Tech (ISE)</strong> – CGPA 8.63</p>
        <p>PU: 94.8% | SSLC: 92.8%</p>
    </motion.section>
);

export default Education;
