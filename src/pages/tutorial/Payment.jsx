import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import TutorialLayout from "../../components/tutorial/TutorialLayout";
import { StepCard, SectionTitle, InfoBox } from "../../components/tutorial/StepCard";

const methods = [
  { path: "/tutorial/payment-cash", icon: "💵", label: "Πληρωμή με Μετρητά", desc: "Πληρωμή με μετρητά και υπολογισμός ρέστων." },
  { path: "/tutorial/payment-card", icon: "💳", label: "Πληρωμή με Κάρτα", desc: "Χρέωση στο τερματικό πληρωμών (POS) και αντιμετώπιση προβλημάτων." },
  { path: "/tutorial/payment-online", icon: "🌐", label: "Ηλεκτρονική Πληρωμή", desc: "Ενεργοποίηση και ολοκλήρωση ηλεκτρονικής πληρωμής." },
  { path: "/tutorial/payment-credit", icon: "🧾", label: "Πληρωμή Επί Πιστώσει", desc: "Η παραγγελία καταχωρείται ως οφειλή του πελάτη." },
  { path: "/tutorial/split-payment", icon: "✂️", label: "Split Payments", desc: "Διαίρεση της παραγγελίας σε πολλαπλές πληρωμές." },
  { path: "/tutorial/payment-iris", icon: "🔵", label: "Πληρωμή με IRIS", desc: "Ο πελάτης σκανάρει QR στο τερματικό πληρωμών (POS) της τράπεζας." },
];

// Αναπαράσταση του μενού πληρωμής της εφαρμογής (σειρά όπως στην οθόνη)
const paymentMenu = [
  { label: "Πληρωμή με Μετρητά", path: "/tutorial/payment-cash" },
  { label: "Πληρωμή με Κάρτα (όνομα τερματικού)", path: "/tutorial/payment-card" },
  { label: "Ηλεκτρονική Πληρωμή", path: "/tutorial/payment-online" },
  { label: "Επί Πιστώσει", path: "/tutorial/payment-credit" },
  { label: "Split Payments", path: "/tutorial/split-payment" },
  { label: "Πληρωμή με IRIS (όνομα τερματικού)", path: "/tutorial/payment-iris" },
];

function PaymentMenuMock() {
  const row = "block w-full px-4 py-3.5 text-center text-[15px] text-[#2f6fde]";
  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl bg-[#262645] p-2.5" aria-label="Μενού επιλογής τρόπου πληρωμής">
      <div className="overflow-hidden rounded-xl bg-[#eef0f4] divide-y divide-gray-300/80">
        {paymentMenu.map((m) =>
          m.path ? (
            <Link key={m.label} to={m.path} className={`${row} hover:bg-white/70`}>{m.label}</Link>
          ) : (
            <span key={m.label} className={row}>{m.label}</span>
          )
        )}
      </div>
      <div className="mt-2 rounded-xl bg-white py-3.5 text-center text-[15px] font-semibold text-[#2f6fde]">Ακύρωση</div>
    </div>
  );
}

