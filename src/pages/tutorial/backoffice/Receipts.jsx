import React from "react";
import { Link } from "react-router-dom";
import BackofficeTutorialLayout from "@/components/tutorial/BackofficeTutorialLayout";
import { StepCard, InfoBox, SectionTitle } from "@/components/tutorial/StepCard";
import BackofficeSyncNote from "@/components/tutorial/BackofficeSyncNote";

export default function BackofficeReceipts() {
  return (
    <BackofficeTutorialLayout title="Αποδείξεις" subtitle="Έκδοση, εκτύπωση και τι τυπώνεται πάνω στην απόδειξη">
      <InfoBox icon="ℹ️" title="Πού βρίσκονται" variant="info">
        <p>Στο <strong>Διαχειριστής → Καταστήματα → Επεξεργασία Καταστήματος → Πληροφορίες</strong>, σε δύο ενότητες: <strong>Ρυθμίσεις</strong> και <strong>Άλλες Υπηρεσίες</strong>. Μετά από κάθε αλλαγή πάτα <strong>Αποθήκευση</strong>.</p>
      </InfoBox>

      <BackofficeSyncNote />

      <SectionTitle>Ενότητα «Ρυθμίσεις»</SectionTitle>
      <StepCard title="Έκδοση αποδείξεων">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Ενεργοποίηση Εκτύπωσης Αποδείξεων:</strong> το κατάστημα εκδίδει αποδείξεις.</li>
          <li><strong>Has Tax Provider:</strong> οι αποδείξεις εκδίδονται μέσω παρόχου ηλεκτρονικής έκδοσης.</li>
          <li><strong>Tax Provider Integration:</strong> ο πάροχος. Είναι πάντα <strong>OneSign - Verinvo</strong>.</li>
          <li><strong>Τρόπος Έκδοσης Αποδείξεων:</strong> π.χ. <strong>Tax Provider</strong>.</li>
          <li><strong>Τρόπος Εκτύπωσης Αποδείξεων:</strong> π.χ. <strong>Αυτόματη έκδοση απόδειξης</strong>.</li>
          <li><strong>Εμφάνιση Τιμών στην Εκτύπωση:</strong> οι τιμές τυπώνονται στις εκτυπώσεις.</li>
        </ul>
      </StepCard>

      <InfoBox icon="⚠️" title="Στοιχεία παρόχου" variant="warning">
        <p>Τα στοιχεία του παρόχου (Business ID, Location ID, API Key, Secret Key) είναι <strong>κωδικοί</strong>. Μην τα φωτογραφίζεις, μην τα στέλνεις με μηνύματα και μην τα αντιγράφεις σε σημειώσεις.</p>
      </InfoBox>

      <SectionTitle>Ενότητα «Άλλες Υπηρεσίες»</SectionTitle>
      <StepCard title="Τι τυπώνεται πάνω στην απόδειξη">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Εκτύπωση Αρίθμησης Παραγγελίας στην Απόδειξη:</strong> τυπώνει τον αριθμό παραγγελίας στην απόδειξη.</li>
          <li><strong>Remove User From Tax Receipts:</strong> το όνομα του χρήστη δεν τυπώνεται στις αποδείξεις.</li>
          <li><strong>Απόκρυψη ΦΠΑ από Συνολική Παραγγελία:</strong> η εκτύπωση συνολικής παραγγελίας δεν δείχνει ΦΠΑ.</li>
        </ul>
      </StepCard>

      <InfoBox icon="ℹ️" title="Αριθμός παραγγελίας στην απόδειξη" variant="info">
        <p>Θέλει δύο ρυθμίσεις: στο Secure, στη θέση (μάθημα <Link to="/tutorial/secure/f-pos-devices" className="underline font-semibold">7.4 Σημεία Πώλησης</Link>), τον διακόπτη <strong>«Αρίθμηση Παραγγελιών (με πρόθεμα)»</strong>, και εδώ το <strong>«Εκτύπωση Αρίθμησης Παραγγελίας στην Απόδειξη»</strong>.</p>
      </InfoBox>

      <InfoBox icon="ℹ️" title="Ρύθμιση ανά χρήστη στην εφαρμογή" variant="info">
        <p>Στην εφαρμογή, στις <Link to="/tutorial/settings" className="underline font-semibold">Ρυθμίσεις Χρήστη</Link>, υπάρχει και ο «Τρόπος έκδοσης παραστατικών» (π.χ. «Πάντα ερώτηση»), που τον αλλάζει ο ίδιος ο χρήστης.</p>
      </InfoBox>
    </BackofficeTutorialLayout>
  );
}
