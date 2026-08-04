"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { NavaBoot } from "@/components/boot/NavaBoot";

interface DashboardLoaderProps {
  children: React.ReactNode;
}

export function DashboardLoader({
  children,
}: DashboardLoaderProps) {

  const [booting, setBooting] = useState(true);


  useEffect(() => {

    const timer = setTimeout(() => {
      setBooting(false);
    }, 2800);


    return () => clearTimeout(timer);

  }, []);


  return (
    <AnimatePresence mode="wait">

      {booting ? (

  <NavaBoot key="boot" />

) : (

  <motion.div
    key="dashboard"
    initial={{
      opacity: 0,
      y: 30,
      scale: 0.98,
    }}
    animate={{
      opacity: 1,
      y: 0,
      scale: 1,
    }}
    transition={{
      duration: 0.8,
      ease: "easeOut",
    }}
  >
    {children}
  </motion.div>

)}

    </AnimatePresence>
  );
}