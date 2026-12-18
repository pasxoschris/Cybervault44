import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight, Home, Download, LogIn, Clock, Settings, Package, FileText, Tag, CreditCard, Coins, Split, Globe, QrCode, Edit3, Receipt, Layers, Monitor, ArrowLeft, ArrowLeftRight, GitMerge, Cloud, XCircle, Ban, CopyPlus, ReceiptText, Printer, FileBarChart, HandCoins } from "lucide-react";
import { motion } from "framer-motion";
import { markVisited } from "@/lib/tutorialProgress";
import { getRoleByPath } from "@/lib/roles";
import SpotlightBrand from "@/components/SpotlightBrand";
import AssistantFloatingButton from "@/components/academy/AssistantFloatingButton";

export const sections = [
  { title: "Εγκατάσταση", path: "/tutorial/installation", icon: Download },
  { title: "Σύνδεση από νέα συσκευή", path: "/tutorial/login-device", icon: LogIn },
  { title: "Σύνδεση", path: "/tutorial/login", icon: LogIn },
  { title: "Δείκτης Σύνδεσης", path: "/tutorial/sync-status", icon: Cloud },
  { title: "Έναρξη Βάρδιας", path: "/tutorial/start-shift", icon: Clock },
  { title: "Ρυθμίσεις", path: "/tutorial/settings", icon: Settings },
  { title: "Νέα Παραγγελία", path: "/tutorial/create-order", icon: Package },
  { title: "Στοιχεία Παραγγελίας", path: "/tutorial/order-details", icon: FileText },
  { title: "Προσθήκη Ομοίων", path: "/tutorial/add-similar", icon: CopyPlus },
  { title: "Γενική Έκπτωση", path: "/tutorial/discount", icon: Tag },
  { title: "Ιδιοκατανάλωση", path: "/tutorial/discount-own", icon: Tag },
  { title: "Άλλες Εκπτώσεις", path: "/tutorial/discount-other", icon: Tag },
  { title: "Πληρωμή", path: "/tutorial/payment", icon: CreditCard },
  { title: "Πληρωμή με Μετρητά", path: "/tutorial/payment-cash", icon: Coins },
  { title: "Πληρωμή με Κάρτα", path: "/tutorial/payment-card", icon: CreditCard },
  { title: "Ηλεκτρονική Πληρωμή", path: "/tutorial/payment-online", icon: Globe },
  { title: "Επί Πιστώσει", path: "/tutorial/payment-credit", icon: HandCoins },
  { title: "Πληρωμή με IRIS", path: "/tutorial/payment-iris", icon: QrCode },
  { title: "Split Payments", path: "/tutorial/split-payment", icon: Split },
  { title: "Επεξεργασία", path: "/tutorial/edit-order", icon: Edit3 },
  { title: "Έκδοση Παραστατικού", path: "/tutorial/issue-receipt", icon: Printer },
  { title: "Τιμολόγιο", path: "/tutorial/invoice", icon: Receipt },
  { title: "Ακύρωση Προϊόντος", path: "/tutorial/cancel-product", icon: XCircle },
  { title: "Ακύρωση Παραγγελίας", path: "/tutorial/cancel-order", icon: Ban },
  { title: "Ακύρωση Απόδειξης", path: "/tutorial/cancel-receipt", icon: ReceiptText },
  { title: "Μεταφορά από σερβιτόρο σε σερβιτόρο", path: "/tutorial/transfer-order", icon: ArrowLeftRight },
  { title: "Συγχώνευση Παραγγελιών", path: "/tutorial/merge-orders", icon: GitMerge },
  { title: "Παραγγελίες Βάρδιας", path: "/tutorial/shift", icon: Layers },
  { title: "Αναφορά Χ", path: "/tutorial/x-report", icon: FileBarChart },
  { title: "Ανάλυση Βάρδιας", path: "/tutorial/shift-analysis", icon: Monitor },
  { title: "Κλείσιμο Βάρδιας", path: "/tutorial/shift-close", icon: Layers },
];

