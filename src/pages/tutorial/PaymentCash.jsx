import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import TutorialLayout from "@/components/tutorial/TutorialLayout";
import { StepCard, InfoBox, SectionTitle } from "@/components/tutorial/StepCard";

export default function PaymentCash() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <TutorialLayout title="Πληρωμή με Μετρητά" subtitle="Πληρωμή παραγγελίας με μετρητά">
      <SectionTitle>Πληρωμή με Μετρητά</SectionTitle>
      <StepCard number="1" title="Άνοιξε το μενού πληρωμής">
        <p>Από τα στοιχεία παραγγελίας, πάτα το εικονίδιο <strong>Κέρματα</strong> στο κάτω μενού.</p>
      </StepCard>
      <StepCard number="2" title="Επίλεξε «Πληρωμή με Μετρητά»">
        <p>Στο μενού πληρωμής, πάτα <strong>«Πληρωμή με Μετρητά»</strong>.</p>
      </StepCard>
      <StepCard number="3" title="Εισήγαγε ποσό (προαιρετικό)">
        <p>Αν ο πελάτης δώσει μεγαλύτερο ποσό, μπορείς να χρησιμοποιήσεις το <strong>εργαλείο για ρέστα</strong> για να υπολογίσεις τα ρέστα.</p>
        <p>Το Εργαλείο για ρέστα ενεργοποιείται στις <Link to="/tutorial/settings" className="text-purple-600 underline hover:text-purple-800 font-semibold">«Ρυθμίσεις Χρήστη»</Link>.</p>

      </StepCard>
      <StepCard number="4" title="Επιβεβαίωση">
        <p>Επιβεβαίωσε την πληρωμή. Η απόδειξη θα εκτυπωθεί αυτόματα.</p>
      </StepCard>
      <InfoBox icon="⚠️" title="Λογαριασμοί 500 € και άνω" variant="warning">
        <p>Λογαριασμός <strong>500 € ή περισσότερο</strong> (μαζί με ΦΠΑ) <strong>δεν</strong> πληρώνεται με μετρητά, ούτε ένα μέρος του. Μόνο με κάρτα, IRIS ή ηλεκτρονικά. Αν ο πελάτης επιμένει, καλείς τον υπεύθυνο.</p>
        <p className="mt-2">Η εφαρμογή δέχεται πληρωμή με μετρητά <strong>μέχρι 499,99 €</strong>. Από 500 € και πάνω εμφανίζει «Δεν επιτρέπεται συναλλαγή αξίας 500€ και άνω με Μετρητά». Επίλεξε Κάρτα, IRIS ή Ηλεκτρονική Πληρωμή.</p>
        <p className="mt-2">Δες τα παραδείγματα στο μάθημα <Link to="/tutorial/payment" className="underline font-semibold">Πληρωμή</Link>.</p>
      </InfoBox>
    </TutorialLayout>
  );
}