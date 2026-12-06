import React from "react";
import { Link } from "react-router-dom";
import { InfoBox } from "@/components/tutorial/StepCard";

export default function BackofficeSyncNote() {
  return (
    <InfoBox icon="🔄" title="Μετά την Αποθήκευση: Συγχρονισμός" variant="warning">
      <p>
        Η αλλαγή δεν φτάνει στις συσκευές μόνο με την Αποθήκευση. Κάνε <strong>Συγχρονισμό</strong> στο Secure
        (<Link to="/tutorial/secure/a-sync" className="underline font-semibold">Secure 1.3 Συγχρονισμός</Link>)
        και στην εφαρμογή.
      </p>
    </InfoBox>
  );
}
