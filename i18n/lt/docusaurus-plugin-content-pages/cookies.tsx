import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Slapukų naudojimo politika"
      lastUpdated="Paskutinį kartą atnaujinta: 2025 m. vasario 1 d."
      description="Sužinokite, kaip RaidProtect saugo Jūsų privatumą nenaudodamas slapukų, kad naršymas būtų saugus ir privatus. Susipažinkite su mūsų politika.">
      <section>
        <p>
          „RaidProtect“ įsipareigoja saugoti savo naudotojų privatumą ir duomenis. Vykdydami šį
          įsipareigojimą, informuojame Jus apie savo politiką dėl slapukų naudojimo mūsų
          svetainėje.
        </p>
      </section>
      <section>
        <h2>1. Slapukų naudojimas</h2>
        <p>
          Norime būti skaidrūs dėl naudojamų technologijų. Todėl informuojame, kad mūsų svetainė{' '}
          <strong>nenaudoja slapukų</strong>. Slapukai yra maži tekstiniai failai, kuriuos
          svetainės gali naudoti, kad naudotojo patirtis būtų veiksmingesnė. Vis dėlto, siekdami
          kuo labiau apsaugoti savo naudotojų privatumą, nusprendėme jų savo platformoje
          nenaudoti.
        </p>
      </section>
      <section>
        <h2>2. Ką tai reiškia Jums?</h2>
        <p>
          Slapukų nenaudojimas reiškia, kad galite naršyti mūsų svetainėje, o jokia informacija
          apie Jūsų apsilankymą nėra įrašoma ar analizuojama. Šiuo sprendimu siekiama visiems
          mūsų naudotojams užtikrinti privatų ir saugų naršymą.
        </p>
      </section>
      <section>
        <h2>3. Kaip saugome Jūsų privatumą?</h2>
        <p>
          Be slapukų nenaudojimo politikos, imamės ir kitų priemonių, kad apsaugotume Jūsų
          privatumą ir asmens duomenis. Griežtai laikomės galiojančių duomenų apsaugos įstatymų
          ir kitų teisės aktų bei taikome pažangiausią informacijos saugumo praktiką, kad
          išvengtume neleistinos prieigos prie Jūsų asmeninės informacijos, jos keitimo,
          atskleidimo ar sunaikinimo.
        </p>
      </section>
      <section>
        <h2>4. Slapukų naudojimo politikos pakeitimai</h2>
        <p>
          Pasiliekame teisę bet kada keisti šią slapukų naudojimo politiką. Bet koks pakeitimas
          įsigalioja iškart po paskelbimo mūsų svetainėje. Raginame Jus reguliariai peržiūrėti šį
          puslapį, kad būtumėte informuoti apie mūsų politiką dėl slapukų.
        </p>
      </section>
      <section>
        <h2>5. Kontaktai</h2>
        <p>
          Jei turite klausimų ar abejonių dėl mūsų slapukų naudojimo politikos arba to, kaip
          saugome Jūsų asmens duomenis, drąsiai kreipkitės adresu{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
