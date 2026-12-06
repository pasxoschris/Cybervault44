import React from "react";
import { Link } from "react-router-dom";
import BackofficeTutorialLayout from "@/components/tutorial/BackofficeTutorialLayout";
import { StepCard, InfoBox, SectionTitle } from "@/components/tutorial/StepCard";
import BackofficeSyncNote from "@/components/tutorial/BackofficeSyncNote";

export default function BackofficeCash() {
  return (
    <BackofficeTutorialLayout title="Ταμείο και εξόφληση" subtitle="Αρχικό ταμείο, πληρωμή επί πιστώσει, φιλοδωρήματα">
      <InfoBox icon="ℹ️" title="Πού βρίσκονται" variant="info">
        <p>Στο <strong>Διαχειριστής → Καταστήματα → Επεξεργασία Καταστήματος → Πληροφορίες → Άλλες Υπηρεσίες</strong>. Μετά από κάθε αλλαγή πάτα <strong>Αποθήκευση</strong>.</p>
      </InfoBox>

      <BackofficeSyncNote />

      <StepCard title="Αρχικό Ταμείο">
        <p>Όταν είναι ON, στην <strong>Έναρξη Βάρδιας</strong> η εφαρμογή ζητάει το <strong>αρχικό ποσό μετρητών</strong> στο ταμείο. Όταν είναι OFF, ρωτάει μόνο αν θέλει να ξεκινήσει νέα βάρδια.</p>
        <p className="mt-2">Μάθημα Service: <Link to="/tutorial/start-shift" className="underline font-semibold">Έναρξη Βάρδιας</Link>.</p>
      </StepCard>

      <StepCard title="Παραγγελίες με Πίστωση">
        <p>Ενεργοποιεί την πληρωμή <strong>«Επί Πιστώσει»</strong> στην εφαρμογή: η παραγγελία κλείνει ως οφειλή του πελάτη και πληρώνεται αργότερα.</p>
        <p className="mt-2">Μάθημα Service: <Link to="/tutorial/payment-credit" className="underline font-semibold">Πληρωμή Επί Πιστώσει</Link>.</p>
      </StepCard>

      <StepCard title="Εισαγωγή Φιλοδωρημάτων στο κλείσιμο της βάρδιας">
        <p>Στο <strong>Κλείσιμο Βάρδιας</strong> ο χρήστης δηλώνει τα φιλοδωρήματα της βάρδιας.</p>
      </StepCard>

      <InfoBox icon="ℹ️" title="Τι απαντάμε στον Διαχειριστή" variant="info">
        <p>Στους οδηγούς Service και Secure γράφουμε μόνο «ζήτησέ το από τη Spotlight».</p>
      </InfoBox>
    </BackofficeTutorialLayout>
  );
}
