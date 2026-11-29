import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import TutorialLayout from "../../components/tutorial/TutorialLayout";
import { StepCard, SectionTitle, InfoBox } from "../../components/tutorial/StepCard";

export default function CancelOrder() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <TutorialLayout title="Ακύρωση Παραγγελίας" subtitle="Ακύρωση ολόκληρης παραγγελίας — ανοιχτής ή κλειστής">
      <InfoBox icon="ℹ️" title="Δύο περιπτώσεις" variant="purple">
        <p><strong>Ανοιχτή παραγγελία</strong> (δεν έχει πάει ακόμα στις Παραγγελίες Βάρδιας): σύρε την παραγγελία προς τα αριστερά (slide) → «Ακύρωση».</p>
        <p className="mt-1"><strong>Κλειστή παραγγελία</strong> (έχει πάει στις Παραγγελίες Βάρδιας): <strong>πρώτα «Επαναφορά παραγγελίας»</strong> από τις Παραγγελίες Βάρδιας και μετά slide → «Ακύρωση».</p>
      </InfoBox>

      <SectionTitle>Ανοιχτή παραγγελία</SectionTitle>
      <StepCard number="1" title="Εντόπισε την παραγγελία">
        <p>Εντόπισε την <strong>ανοιχτή παραγγελία</strong> που θέλεις να ακυρώσεις.</p>
      </StepCard>
      <StepCard number="2" title="Slide προς τα αριστερά">
        <p>Κάνοντας <strong>slide προς τα αριστερά</strong> πάνω στην παραγγελία, εμφανίζεται η επιλογή <strong>«Ακύρωση»</strong>.</p>
      </StepCard>
      <StepCard number="3" title="Κωδικός διαχειριστή" admin>
        <p>Απαιτείται <strong>κωδικός διαχειριστή</strong>.</p>
      </StepCard>
      <StepCard number="4" title="Αιτία Ακύρωσης">
        <p>Επίλεξε <strong>Αιτία Ακύρωσης</strong>.</p>
      </StepCard>
      <StepCard number="5" title="Επιβεβαίωση">
        <p>Επιβεβαίωσε την ακύρωση της παραγγελίας.</p>
      </StepCard>

      <SectionTitle>Κλειστή παραγγελία</SectionTitle>
      <StepCard number="1" title="Άνοιξε τις Παραγγελίες Βάρδιας">
        <p>
          Η κλειστή παραγγελία βρίσκεται στις <strong>Παραγγελίες Βάρδιας</strong> — η διαδικασία ξεκινά από εκεί, όπως στο{" "}
          <Link to="/tutorial/shift" className="text-purple-600 underline">Παραγγελίες Βάρδιας</Link>.
        </p>
      </StepCard>
      <StepCard number="2" title="Επαναφορά παραγγελίας" admin>
        <p>
          Σύρε την παραγγελία <strong>προς τα αριστερά (slide)</strong> — δεν πατάς την παραγγελία — και πάτα <strong>«Επαναφορά παραγγελίας»</strong> για να ξανανοίξει. Θα σου ζητηθεί <strong>Κωδικός Διαχειριστή</strong>.
        </p>
      </StepCard>
      <StepCard number="3" title="Slide → «Ακύρωση»" admin>
        <p>
          Μετά την επαναφορά, σύρε ξανά την παραγγελία <strong>προς τα αριστερά (slide)</strong> → <strong>«Ακύρωση»</strong> → κωδικός διαχειριστή → <strong>Αιτία Ακύρωσης</strong> → επιβεβαίωση.
        </p>
      </StepCard>

      <InfoBox icon="ℹ️" title="Παραγγελίες Βάρδιας" variant="info">
        Η ακύρωση κλειστής παραγγελίας ή απόδειξης γίνεται <strong>μόνο</strong> από τις <strong>Παραγγελίες Βάρδιας</strong>. Αν δεν τις βλέπεις στο μενού (☰), επικοινώνησε με τη <strong>Spotlight</strong> για να τις ενεργοποιήσει για το κατάστημα.
      </InfoBox>

      <InfoBox icon="ℹ️" title="Λάθος τρόπος πληρωμής" variant="info">
        <p>Αν μια παραγγελία πληρώθηκε με λάθος τρόπο (π.χ. μετρητά αντί για κάρτα):</p>
        <ol className="list-decimal pl-5 mt-2 space-y-1">
          <li><strong>Ακύρωσε ολόκληρη την παραγγελία.</strong> Αν έχει ήδη κλείσει, κάνε πρώτα <strong>«Επαναφορά παραγγελίας»</strong> από τις Παραγγελίες Βάρδιας.</li>
          <li><strong>Ξαναχτύπησε την παραγγελία</strong> και επίλεξε τον σωστό τρόπο πληρωμής.</li>
        </ol>
        <p className="mt-2">Αν είχε εκδοθεί <strong>τιμολόγιο</strong>, δες παρακάτω «Αν η παραγγελία έχει τιμολόγιο».</p>
      </InfoBox>

      <InfoBox icon="⚠️" title="Πληρωμή κατά λάθος, ενώ το τραπέζι δεν έχει τελειώσει" variant="warning">
        <p>Ο τρόπος πληρωμής γράφεται πάνω στην απόδειξη και δεν ξέρεις ακόμα πώς θα πληρώσει τελικά ο πελάτης, οπότε η απόδειξη δεν μπορεί να μείνει.</p>
        <ol className="list-decimal pl-5 mt-2 space-y-1">
          <li>Από τις <strong>Παραγγελίες Βάρδιας</strong>: σύρε την παραγγελία προς τα αριστερά (slide) → <strong>«Επαναφορά παραγγελίας»</strong> → Κωδικός Διαχειριστή.</li>
          <li><strong>Ακύρωσε ολόκληρη την παραγγελία.</strong> Η απόδειξη ακυρώνεται αυτόματα με <strong>Πιστωτικό Στοιχείο Λιανικής</strong>.</li>
          <li><strong>Ξαναχτύπησε τα προϊόντα</strong> σε νέα παραγγελία στο ίδιο τραπέζι και πλήρωσέ τη στο τέλος με τον τρόπο που θα πληρώσει ο πελάτης.</li>
        </ol>
      </InfoBox>

      <InfoBox icon="ℹ️" title="Αν η παραγγελία έχει τιμολόγιο" variant="info">
        <p>Η ακύρωση της παραγγελίας ακυρώνει <strong>μόνο την παραγγελία</strong>, όχι το τιμολόγιο.</p>
        <p className="mt-2">Το τιμολόγιο αντιλογίζεται με <strong>έκδοση Πιστωτικού Τιμολογίου</strong>, που γίνεται <strong>μόνο από το Secure (Διαχειριστικό)</strong>: απευθύνσου στον <strong>Διαχειριστή</strong>. Αλλιώς το τιμολόγιο μένει «ανοιχτό» στην ΑΑΔΕ.</p>
        <p className="mt-2">Στην <strong>απόδειξη</strong> δεν χρειάζεται κάτι άλλο: η ακύρωση της παραγγελίας βγάζει αυτόματα <strong>Πιστωτικό Στοιχείο Λιανικής</strong>.</p>
        <p className="mt-2">Δες και το μάθημα <Link to="/tutorial/invoice" className="underline font-semibold">Έκδοση Τιμολογίου</Link>.</p>
      </InfoBox>

    </TutorialLayout>
  );
}