"use client";
import { MotionConfig } from "motion/react";

// Mengikuti pengaturan "kurangi gerakan" di perangkat pengunjung
const MotionProvider = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionProvider;
