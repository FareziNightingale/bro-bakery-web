"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#fff7ea]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,180,92,0.35),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(122,47,8,0.18),transparent_35%)]" />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 text-center"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-[2rem] bg-white shadow-2xl ring-1 ring-[#7a2f08]/10"
            >
              <Image
                src="/images/logo-bro.png"
                alt="BRO Bakery Logo"
                fill
                sizes="176px"
                className="object-contain p-5"
                priority
              />
            </motion.div>

            <p className="mt-7 text-sm font-black uppercase tracking-[0.4em] text-[#7a2f08]">
              BRO Bakery
            </p>

            <p className="mt-3 text-sm font-semibold text-[#6b4a35]">
              Fresh • Premium • Homemade
            </p>

            <div className="mx-auto mt-7 h-2 w-60 overflow-hidden rounded-full bg-[#ead8c2]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#7a2f08] via-[#c8752d] to-[#e8b45c]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}