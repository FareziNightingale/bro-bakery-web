"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function Floating({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
        rotate: [-2, 2, -2],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}