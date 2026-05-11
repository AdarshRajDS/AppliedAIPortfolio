"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import CursorFollower from "@/app/components/CursorFollower";
import LoadingScreen from "@/app/components/LoadingScreen";
import Navbar from "@/app/components/Navbar";
import ScrollProgress from "@/app/components/ScrollProgress";
import TransitionOverlay from "@/app/components/TransitionOverlay";

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showLoader, setShowLoader] = useState(true);
  const [playWipe, setPlayWipe] = useState(false);
  const [introReady, setIntroReady] = useState(false);

  return (
    <>
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          setPlayWipe(true);
        }}
      >
        {showLoader && (
          <LoadingScreen
            key="loader"
            onLoaded={() => setShowLoader(false)}
          />
        )}
      </AnimatePresence>

      {playWipe && (
        <TransitionOverlay
          active
          onComplete={() => {
            setPlayWipe(false);
            setIntroReady(true);
          }}
        />
      )}

      <ScrollProgress />
      <CursorFollower />
      <div className="grain-vignette" aria-hidden />

      <motion.div
        className="min-h-full"
        initial={false}
        animate={{ opacity: introReady ? 1 : 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >
        <Navbar />
        {children}
      </motion.div>
    </>
  );
}