export default function Payment() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <TutorialLayout title="Πληρωμή" subtitle="Διαδικασία πληρωμής παραγγελίας">

      <StepCard number="1" title="Πάτα το εικονίδιο Κέρματα">
        <p>Από τα στοιχεία παραγγελίας, πάτα το εικονίδιο <strong>Κέρματα</strong> στο κάτω μενού για να ανοίξει το μενού πληρωμής.</p>
      </StepCard>

      <PaymentMenuMock />

      <SectionTitle>Τρόποι πληρωμής</SectionTitle>
      <p><strong>Κάθε τρόπος πληρωμής είναι ξεχωριστό μάθημα — διάλεξε αυτόν που θέλεις να δεις.</strong></p>
      <div className="grid gap-3 sm:grid-cols-2">
        {methods.map((m) => (
          <Link
            key={m.path}
            to={m.path}
            className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-primary hover:bg-primary/5"
          >
            <span className="text-xl leading-none">{m.icon}</span>
            <span className="flex flex-col">
              <span className="font-semibold text-gray-900">{m.label}</span>
              <span className="text-sm text-gray-500">{m.desc}</span>
            </span>
          </Link>
        ))}
      </div>

      <InfoBox icon="⚠️" title="Λογαριασμοί 500 € και άνω" variant="warning">
        <p><strong>Κανόνας</strong></p>
        <ul className="list-disc pl-5 mt-1 space-y-1">
          <li>Λογαριασμός <strong>500 € ή περισσότερο</strong> (μαζί με ΦΠΑ) πληρώνεται <strong>μόνο</strong> με <strong>Κάρτα, IRIS ή Ηλεκτρονική Πληρωμή</strong>.</li>
          <li><strong>Ούτε μέρος του σε μετρητά.</strong> Ο συνδυασμός κάρτα + μετρητά σε λογαριασμό 500 € και πάνω απαγορεύεται.</li>
          <li>Αν ο πελάτης επιμένει σε μετρητά, δεν αποφασίζεις μόνος σου: <strong>καλείς τον υπεύθυνο</strong>.</li>
          <li>Η εφαρμογή δέχεται πληρωμή με μετρητά <strong>μέχρι 499,99 €</strong>. Από 500 € και πάνω εμφανίζει «Δεν επιτρέπεται συναλλαγή αξίας 500€ και άνω με Μετρητά». Επίλεξε Κάρτα, IRIS ή Ηλεκτρονική Πληρωμή.</li>
        </ul>
        <p className="mt-3"><strong>Split Payments</strong></p>
        <ul className="list-disc pl-5 mt-1 space-y-1">
          <li>Στο <Link to="/tutorial/split-payment" className="underline font-semibold">Split Payments</Link> κάθε πληρωμή βγάζει δική της απόδειξη.</li>
          <li>⚠️ <strong>Στο Split η εφαρμογή ελέγχει κάθε πληρωμή χωριστά.</strong> Αν ο λογαριασμός είναι 500 € και πάνω, η εφαρμογή <strong>σε αφήνει</strong> να βάλεις μέχρι 499,99 € μετρητά και το υπόλοιπο με κάρτα. <strong>Αυτό απαγορεύεται.</strong> Μην χρησιμοποιείς το Split για να πληρωθεί με μετρητά μέρος ενός λογαριασμού 500 € και πάνω. Ο κανόνας ισχύει ακόμα κι αν η εφαρμογή το δέχεται.</li>
          <li>Αν ο λογαριασμός του τραπεζιού είναι <strong>500 € και πάνω</strong>, ζήτα να πληρώσουν όλοι με κάρτα, IRIS ή ηλεκτρονικά, <strong>ακόμα κι αν κάθε μερίδιο είναι κάτω από 500 €</strong>. Μετρητά μόνο με έγκριση του υπευθύνου.</li>
          <li>Δεν σπάμε τον λογαριασμό ενός πελάτη σε πολλές αποδείξεις για να πληρώσει μετρητά.</li>
        </ul>
        <p className="mt-3"><strong>Παραδείγματα</strong></p>
        <ol className="list-decimal pl-5 mt-1 space-y-2">
          <li>Λογαριασμός <strong>600 €</strong>, ο πελάτης θέλει να δώσει 100 € μετρητά και τα υπόλοιπα με κάρτα.<br />→ <strong>Όχι.</strong> Όλο το ποσό των 600 € πληρώνεται με κάρτα, IRIS ή ηλεκτρονικά.</li>
          <li>Τραπέζι 4 ατόμων, λογαριασμός <strong>800 €</strong>, ο καθένας πληρώνει 200 €.<br />→ Split Payments σε 4 πληρωμές. Επειδή ο λογαριασμός του τραπεζιού είναι πάνω από 500 €, ζήτα να πληρώσουν όλοι με κάρτα, IRIS ή ηλεκτρονικά. Αν κάποιος θέλει μετρητά, καλείς τον υπεύθυνο.</li>
          <li>Ένας πελάτης έχει λογαριασμό <strong>700 €</strong> και ζητά να τον σπάσεις σε δύο αποδείξεις για να πληρώσει μετρητά.<br />→ <strong>Όχι.</strong> Ο λογαριασμός είναι ενός πελάτη, άρα πληρώνεται ηλεκτρονικά. Αν επιμένει, καλείς τον υπεύθυνο.</li>
          <li>Τραπέζι 3 ατόμων, λογαριασμός <strong>1.650 €</strong>, ο καθένας πληρώνει 550 €.<br />→ Split Payments σε 3 πληρωμές. Κάθε απόδειξη είναι πάνω από 500 €, οπότε όλες πληρώνονται με κάρτα, IRIS ή ηλεκτρονικά.</li>
        </ol>
      </InfoBox>

      <InfoBox icon="ℹ️" title="Μετά την πληρωμή" variant="info">
        Μετά την πληρωμή η παραγγελία <strong>κλείνει αυτόματα</strong> και τη βρίσκεις στις <strong>Παραγγελίες Βάρδιας</strong>, εκτός αν πληρώσεις από την <Link to="/tutorial/edit-order" className="underline font-semibold">Επεξεργασία Παραγγελίας</Link>. Το ίδιο ισχύει και στο <strong>Split Payments</strong>, όταν ολοκληρωθεί η τελευταία πληρωμή.
      </InfoBox>

      <InfoBox icon="ℹ️" title="Πληρώθηκε με λάθος τρόπο;" variant="info">
        Δες <strong>«Λάθος τρόπος πληρωμής»</strong> στο μάθημα <Link to="/tutorial/cancel-order" className="underline font-semibold">Ακύρωση Παραγγελίας</Link>.
      </InfoBox>

    </TutorialLayout>
  );
}