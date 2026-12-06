import React from "react";
import { Link } from "react-router-dom";
import BackofficeTutorialLayout from "@/components/tutorial/BackofficeTutorialLayout";
import { StepCard, InfoBox, SectionTitle } from "@/components/tutorial/StepCard";
import BackofficeSyncNote from "@/components/tutorial/BackofficeSyncNote";

export default function BackofficeCardPayments() {
  return (
    <BackofficeTutorialLayout title="Πληρωμές με κάρτα" subtitle="Κάρτες, τύποι καρτών και πάροχοι τερματικών (EFTPOS)">
      <SectionTitle>Ενότητα «Ρυθμίσεις»</SectionTitle>
      <StepCard title="Κάρτες">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Δέχεται Πιστωτικές Κάρτες:</strong> το κατάστημα δέχεται πληρωμές με κάρτα.</li>
          <li><strong>Has Pay Card Types:</strong> εμφανίζει στο Secure, στις <Link to="/tutorial/secure/i-settings" className="underline font-semibold">19.2 Ρυθμίσεις</Link>, την ενότητα <strong>Προσαρμοσμένοι Τύποι Καρτών</strong>.</li>
        </ul>
      </StepCard>

      <SectionTitle>Ενότητα «EFTPOS Providers»</SectionTitle>
      <StepCard number="1" title="Ενεργοποίησε τον πάροχο του καταστήματος">
        <p>Στο <strong>Διαχειριστής → Καταστήματα → Επεξεργασία Καταστήματος → Πληροφορίες → EFTPOS Providers</strong> άνοιξε τον πάροχο που έχει το κατάστημα (π.χ. Viva, Cardlink, Nexi, Epay, Worldline) και πάτα <strong>Αποθήκευση</strong>.</p>
      </StepCard>

      <BackofficeSyncNote />
      <StepCard number="2" title="Δήλωσε το τερματικό στο Secure">
        <p>Στο Secure, στα <strong>Other Devices</strong>, πρόσθεσε το τερματικό ως συσκευή τύπου <strong>EFTPOS</strong>. Βήματα ανά πάροχο: μάθημα <Link to="/tutorial/secure/f-eftpos" className="underline font-semibold">7.3.1 Τερματικά POS τράπεζας</Link>.</p>
      </StepCard>
      <StepCard number="3" title="Διάλεξέ το στη συσκευή του χρήστη">
        <p>Στην εφαρμογή: <strong>Ρυθμίσεις Χρήστη → Τερματικά POS</strong>.</p>
      </StepCard>

      <InfoBox icon="ℹ️" title="Worldline" variant="info">
        <p>Τα τερματικά Worldline δηλώνονται στο Secure με EFT POS Provider <strong>Cardlink</strong>.</p>
      </InfoBox>

      <InfoBox icon="⚠️" title="Viva: REST API ή Terminal App" variant="warning">
        <p>Στο Secure, στο Device Protocol: <strong>τερματικό Viva → REST API</strong> (μόνο Terminal ID), <strong>εφαρμογή Viva στο κινητό → Terminal App</strong> (χωρίς Terminal ID). Αν το κατάστημα έχει τερματικό και δηλωθεί Terminal App, η πληρωμή κολλάει.</p>
      </InfoBox>
    </BackofficeTutorialLayout>
  );
}
