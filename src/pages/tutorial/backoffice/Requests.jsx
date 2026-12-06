import React from "react";
import { Link } from "react-router-dom";
import BackofficeTutorialLayout from "@/components/tutorial/BackofficeTutorialLayout";
import { StepCard, InfoBox, SectionTitle } from "@/components/tutorial/StepCard";
import BackofficeSyncNote from "@/components/tutorial/BackofficeSyncNote";

export default function BackofficeRequests() {
  return (
    <BackofficeTutorialLayout title="Αίτημα → διακόπτης" subtitle="Τι ζητάει ο Διαχειριστής ή τι δεν βλέπει, και ποιον διακόπτη ανοίγεις">
      <InfoBox icon="ℹ️" title="Πώς διαβάζεται" variant="info">
        <p>Όλοι οι διακόπτες είναι στην <strong>Διαχειριστής → Καταστήματα → Επεξεργασία Καταστήματος → Πληροφορίες</strong>, στην ενότητα της τρίτης στήλης. Μετά την αλλαγή πάτα <strong>Αποθήκευση</strong>. Στο Secure αυτές οι λειτουργίες έχουν το σήμα 🔓.</p>
      </InfoBox>

      <BackofficeSyncNote />

      <div className="bg-white border border-gray-200 rounded-2xl p-5 overflow-x-auto">
        <table className="w-full text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
          <thead>
            <tr className="text-left text-gray-500"><th className="pb-2 pr-3">Ο Διαχειριστής λέει</th><th className="pb-2 pr-3">Διακόπτης</th><th className="pb-2">Ενότητα</th></tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν βλέπω τις Παραγγελίες Βάρδιας στο μενού.»</td><td className="py-2 pr-3"><strong><Link to="/tutorial/backoffice/t-shift-orders" className="underline font-semibold">Παραγγελίες Βάρδιας</Link></strong></td><td className="py-2">Άλλες Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν μπορώ να ακυρώσω παραγγελία ή απόδειξη που έκλεισε.»</td><td className="py-2 pr-3"><strong><Link to="/tutorial/backoffice/t-shift-orders" className="underline font-semibold">Παραγγελίες Βάρδιας</Link></strong></td><td className="py-2">Άλλες Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Θέλω τον αριθμό παραγγελίας στην απόδειξη.»</td><td className="py-2 pr-3"><strong><Link to="/tutorial/backoffice/t-receipts" className="underline font-semibold">Εκτύπωση Αρίθμησης Παραγγελίας στην Απόδειξη (και στο Secure: Αρίθμηση Παραγγελιών στη θέση)</Link></strong></td><td className="py-2">Άλλες Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Να μη φαίνεται ο χρήστης στις αποδείξεις.»</td><td className="py-2 pr-3"><strong><Link to="/tutorial/backoffice/t-receipts" className="underline font-semibold">Remove User From Tax Receipts</Link></strong></td><td className="py-2">Άλλες Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Θέλω να δηλώνουν αρχικό ταμείο στην έναρξη βάρδιας.»</td><td className="py-2 pr-3"><strong><Link to="/tutorial/backoffice/t-cash" className="underline font-semibold">Αρχικό Ταμείο</Link></strong></td><td className="py-2">Άλλες Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν υπάρχει η πληρωμή Επί Πιστώσει.»</td><td className="py-2 pr-3"><strong><Link to="/tutorial/backoffice/t-cash" className="underline font-semibold">Παραγγελίες με Πίστωση</Link></strong></td><td className="py-2">Άλλες Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Θέλω να δηλώνουν φιλοδωρήματα στο κλείσιμο.»</td><td className="py-2 pr-3"><strong><Link to="/tutorial/backoffice/t-cash" className="underline font-semibold">Εισαγωγή Φιλοδωρημάτων στο κλείσιμο της βάρδιας</Link></strong></td><td className="py-2">Άλλες Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν βλέπω τους Τύπους Καρτών στις Ρυθμίσεις του Secure.»</td><td className="py-2 pr-3"><strong><Link to="/tutorial/backoffice/t-card-payments" className="underline font-semibold">Has Pay Card Types</Link></strong></td><td className="py-2">Ρυθμίσεις</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν υπάρχει ο πάροχος του POS μου στα Other Devices.»</td><td className="py-2 pr-3"><strong><Link to="/tutorial/backoffice/t-card-payments" className="underline font-semibold">EFTPOS Providers → ο πάροχος</Link></strong></td><td className="py-2">EFTPOS Providers</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν υπάρχει το Cash Drawer στον Τύπο Συσκευής.»</td><td className="py-2 pr-3"><strong>Enable Cash Drawer</strong></td><td className="py-2">Συσκευές</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν υπάρχουν τα Κιλά στον Τύπο Μονάδας.»</td><td className="py-2 pr-3"><strong>Ενεργοποιημένοι Τύποι Μονάδων</strong></td><td className="py-2">Ρυθμίσεις</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν βλέπω το B2G Invoices.»</td><td className="py-2 pr-3"><strong>Enable B2G Invoices</strong></td><td className="py-2">Ρυθμίσεις</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν βλέπω τους Τιμοκαταλόγους.»</td><td className="py-2 pr-3"><strong>Ενεργοποίηση Τιμοκαταλόγων</strong></td><td className="py-2">Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν βλέπω τους Συνδυασμούς Προϊόντων.»</td><td className="py-2 pr-3"><strong>Ενεργοποίηση Συνδυασμών</strong></td><td className="py-2">Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν βλέπω το Delivery.»</td><td className="py-2 pr-3"><strong>Ενεργοποίηση Delivery</strong></td><td className="py-2">Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν βλέπω τα Οικονομικά Στοιχεία.»</td><td className="py-2 pr-3"><strong>Οικονομικά Στοιχεία</strong></td><td className="py-2">Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Θέλουμε Maitre.»</td><td className="py-2 pr-3"><strong>Maitre Mode</strong></td><td className="py-2">Υπηρεσίες</td></tr>
            <tr className="border-t border-gray-100 align-top"><td className="py-2 pr-3">«Δεν βλέπω τα Δωμάτια.»</td><td className="py-2 pr-3"><strong>Ενεργοποίηση Δωματίων</strong></td><td className="py-2">Υπηρεσίες</td></tr>
          </tbody>
        </table>
      </div>

      <InfoBox icon="ℹ️" title="Γέφυρες Wolt / efood" variant="info">
        <p>Τη γέφυρα την ενεργοποιεί η ομάδα integration της Spotlight. Κάθε γέφυρα θέλει δική της άδεια στις <strong>Άδειες Χρήσης</strong>.</p>
      </InfoBox>
    </BackofficeTutorialLayout>
  );
}
