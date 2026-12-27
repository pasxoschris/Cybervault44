import CashierTutorialLayout from "@/components/tutorial/CashierTutorialLayout";
import { StepCard, InfoBox, SectionTitle } from "@/components/tutorial/StepCard";

export default function SyncStatusCashier() {
  return (
    <CashierTutorialLayout
      title="Δείκτης Σύνδεσης & Συγχρονισμού"
      subtitle="Πώς να επιβεβαιώσεις ότι το ταμείο είναι συνδεδεμένο και τα δεδομένα συγχρονίζονται"
    >
      <StepCard number="1" title="Πού βρίσκεται ο δείκτης">
        <p>
          Στο <strong>κάτω μέρος της οθόνης</strong> του SpotlightPOS (Cashier Mode) εμφανίζεται ένας δείκτης που δείχνει την κατάσταση σύνδεσης και συγχρονισμού με το Cloud.
        </p>
      </StepCard>

      <StepCard number="2" title="Πράσινη κουκίδα — Συνδεδεμένο">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="w-3 h-3 rounded-full bg-green-500 inline-block flex-shrink-0 shadow-[0_0_6px_rgba(0,200,83,0.6)]"></span>
          <span className="font-semibold text-gray-800">Πράσινη κουκίδα + «All synced»</span>
        </div>
        <p>
          Υπάρχει <strong>ενεργή σύνδεση δικτύου</strong>. Τα προϊόντα που έχεις βάλει στην παραγγελία έχουν <strong>συγχρονιστεί επιτυχώς στο Cloud</strong>.
        </p>
      </StepCard>

      <StepCard number="3" title="Κόκκινη κουκίδα — Χωρίς σύνδεση">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block flex-shrink-0 shadow-[0_0_6px_rgba(229,57,53,0.6)]"></span>
          <span className="font-semibold text-gray-800">Κόκκινη κουκίδα</span>
        </div>
        <p>
          <strong>Δεν υπάρχει σύνδεση δικτύου</strong>. Τα προϊόντα που προσθέτεις στην παραγγελία παραμένουν τοπικά και <strong>δεν συγχρονίζονται</strong> μέχρι να επανέλθει η σύνδεση.
        </p>
      </StepCard>

      <InfoBox icon="⚠️" title="Μήνυμα «Αδυναμία σύνδεσης με τον πάροχο»" variant="warning">
        <p>Σημαίνει ότι η συσκευή <strong>δεν έχει ίντερνετ</strong>. Εμφανίζεται στην έκδοση <strong>απόδειξης</strong> και <strong>δελτίου παραγγελίας</strong>. Έλεγξε το WiFi ή τα δεδομένα κινητής και τον δείκτη σύνδεσης στο κάτω μέρος της οθόνης. Όταν ο δείκτης γίνει πράσινος, <strong>ξαναπάτα την έκδοση</strong> της απόδειξης ή του δελτίου. Δεν βγαίνει μόνη της.</p>
      </InfoBox>

      <InfoBox icon="ℹ️" title="Μήνυμα «Συγχρονισμός...»" variant="info">
        <p>
          Όταν ο Διαχειριστής κάνει αλλαγές στο <strong>Secure (Διαχειριστικό)</strong>, π.χ. σε προϊόντα, τιμές ή ρυθμίσεις, και πατήσει <strong>Συγχρονισμός</strong>, οι αλλαγές περνούν αυτόματα στη συσκευή σου. Για λίγα δευτερόλεπτα η οθόνη σκουραίνει και εμφανίζεται το μήνυμα <strong>«Συγχρονισμός...»</strong>.
        </p>
        <p className="mt-2">
          Δεν χρειάζεται να πατήσεις τίποτα. <strong>Περίμενε να εξαφανιστεί</strong> και συνέχισε κανονικά.
        </p>
      </InfoBox>

      <InfoBox icon="💡" title="Γιατί έχει σημασία" variant="info">
        <p>
          Πριν προχωρήσεις σε πληρωμή ή κλείσιμο βάρδιας, έλεγξε πάντα ότι ο δείκτης είναι <strong>πράσινος</strong>. Αν είναι κόκκινος, περίμενε να επανέλθει το δίκτυο για να διασφαλίσεις ότι καμία παραγγελία δεν θα χαθεί.
        </p>
      </InfoBox>
    </CashierTutorialLayout>
  );
}