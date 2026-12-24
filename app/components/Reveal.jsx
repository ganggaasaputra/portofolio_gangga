"use client";
import { motion } from "motion/react";

// Memunculkan isi dengan halus satu kali, saat pertama terlihat di layar
const Reveal = ({ delay = 0, y = 20, className, children }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className={className}
  >
    {children}
  </motion.div>
);

export default Reveal;
