import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight, Home, ArrowLeft, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { markVisited } from "@/lib/tutorialProgress";
import { syncMyAccess } from "@/lib/syncAccess";
import { getRoleById, canAccessRole } from "@/lib/roles";
import SpotlightBrand from "@/components/SpotlightBrand";
import AssistantFloatingButton from "@/components/academy/AssistantFloatingButton";

// Layout για τα μαθήματα του Backoffice (πίσω ρυθμίσεις — Επεξεργασία Καταστήματος).
// Περιορισμένο: το βλέπουν μόνο όσοι έχουν ρητά το mode «backoffice» και οι admin.
export default function BackofficeTutorialLayout({ children, title, subtitle }) {
  const location = useLocation();
  const role = getRoleById("backoffice");
  const lessons = role?.lessons || [];
  const parts = role?.parts || [];
  const index = lessons.findIndex((l) => l.href === location.pathname);
  const lesson = lessons[index];
  const part = lesson ? parts.find((p) => p.id === lesson.part) : null;
  const prev = index > 0 ? lessons[index - 1] : null;
  const next = index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;
  const [access, setAccess] = useState(null); // null=έλεγχος, true/false

  useEffect(() => {
    let alive = true;
    const check = async () => {
      const u = await base44.auth.me().catch(() => null);
      if (!u) { if (alive) setAccess(false); return; }
      await syncMyAccess().catch(() => {});
      if (u.role === "admin") { if (alive) setAccess(true); return; }
      const list = await base44.entities.AllowedUserGuide.filter({ email: u.email.toLowerCase() }).catch(() => []);
      if (alive) setAccess(list.length > 0 && canAccessRole(role, list[0].modes || ""));
    };
    check();
    return () => { alive = false; };
  }, [role]);

  useEffect(() => {
    if (access === true && location.pathname) markVisited(location.pathname);
    window.scrollTo(0, 0);
  }, [location.pathname, access]);

  if (access === null) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-teal-200 border-t-teal-700 rounded-full animate-spin" />
      </div>
    );
  }

  if (access === false) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-8 max-w-md text-center shadow-sm">
          <Lock size={28} className="mx-auto text-teal-700 mb-3" />
          <h2 className="text-lg font-bold text-gray-800 mb-2" style={{ fontFamily: "Inter, sans-serif" }}>Δεν έχεις πρόσβαση στο Backoffice</h2>
          <p className="text-sm text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>Ο οδηγός αυτός είναι για το προσωπικό της Spotlight και τους συνεργάτες-τεχνικούς.</p>
          <Link to="/spotlight-pos-guide" className="inline-flex items-center gap-2 mt-5 text-sm text-teal-700 hover:underline" style={{ fontFamily: "Inter, sans-serif" }}>
            <ArrowLeft size={14} /> Πίσω στην Εκπαίδευση
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-10 border-b border-white/10" style={{ background: "#1E1B3A" }}>
        <div className="max-w-3xl mx-auto px-4 py-2.5 flex items-center gap-3">
          <img
            src="https://media.base44.com/images/public/6a06d65e120e7e74497bab7a/9c6e658a8378a888b459a5b661b5d830_spotlight-icon-358.webp"
            alt="SpotlightPOS"
            className="w-7 h-7 rounded-lg flex-shrink-0"
          />
          <Link to="/spotlight-pos-guide" className="flex items-center gap-1 text-white/50 hover:text-white transition-colors text-xs" style={{ fontFamily: "Inter, sans-serif" }}>
            <Home size={12} />
            <span className="hidden sm:inline">Εκπαίδευση</span>
          </Link>
          <span className="text-white/25 text-xs">/</span>
          <Link to="/academy/backoffice" className="text-white/50 hover:text-white transition-colors text-xs truncate hidden sm:inline" style={{ fontFamily: "Inter, sans-serif" }}>Backoffice</Link>
          <span className="text-white/25 text-xs hidden sm:inline">/</span>
          <span className="text-white/80 text-xs truncate" style={{ fontFamily: "Inter, sans-serif" }}>{title}</span>
        </div>
      </div>

      <div className="text-white" style={{ background: "linear-gradient(135deg, #0F766E 0%, #1E1B3A 100%)" }}>
        <div className="max-w-3xl mx-auto px-6 py-9">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="mb-4"><SpotlightBrand size={24} /></div>
            {lesson && (
              <div className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold" style={{ background: "rgba(255,255,255,0.14)", fontFamily: "Inter, sans-serif" }}>
                <span>{lesson.num}</span>
                {part && <span className="text-white/60 font-normal">· {part.title}</span>}
              </div>
            )}
            <h1 className="font-bold text-2xl md:text-3xl" style={{ fontFamily: "Inter, sans-serif" }}>{title}</h1>
            {subtitle && <p className="text-white/60 mt-1.5 text-base" style={{ fontFamily: "Inter, sans-serif" }}>{subtitle}</p>}
          </motion.div>
        </div>
      </div>

      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-3xl mx-auto px-6 py-10 flex flex-col gap-5"
      >
        {children}
      </motion.div>

      <div className="max-w-3xl mx-auto px-6 pt-2 pb-0">
        <Link to="/academy/backoffice" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-teal-700 transition-colors" style={{ fontFamily: "Inter, sans-serif" }}>
          <ArrowLeft size={14} /> Όλα τα μαθήματα του Backoffice
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-6 pt-6 pb-12 relative z-10">
        <div className="flex justify-between gap-4">
          {prev ? (
            <Link to={prev.href} className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 hover:border-teal-300 hover:shadow-sm transition-all text-sm group" style={{ fontFamily: "Inter, sans-serif" }}>
              <ChevronLeft size={15} className="text-gray-400 group-hover:text-teal-700 transition-colors" />
              <span className="text-gray-500 group-hover:text-gray-800 transition-colors">{prev.num} {prev.title}</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link to={next.href} className="flex items-center gap-2 rounded-xl px-5 py-3 hover:opacity-90 hover:shadow-md transition-all text-sm ml-auto text-white font-semibold" style={{ fontFamily: "Inter, sans-serif", background: "linear-gradient(135deg, #0F766E, #1E1B3A)" }}>
              <span>{next.num} {next.title}</span>
              <ChevronRight size={15} />
            </Link>
          ) : (
            <Link to="/academy/backoffice" className="flex items-center gap-2 rounded-xl px-5 py-3 hover:opacity-90 transition-all text-sm ml-auto text-white font-semibold" style={{ fontFamily: "Inter, sans-serif", background: "linear-gradient(135deg, #0F766E, #1E1B3A)" }}>
              <Home size={15} /> Backoffice
            </Link>
          )}
        </div>
      </div>

      <AssistantFloatingButton />
    </div>
  );
}
