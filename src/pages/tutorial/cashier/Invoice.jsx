import React, { useEffect } from "react";
import CashierTutorialLayout from "@/components/tutorial/CashierTutorialLayout";
import { StepCard, InfoBox, SectionTitle } from "@/components/tutorial/StepCard";

export default function Invoice() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <CashierTutorialLayout title="Έκδοση Τιμολογίου" subtitle="Εκτύπωση τιμολογίου από το μενού του Cashier">
      <InfoBox icon="⚙️" title="Προαπαιτούμενο — Ενεργοποίηση από Διαχειριστή" variant="warning">
        <p>Για να εμφανιστεί η επιλογή <strong>«Έκδοση Τιμολογίου»</strong>, πρέπει να την έχει <strong>ενεργοποιήσει ο διαχειριστής</strong> (από το <strong>Secure (Διαχειριστικό)</strong>) για το συγκεκριμένο <strong>Point of Sale (iPad)</strong>. Αν δεν είναι ενεργοποιημένη, η επιλογή δεν εμφανίζεται στο μενού.</p>
      </InfoBox>

      <InfoBox icon="📄" title="Τι θα μάθεις" variant="purple">
        <p>Στο Cashier Mode η <strong>Έκδοση Τιμολογίου</strong> βρίσκεται στο <strong>μενού</strong> (τρεις γραμμές πάνω αριστερά). Εμφανίζεται <strong>μόνο αφού φτιάξεις παραγγελία</strong> και <strong>μόνο αν είναι ενεργοποιημένη</strong> για το συγκεκριμένο iPad.</p>
      </InfoBox>

      <SectionTitle>Το Μενού</SectionTitle>

      <div className="flex justify-center">
        <img
          src="https://media.base44.com/images/public/6a06d65e120e7e74497bab7a/0b3dcac34_image.png"
          alt="Μενού Cashier — Έκδοση Τιμολογίου"
          className="w-full max-w-md h-auto rounded-xl border border-gray-200 shadow-sm"
        />
      </div>

      <StepCard number="1" title="Άνοιξε το μενού">
        <p>Πάτα το <strong>μενού</strong> (τρεις οριζόντιες γραμμές) πάνω αριστερά. Ανοίγει η αναδυόμενη λίστα επιλογών.</p>
      </StepCard>

      <StepCard number="2" title="Βρες την «Έκδοση Τιμολογίου»">
        <p>Στη λίστα βλέπεις τις επιλογές: <strong>Διανομείς</strong>, <strong>Παραγγελίες Βάρδιας</strong>, <strong>Διαχείριση</strong>, <strong>Έκδοση Τιμολογίου</strong>, <strong>Ρυθμίσεις</strong>. Πάτα <strong>«Έκδοση Τιμολογίου»</strong>.</p>
      </StepCard>

      <InfoBox icon="⚠️" title="Πότε εμφανίζεται;" variant="warning">
        <ul className="list-disc pl-5 mt-1 space-y-1.5">
          <li>Η επιλογή εμφανίζεται <strong>μόνο αν υπάρχει παραγγελία</strong> σε εξέλιξη. Αν το πάνελ «Προϊόντα» είναι άδειο, η επιλογή δεν είναι διαθέσιμη.</li>
          <li>Πρέπει να είναι <strong>ενεργοποιημένη για το συγκεκριμένο iPad</strong> — αλλιώς δεν εμφανίζεται καθόλου στη λίστα.</li>
        </ul>
      </InfoBox>

      <SectionTitle>Ενεργοποίηση ανά iPad</SectionTitle>

      <StepCard number="1" title="Από το Secure (Διαχειριστικό)">
        <p>Η ενεργοποίηση της Έκδοσης Τιμολογίου γίνεται από το <strong>Secure (Διαχειριστικό)</strong>, ανά <strong>συσκευή (iPad)</strong>.</p>
      </StepCard>

      <StepCard number="2" title="Δικαιώματα συσκευής">
        <p>Ο διαχειριστής ορίζει ποια iPads θα έχουν τη δυνατότητα έκδοσης τιμολογίου. Αν η συσκευή δεν έχει το δικαίωμα, η επιλογή <strong>δεν εμφανίζεται</strong> στο μενού — ακόμα κι αν υπάρχει παραγγελία.</p>
      </StepCard>

      <StepCard number="3" title="Έκδοση">
        <p>Αφού φτιάξεις την παραγγελία και πατήσεις <strong>«Έκδοση Τιμολογίου»</strong>, συμπλήρωσε τα στοιχεία πελάτη (ΑΦΜ, επωνυμία κτλ) και εκτύπωσε το τιμολόγιο.</p>
        <p className="mt-2">Επίλεξε τον τρόπο πληρωμής του τιμολογίου:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Μετρητά</li>
          <li>Κάρτα</li>
          <li>Κατάθεση σε Τράπεζα</li>
          <li>Επί Πιστώσει</li>
          <li>IRIS</li>
        </ul>
        <p className="mt-2">Συμπλήρωσε και το <strong>Email</strong> του πελάτη: είναι υποχρεωτικό (*).</p>
        <p className="mt-2">Στο πεδίο <strong>«Τύπος Τιμολογίου»</strong> επίλεξε:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li><strong>Τιμολόγιο Πώλησης</strong>: αν τιμολογείς προϊόντα.</li>
          <li><strong>Τιμολόγιο Παροχής Υπηρεσιών</strong>: αν τιμολογείς υπηρεσίες.</li>
        </ul>
        <p className="mt-2">⚠️ Η προεπιλογή είναι <strong>Τιμολόγιο Πώλησης</strong>. Έλεγξε τον τύπο πριν πατήσεις «Έκδοση».</p>
      </StepCard>
      <InfoBox icon="⚠️" title="Τιμολόγιο Παροχής Υπηρεσιών: τα προϊόντα ως «Υπηρεσία»" variant="warning">
        <p>Για Τιμολόγιο Παροχής Υπηρεσιών, κάθε προϊόν της παραγγελίας πρέπει να είναι δηλωμένο στο Secure με <strong>Φορολογικό Είδος: Υπηρεσία</strong>. Αλλιώς η έκδοση βγάζει σφάλμα όπως: <em>«Could not load/found valid validation doc for classification with category category1_2 and type E3_561_001»</em>. Απευθύνσου στον <strong>Διαχειριστή</strong> να το διορθώσει.</p>
      </InfoBox>

      <InfoBox icon="⚠️" title="Πληρωμή με κάρτα και η παραγγελία πάγωσε" variant="warning">
        <p>Αν στην έκδοση τιμολογίου πληρωθείς με κάρτα αλλά η παραγγελία παγώσει:</p>
        <ol className="list-decimal pl-5 mt-2 space-y-1">
          <li>Κράτα πατημένο το <strong>«Έκδοση»</strong> για <strong>10 δευτερόλεπτα</strong>.</li>
          <li>Θα εμφανιστεί το μήνυμα <strong>«Αφαίρεση ελέγχου εκκρεμών συναλλαγών και ξεκλείδωμα παραγγελίας;»</strong>.</li>
          <li>Πάτα <strong>«Ναι»</strong> για να ξεκλειδώσει η παραγγελία.</li>
        </ol>
      </InfoBox>

      <InfoBox icon="🌍" title="Ξένα ΑΦΜ — Πρόθεμα Χώρας" variant="info">
        <p>Για <strong>μη ελληνικά ΑΦΜ</strong> (ξένες εταιρείες), η αυτόματη αναζήτηση στην ΑΑΔΕ δεν λειτουργεί. Πρέπει να καταχωρήσεις το ΑΦΜ <strong>μαζί με το πρόθεμα της χώρας</strong>, χωρίς κενά:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li><strong>DE</strong>123456789 — Γερμανία</li>
          <li><strong>CY</strong>12345678X — Κύπρος</li>
          <li><strong>GB</strong>123456789 — Ηνωμένο Βασίλειο</li>
          <li><strong>IT</strong>12345678901 — Ιταλία</li>
          <li><strong>FR</strong>12345678901 — Γαλλία</li>
        </ul>
        <p className="mt-2">Συμπλήρωσε τα υπόλοιπα στοιχεία (Επωνυμία, Διεύθυνση, Δ.Ο.Υ., Δραστηριότητα) χειροκίνητα.</p>
      </InfoBox>

      <InfoBox icon="💡" title="Συνοπτικά" variant="info">
        <p><strong>Μενού → Έκδοση Τιμολογίου</strong> (εμφανίζεται με παραγγελία + ενεργοποιημένο iPad). Η ενεργοποίηση γίνεται <strong>ανά iPad από το Secure (Διαχειριστικό)</strong>.</p>
      </InfoBox>

      <InfoBox icon="🧾" title="Απόδειξη πριν Τιμολόγιο" variant="warning">
        <p>Αν έχεις εκδώσει <strong>απόδειξη</strong> και θέλεις να εκδώσεις <strong>τιμολόγιο</strong>, πρέπει πρώτα να <strong>ακυρώσεις την απόδειξη</strong> ώστε να μην αποδοθεί διπλό ΦΠΑ.</p>
      </InfoBox>
    </CashierTutorialLayout>
  );
}