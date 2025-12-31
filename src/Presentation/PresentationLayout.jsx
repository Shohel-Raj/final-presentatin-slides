import React, { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";

const TOTAL_SLIDES = 16; // 0 → 15

const PresentationLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Normalize path → slide index
  const path = location.pathname === "/" ? "0" : location.pathname.replace("/", "");
  const currentIndex = Number.isNaN(Number(path)) ? 0 : Number(path);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      // prevent page scroll on space
      if (e.key === " ") e.preventDefault();

      if (["ArrowRight", " ", "PageDown"].includes(e.key)) {
        if (currentIndex < TOTAL_SLIDES - 1) {
          navigate(`/${currentIndex + 1}`);
        }
      }

      if (["ArrowLeft", "PageUp"].includes(e.key)) {
        if (currentIndex > 0) {
          navigate(currentIndex === 1 ? "/" : `/${currentIndex - 1}`);
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex, navigate]);

  return (
    <>
      {/* Slide animation wrapper */}
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, x: 120 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -120 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          style={{ height: "100vh" }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div
        style={{
          position: "fixed",
          bottom: 20,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 14,
          color: "#e5e7eb",
        }}
      >
        {currentIndex > 0 && (
          <button
            onClick={() =>
              navigate(currentIndex === 1 ? "/" : `/${currentIndex - 1}`)
            }
          >
            ← Previous
          </button>
        )}

        {currentIndex < TOTAL_SLIDES - 1 && (
          <button onClick={() => navigate(`/${currentIndex + 1}`)}>
            Next →
          </button>
        )}

        <span>
          Slide {currentIndex + 1} / {TOTAL_SLIDES}
        </span>
      </div>
    </>
  );
};

export default PresentationLayout;
