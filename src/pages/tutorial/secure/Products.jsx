import React from "react";
import SecureTutorialLayout from "../../../components/tutorial/SecureTutorialLayout";
import { StepCard, InfoBox, SectionTitle } from "../../../components/tutorial/StepCard";
import { Shot, S, Intro } from "../../../components/tutorial/SecureShot";

export default function Products() {
  return (
    <SecureTutorialLayout title="Προϊόντα" subtitle="Η φόρμα του προϊόντος, ενότητα προς ενότητα">

      <Intro>
        Κάθε προϊόν που βλέπει ο σερβιτόρος στην εφαρμογή φτιάχνεται εδώ. Η φόρμα είναι μεγάλη, αλλά για να δουλέψει ένα προϊόν χρειάζονται μόνο τα πεδία με αστερίσκο (*). Τα υπόλοιπα τα συμπληρώνεις όταν τα χρειαστείς.
      </Intro>

      <StepCard number="1" title="Άνοιξε τα Προϊόντα">
        <p>Από το μενού αριστερά, πάτα <strong>Κατάλογος</strong> → <strong>Προϊόντα</strong>. Πάτα ένα προϊόν για να ανοίξει η <strong>Επεξεργασία Προϊόντος</strong>.</p>
      </StepCard>

      <InfoBox icon="⚠️" title="Πριν από τα προϊόντα" variant="warning">
        <p>Ο <strong>Εκτυπωτής</strong> είναι υποχρεωτικός σε κάθε προϊόν. Φτιάξε πρώτα τους <S to="/tutorial/secure/f-printers">Εκτυπωτές</S> (και τις <S to="/tutorial/secure/f-kitchen-displays">Οθόνες Κουζίνας</S>, αν υπάρχουν).</p>
      </InfoBox>

      <SectionTitle>Κατηγορίες</SectionTitle>

      <StepCard title="Η στήλη Κατηγορίες">
        <p>Στη σελίδα <strong>Κατάλογος → Προϊόντα</strong>, αριστερά, είναι η στήλη <strong>Κατηγορίες</strong>. Πάτα μια κατηγορία για να δεις τα προϊόντα της, ή το ✏️ δίπλα της για να την επεξεργαστείς.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Οι <strong>υποκατηγορίες</strong> εμφανίζονται με εσοχή κάτω από την κύρια, π.χ. FOOD → ΣΑΛΑΤΕΣ, BRUNCH.</li>
          <li>Κατηγορία με <strong>κόκκινα γράμματα</strong> = <strong>ανενεργή</strong>.</li>
        </ul>
      </StepCard>

      <StepCard title="Νέα κατηγορία">
        <p>Πάτα το κουμπί <strong>Νέα Κατηγορία</strong> πάνω από τη στήλη και συμπλήρωσε:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Όνομα*</strong> και <strong>Περιγραφή</strong>.</li>
          <li><strong>Κύρια Κατηγορία</strong>: για υποκατηγορία, διάλεξε την κύρια (π.χ. FOOD). Για κύρια κατηγορία, άφησέ το κενό.</li>
          <li><strong>Separator</strong> (Διαχωριστικό): η κατηγορία λειτουργεί ως διαχωριστικό. Μια κατηγορία-διαχωριστικό <strong>δεν πρέπει να περιέχει προϊόντα</strong>.</li>
          <li><strong>Χρώμα</strong>, <strong>Σύντομος Κωδικός</strong>.</li>
          <li><strong>Ενεργή: ON</strong> και <strong>Διαθέσιμη στον Online Κατάλογο</strong>.</li>
          <li><strong>Ορατό στους</strong>: σε ποια περιβάλλοντα της εφαρμογής εμφανίζεται η κατηγορία (Service, Cashier POS, Take-Out &amp; Delivery, Maitre).</li>
          <li><strong>Ενεργοποίηση στο Spotit</strong> και κουμπί <strong>Publish all items</strong>.</li>
          <li><strong>Σειρά Σερβιρίσματος</strong>, <strong>Έκπτωση Ιδιοκατανάλωσης</strong>, <strong>Χρόνος Προετοιμασίας</strong>, <strong>Όνομα Φορ. Εκτύπωσης</strong>.</li>
          <li><strong>Εκτυπωτές*</strong> (υποχρεωτικό) και <strong>Οθόνες Κουζίνας</strong>.</li>
        </ul>
        <p>Πάτα <strong>Δημιουργία</strong>.</p>
      </StepCard>

      <Shot src="edcdece5f_category-new.webp" alt="Φόρμα Νέα Κατηγορία" caption="Νέα Κατηγορία · αριστερά οι κατηγορίες (με κόκκινο οι ανενεργές)" max="max-w-xl" />

      <InfoBox icon="⚠️" title="Άνοιξε το «Ενεργή»" variant="warning">
        <p>Στη νέα κατηγορία, το <strong>Ενεργή</strong> είναι από προεπιλογή <strong>OFF</strong>. Άνοιξέ το, αλλιώς η κατηγορία μένει ανενεργή (με κόκκινα γράμματα).</p>
      </InfoBox>

      <InfoBox icon="⚠️" title="Product Creation Rules: ισχύουν για όλα τα προϊόντα" variant="warning">
        <p>Στο τέλος της φόρμας της κατηγορίας, η ενότητα <strong>Product Creation Rules</strong> έχει: <strong>Τύπο Φ.Π.Α.</strong>, <strong>Φορολογικό Είδος</strong>, <strong>Ετικέτες Προϊόντων</strong>, <strong>Τύπους Φαγητού</strong>, <strong>Ποσοστό Κόστους Προϊόντος</strong> (ποσοστό επί της τιμής του προϊόντος) και <strong>Product Group Type</strong> (Καμία, Φαγητά, Ποτά, Άλλο).</p>
        <p className="mt-2">Ό,τι διαλέξεις εδώ εφαρμόζεται σε <strong>όλα τα προϊόντα της κατηγορίας</strong>, και στα υπάρχοντα. Το Φορολογικό Είδος <strong>αντικαθιστά</strong> αυτό που έχουν ήδη. Έλεγξε πριν αποθηκεύσεις.</p>
      </InfoBox>

      <SectionTitle>Βασικά</SectionTitle>

      <StepCard title="Όνομα και κατηγορία">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Όνομα*</strong> και <strong>Κατηγορία*</strong> (π.χ. «- ΣΑΛΑΤΕΣ»). Η κατηγορία ορίζεται εδώ, στο προϊόν.</li>
          <li><strong>Ενεργό</strong>, <strong>Διαθέσιμο στον Online Κατάλογο</strong>, <strong>Λίστα Αγαπημένων</strong>, <strong>Use in Spotit app</strong>.</li>
        </ul>
      </StepCard>

      <SectionTitle>Τιμές</SectionTitle>

      <StepCard title="Τιμή και τιμοκατάλογοι">
        <p><strong>Τιμή*</strong>: η τιμή με ΦΠΑ. Από κάτω υπάρχει μία τιμή για κάθε <S to="/tutorial/secure/e-pricelists">τιμοκατάλογο</S> (π.χ. TAKE AWAY, HAPPY HOUR, Wolt). Οι τιμοκατάλογοι είναι εναλλακτικές τιμές του ίδιου προϊόντος: για κάθε τιμοκατάλογο που φτιάχνεις εμφανίζεται πεδίο <strong>«Τιμή για [όνομα τιμοκαταλόγου]»</strong> (π.χ. Τιμή για TAKE AWAY), όπου βάζεις την αντίστοιχη τιμή. Δίπλα σε κάθε τιμή διαλέγεις και τον Τύπο Φ.Π.Α. Το εικονίδιο ⟲ δίπλα στην Τιμή δείχνει πότε άλλαξε τελευταία φορά (Last Update).</p>
      </StepCard>

      <InfoBox icon="⚠️" title="Δεκαδικά με τελεία" variant="warning">
        <p>Στις τιμές, τα δεκαδικά γράφονται με <strong>τελεία</strong>, όχι με κόμμα: <strong>12.50</strong>, όχι 12,50.</p>
      </InfoBox>

      <SectionTitle>Φορολογικά</SectionTitle>

      <StepCard title="Μονάδα, φορολογικό είδος, κόστος">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Τύπος Μονάδας*</strong>, <strong>Τύπος</strong>, <strong>Φορολογικό Είδος*</strong> (Εμπόρευμα, Προϊόν, Υπηρεσία, Λοιπά Στοιχεία Εσόδων).</li>
          <li><strong>Κόστος Αγαθού</strong> (€, με αριθμομηχανή): το κόστος του προϊόντος για το κατάστημα.</li>
        </ul>
      </StepCard>

      <InfoBox icon="⚠️" title="Υπηρεσίες: Φορολογικό Είδος «Υπηρεσία»" variant="warning">
        <p>Ό,τι τιμολογείται με <strong>Τιμολόγιο Παροχής Υπηρεσιών</strong> πρέπει να έχει <strong>Φορολογικό Είδος: Υπηρεσία</strong>. Αλλιώς η έκδοση του τιμολογίου στην εφαρμογή βγάζει σφάλμα όπως: <em>«Could not load/found valid validation doc for classification with category category1_2 and type E3_561_001»</em> (category1_2 σημαίνει ότι το προϊόν είναι δηλωμένο ως Προϊόν). Αν όλη η κατηγορία είναι υπηρεσίες, όρισέ το μία φορά στην κατηγορία, στο <strong>Product Creation Rules → Φορολογικό Είδος</strong>, και περνά σε όλα τα προϊόντα της. Μετά κάνε <strong>Συγχρονισμό</strong>.</p>
      </InfoBox>

      <InfoBox icon="⚠️" title="Μην αφήνεις κενό το Κόστος Αγαθού" variant="warning">
        <p>Στην <S to="/tutorial/discount-own">Ιδιοκατανάλωση</S> εκδίδεται Στοιχείο Αυτοπαράδοσης με το Κόστος Αγαθού. Αν το πεδίο είναι κενό, η Αυτοπαράδοση βγαίνει λάθος ή εμφανίζεται σφάλμα «Vat Amount».</p>
      </InfoBox>

      <SectionTitle>Λοιπά και εμφάνιση</SectionTitle>

      <StepCard title="Πεδία">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Περιγραφή</strong>, <strong>Διαθέσιμη Ποσότητα</strong>, <strong>Barcode</strong>, <strong>PLU</strong>.</li>
          <li><strong>Σειρά Σερβιρίσματος</strong> (π.χ. Starters): ορίζεται ανά προϊόν. Δες <S to="/tutorial/secure/e-courses">Σειρές Σερβιρίσματος</S>.</li>
          <li><strong>Χρώμα</strong> και <strong>Φωτογραφία</strong>.</li>
          <li><strong>Έκπτωση Ιδιοκατανάλωσης</strong>: ορίζεται ανά προϊόν. Διαλέγεις τύπο (<strong>Ποσοστιαία Έκπτωση</strong>, <strong>Προκαθορισμένη Τιμή</strong> ή <strong>Μείωση Τιμής</strong>) και την τιμή με τα − / +.</li>
        </ul>
      </StepCard>

      <SectionTitle>Κουζίνα και εκτύπωση</SectionTitle>

      <StepCard title="Πού πάει η παραγγελία">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Εκτυπωτές*</strong> (υποχρεωτικό): σε ποιον εκτυπωτή βγαίνει το προϊόν.</li>
          <li><strong>Οθόνες Κουζίνας</strong> και <strong>Χρόνος Προετοιμασίας</strong>.</li>
        </ul>
      </StepCard>

      <SectionTitle>Συνοδευτικά και ετικέτες</SectionTitle>

      <StepCard title="Πεδία">
        <p><strong>Ομάδες Συνοδευτικών</strong> (π.χ. ΜΕ, ΧΩΡΙΣ, EXTRA· δες <S to="/tutorial/secure/e-modifiers">Συνοδευτικά</S>), <strong>Ετικέτες Προϊόντων</strong>, <strong>Τύποι Φαγητού</strong>, <strong>Enable Modifier Filtering</strong>.</p>
      </StepCard>

      <SectionTitle>Delivery</SectionTitle>

      <StepCard title="Αντιστοίχιση με τις πλατφόρμες">
        <p><strong>Προϊόν Wolt</strong>, <strong>Delivery Manager Product</strong>, <strong>Efood Product</strong>: εδώ αντιστοιχίζεις το προϊόν σου με το αντίστοιχο της πλατφόρμας. Πληκτρολόγησε το όνομα του προϊόντος <strong>όπως είναι περασμένο στο Wolt / efood / Delivery Manager</strong> και διάλεξέ το, ώστε οι παραγγελίες από την πλατφόρμα να περνούν στο σωστό προϊόν.</p>
      </StepCard>

      <InfoBox icon="⚠️" title="Προϊόν με το κιλό" variant="warning">
        <p>Αν το προϊόν έχει <strong>Τύπο Μονάδας «Κιλά»</strong>, μην κάνεις εκεί την αντιστοίχιση. Φτιάξε <strong>δεύτερο προϊόν με Τύπο Μονάδας «Τεμάχια»</strong> και κάνε την αντιστοίχιση με το προϊόν της πλατφόρμας (Wolt, efood, Delivery Manager) σε αυτό.</p>
      </InfoBox>

      <InfoBox icon="ℹ️" title="Συστατικά συνταγής και Σύστημα Επιβράβευσης" variant="info">
        <p><strong>Συστατικά συνταγής</strong> (Προϊόν, Ποσότητα, Τύπος Μονάδας, Μεζούρα, Include Only at): η σύνδεση με την <S to="/tutorial/secure/g-inv-stocktake">Αποθήκη</S>.</p>
        <p><strong>Σύστημα Επιβράβευσης</strong>: κανόνες ανά προϊόν (Τύπος Πελάτη, Τύπος Έκπτωσης, Τιμή, Πρώτη Παραγγελία), με δικό τους κουμπί αποθήκευσης.</p>
      </InfoBox>

      <StepCard title="Αποθήκευση">
        <p>Κάτω: <strong>Ακύρωση</strong>, <strong>Αποθήκευση</strong> ή <strong>Αποθήκευση &amp; Επιστροφή</strong> (αποθηκεύει και γυρίζει στη λίστα).</p>
      </StepCard>

      <InfoBox icon="🔄" title="Κάνε Συγχρονισμό" variant="info">
        <p>Για να δουν οι σερβιτόροι τα νέα προϊόντα ή τις νέες τιμές, κάνε <S to="/tutorial/secure/a-sync">Συγχρονισμό</S>.</p>
      </InfoBox>

    </SecureTutorialLayout>
  );
}
