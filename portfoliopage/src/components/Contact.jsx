import { motion } from "framer-motion";

const Contact = () => (
    <motion.section
        id="contact"
        className="section contact"
        whileInView={{ scale: 1 }}
        initial={{ scale: 0.9 }}
    >
        <h2>Let’s Connect</h2>
        <p>Email: shreekar844@gmail.com</p>
        <p>Phone: +91 8618033459</p>
    </motion.section>
);

export default Contact;
