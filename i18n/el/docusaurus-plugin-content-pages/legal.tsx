import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Νομικές πληροφορίες"
      lastUpdated="Τελευταία ενημέρωση: 1 Φεβρουαρίου 2025"
      description="Βρείτε τις νομικές πληροφορίες του bot Discord RaidProtect (RP), εκδότη του ιστότοπου raidprotect.bot. Γενικές πληροφορίες και νομικό πλαίσιο χρήσης.">
      <section>
        <p>
          Ο ιστότοπος <strong>RaidProtect</strong>, προσβάσιμος στις διευθύνσεις «raidprotect.bot» και
          «docs.raidprotect.bot» (στο εξής «Ιστότοπος»), και η εφαρμογή RaidProtect, προσβάσιμη
          από το Discord με το αναγνωριστικό «466578580449525760» (στο εξής «Εφαρμογή»),
          εκδίδονται από την <strong>SAS French Community Agency</strong>. Οι πληροφορίες που
          παρέχονται στον Ιστότοπο έχουν ενδεικτικό και γενικό χαρακτήρα και δεν αξιώνουν σε
          καμία περίπτωση πληρότητα. Παρά την προσοχή και την αυστηρότητα με την οποία
          δημιουργήθηκε και ενημερώνεται τακτικά ο Ιστότοπος, ενδέχεται να έχουν εισχωρήσει
          σφάλματα στις πληροφορίες που παρουσιάζονται. Οι χρήστες του Ιστότοπου οφείλουν
          επομένως να προβαίνουν σε κάθε χρήσιμο έλεγχο και είναι οι μόνοι υπεύθυνοι για τη χρήση
          των πληροφοριών στις οποίες έχουν πρόσβαση.
        </p>
        <p>Υπεύθυνος δημοσίευσης: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Εταιρεία</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Συντομογραφία: FCA</strong>
          <br />
          <strong>Μετοχικό κεφάλαιο 10.000 €</strong>
          <br />
          <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
            16 Esplanade du Champ de Mars, 35000 Rennes
          </a>
        </p>
        <p>
          +33 (0)9 72 14 95 51
          <br />
          <a href="mailto:hello@fca.gg">hello@fca.gg</a>
        </p>
        <p>
          SIRET:{' '}
          <a
            href="https://annuaire-entreprises.data.gouv.fr/etablissement/98385625300023"
            target="_blank"
            rel="noopener noreferrer">
            983 856 253 00023
          </a>
          <br />
          ΦΠΑ:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Εμπορική επωνυμία: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Φιλοξενία</h2>
        <p>
          Ο πάροχος φιλοξενίας του Ιστότοπου είναι η εταιρεία Hetzner (Hetzner Online GmbH), της
          οποίας η έδρα βρίσκεται στη διεύθυνση Industriestr. 25 - 91710 Gunzenhausen - Germany,
          με email: info@hetzner.com και τηλέφωνο: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
