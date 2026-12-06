import React from "react";
import { Link } from "react-router-dom";
import BackofficeTutorialLayout from "@/components/tutorial/BackofficeTutorialLayout";
import { StepCard, InfoBox, SectionTitle } from "@/components/tutorial/StepCard";
import BackofficeSyncNote from "@/components/tutorial/BackofficeSyncNote";

export default function BackofficeShiftOrders() {
  return (
    <BackofficeTutorialLayout title="Παραγγελίες Βάρδιας" subtitle="Η λίστα με τις παραγγελίες της βάρδιας στο μενού της εφαρμογής">
      <InfoBox icon="ℹ️" title="Τι ανοίγει αυτός ο διακόπτης" variant="info">
        <p>Εμφανίζει στην εφαρμογή, στο μενού <strong>☰</strong>, την επιλογή <strong>«Παραγγελίες Βάρδιας»</strong>. Εκεί ο χρήστης βλέπει όλες τις παραγγελίες της βάρδιας, φιλτράρει, κάνει <strong>Επαναφορά</strong> κλειστής παραγγελίας (με Κωδικό Διαχειριστή) και <strong>Επανεκτύπωση Απόδειξης</strong>.</p>
      </InfoBox>

      <InfoBox icon="⚠️" title="Χωρίς αυτόν δεν διορθώνεται κλειστή παραγγελία" variant="warning">
        <p>Η ακύρωση κλειστής παραγγελίας ή απόδειξης γίνεται <strong>μόνο</strong> από τις Παραγγελίες Βάρδιας. Αν είναι κλειστός ο διακόπτης, ο σερβιτόρος δεν μπορεί να ακυρώσει παραγγελία που έκλεισε, ούτε να διορθώσει πληρωμή που πέρασε κατά λάθος.</p>
      </InfoBox>

      <SectionTitle>Ενεργοποίηση</SectionTitle>
      <StepCard number="1" title="Άνοιξε το κατάστημα">
        <p>Στις πίσω ρυθμίσεις πήγαινε <strong>Διαχειριστής → Καταστήματα</strong>, άνοιξε την <strong>Επεξεργασία Καταστήματος</strong> και την καρτέλα <strong>Πληροφορίες</strong>.</p>
      </StepCard>
      <StepCard number="2" title="Ενότητα «Άλλες Υπηρεσίες»">
        <p>Κατέβα στην ενότητα <strong>Άλλες Υπηρεσίες</strong>. Είναι η δεύτερη γραμμή, κάτω από το «Αρχικό Ταμείο».</p>
      </StepCard>
      <StepCard number="3" title="Άνοιξε το «Παραγγελίες Βάρδιας»">
        <p>Γύρισε τον διακόπτη σε <strong>ON</strong> και πάτα <strong>Αποθήκευση</strong> κάτω δεξιά.</p>
      </StepCard>

      <BackofficeSyncNote />

      <SectionTitle>Πότε το ζητάνε</SectionTitle>
      <StepCard title="Συνηθισμένα αιτήματα">
        <ul className="list-disc pl-5 space-y-1">
          <li>«Δεν βλέπω τις Παραγγελίες Βάρδιας στο μενού.»</li>
          <li>«Δεν μπορώ να ακυρώσω απόδειξη / παραγγελία που έκλεισε.»</li>
          <li>«Πέρασα κατά λάθος πληρωμή και το τραπέζι δεν τελείωσε.»</li>
        </ul>
        <p className="mt-2">Στον Διαχειριστή απαντάμε μόνο ότι το ενεργοποιεί η Spotlight. Οι οδηγοί Service και Secure δεν αναφέρουν τις πίσω ρυθμίσεις.</p>
      </StepCard>

      <InfoBox icon="ℹ️" title="Σχετικά μαθήματα του Service" variant="info">
        <p><Link to="/tutorial/shift" className="underline font-semibold">Παραγγελίες Βάρδιας</Link> · <Link to="/tutorial/cancel-order" className="underline font-semibold">Ακύρωση Παραγγελίας</Link> · <Link to="/tutorial/cancel-receipt" className="underline font-semibold">Ακύρωση Απόδειξης</Link></p>
      </InfoBox>
    </BackofficeTutorialLayout>
  );
}