export default function TutorialLayout({ children, title, subtitle, standalone = false }) {
  const location = useLocation();
  // standalone: πληροφοριακή σελίδα εκτός σειράς μαθημάτων (χωρίς αρίθμηση & πλοήγηση)
  const currentIndex = standalone ? -1 : sections.findIndex(s => s.path === location.pathname);
  const prev = currentIndex > 0 ? sections[currentIndex - 1] : null;
  const next = currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null;
  const SectionIcon = sections[currentIndex]?.icon;
  const role = getRoleByPath(location.pathname);

  useEffect(() => {
    if (location.pathname) markVisited(location.pathname);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Nav */}
      <div className="sticky top-0 z-10 border-b border-white/10" style={{ background: "#1E1B3A" }}>
        <div className="max-w-3xl mx-auto px-4 py-2.5 flex items-center gap-3">
          <img
            src="https://media.base44.com/images/public/6a06d65e120e7e74497bab7a/9c6e658a8378a888b459a5b661b5d830_spotlight-icon-358.webp"
            alt="SpotlightPOS"
            className="w-7 h-7 rounded-lg flex-shrink-0"
          />
          <Link to="/spotlight-pos-guide" className="flex items-center gap-1 text-white/50 hover:text-white transition-colors text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>
            <Home size={12} />
            <span className="hidden sm:inline">Εκπαίδευση</span>
          </Link>
          {role && (
            <>
              <span className="text-white/25 text-xs">/</span>
              <Link to={`/academy/${role.id}`} className="text-white/50 hover:text-white transition-colors text-xs truncate hidden sm:inline" style={{ fontFamily: 'Inter, sans-serif' }}>{role.title}</Link>
            </>
          )}
          <span className="text-white/25 text-xs">/</span>
          <span className="text-white/80 text-xs truncate" style={{ fontFamily: 'Inter, sans-serif' }}>{title}</span>
        </div>
        {/* Progress dots */}
        {!standalone && (
          <div className="flex justify-center gap-1.5 pb-2.5">
            {sections.map((s, i) => (
              <Link key={s.path} to={s.path} title={s.title}>
                <div className={`h-1 rounded-full transition-all duration-200 ${
                  i === currentIndex ? 'w-6 bg-[#8B5CF6]' :
                  i < currentIndex ? 'w-1.5 bg-white/40' :
                  'w-1.5 bg-white/15 hover:bg-white/30'
                }`} />
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Page Header */}
      <div className="text-white" style={{ background: "linear-gradient(135deg, #6a2b9e 0%, #b32483 100%)" }}>
        <div className="max-w-3xl mx-auto px-6 py-9">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="mb-4">
              <SpotlightBrand size={24} />
            </div>
            {SectionIcon && (
              <div className="w-12 h-12 rounded-2xl mb-4 flex items-center justify-center" style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.15)" }}>
                <SectionIcon size={24} className="text-white" />
              </div>
            )}
            <h1 className="font-bold text-2xl md:text-3xl" style={{ fontFamily: 'Inter, sans-serif' }}>{title}</h1>
            {subtitle && <p className="text-white/60 mt-1.5 text-base" style={{ fontFamily: 'Inter, sans-serif' }}>{subtitle}</p>}
            {!standalone && (
              <div className="mt-3 text-white/35 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>
                {currentIndex + 1} / {sections.length}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-3xl mx-auto px-6 py-10 flex flex-col gap-5"
      >
        {children}
      </motion.div>

      {/* Back to Roles */}
      {role && (
        <div className="max-w-3xl mx-auto px-6 pt-2 pb-0">
          <Link
            to={`/academy/${role.id}`}
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-purple-600 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <ArrowLeft size={14} /> Επιστροφή στους Ρόλους
          </Link>
        </div>
      )}

      {/* Πληροφοριακή σελίδα: επιστροφή στον οδηγό */}
      {standalone && (
        <div className="max-w-3xl mx-auto px-6 pt-2 pb-0">
          <Link
            to="/spotlight-pos-guide"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-purple-600 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <ArrowLeft size={14} /> Επιστροφή στον οδηγό
          </Link>
        </div>
      )}

      {/* Prev / Next Navigation */}
      {!standalone && (
      <div className="max-w-3xl mx-auto px-6 pb-12 relative z-10">
        <div className="flex justify-between gap-4">
          {prev ? (
            <Link to={prev.path} className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 hover:border-purple-300 hover:shadow-sm transition-all text-sm group" style={{ fontFamily: 'Inter, sans-serif' }}>
              <ChevronLeft size={15} className="text-gray-400 group-hover:text-purple-600 transition-colors" />
              <span className="text-gray-500 group-hover:text-gray-800 transition-colors">{prev.title}</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link
              to={next.path}
              className="flex items-center gap-2 rounded-xl px-5 py-3 hover:opacity-90 hover:shadow-md transition-all text-sm ml-auto text-white font-semibold"
              style={{ fontFamily: 'Inter, sans-serif', background: "linear-gradient(135deg, #5B21B6, #2D2B55)" }}
            >
              <span>{next.title}</span>
              <ChevronRight size={15} />
            </Link>
          ) : (
            <Link
              to="/spotlight-pos-guide"
              className="flex items-center gap-2 rounded-xl px-5 py-3 hover:opacity-90 transition-all text-sm ml-auto text-white font-semibold"
              style={{ fontFamily: 'Inter, sans-serif', background: "linear-gradient(135deg, #5B21B6, #2D2B55)" }}
            >
              <Home size={15} /> Αρχική
            </Link>
          )}
        </div>
      </div>
      )}

      <AssistantFloatingButton />
    </div>
  );
}