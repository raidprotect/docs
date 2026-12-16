import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Bendrosios naudojimo sąlygos"
      lastUpdated="Paskutinį kartą atnaujinta: 2025 m. vasario 1 d."
      description="Susipažinkite su mūsų naudojimo sąlygomis ir sužinokite apie intelektinės nuosavybės teises, hipertekstines nuorodas, asmens duomenų tvarkymą ir mūsų atsakomybę už RaidProtect svetainę ir botą.">
      <section>
        <p>
          Pridėdami RaidProtect į savo Discord serverį, patvirtinate, kad perskaitėte Naudojimo
          sąlygas ir joms pritariate. Jei nesutinkate su kuria nors iš šių sąlygų, turite nustoti
          naudotis mūsų paslaugomis.
        </p>
      </section>
      <section>
        <h2>1. Intelektinė nuosavybė</h2>
        <p>
          Ši interneto svetainė, jos bendra struktūra, prekių ženklas RaidProtect, taip pat
          tekstai, vaizdai, animacijos, logotipai ir visi kiti ją sudarantys elementai yra
          išimtinė SAS French Community Agency arba jos partnerių nuosavybė ir saugomi Prancūzijos
          bei tarptautinių intelektinės nuosavybės įstatymų. Bet koks visų ar dalies šių
          elementų, įskaitant programinę įrangą, atkūrimas, viešas rodymas, naudojimas ar
          pritaikymas bet kokia forma be išankstinio raštiško SAS French Community Agency
          leidimo yra griežtai draudžiamas ir būtų laikomas pažeidimu (kontrafakcija).
        </p>
        <p>
          Tos pačios nuostatos taikomos Programėlės funkcijoms ir pirminiam kodui, kuriuos taip
          pat saugo intelektinės nuosavybės teisės. Bet koks bandymas neleistinai atkurti,
          keisti ar naudoti Programėlės funkcijas yra draudžiamas ir dėl jo gali būti pradėtas
          teisminis persekiojimas.
        </p>
      </section>
      <section>
        <h2>2. Hipertekstinės nuorodos</h2>
        <p>
          Bet kokia nuoroda į Svetainę turi būti iš anksto raštu suderinta su{' '}
          <strong>SAS French Community Agency</strong>. Bet kuriuo atveju{' '}
          <strong>SAS French Community Agency</strong> pasilieka teisę bet kada panaikinti šį
          leidimą, jei, jos nuomone, sukurta nuoroda į Svetainę gali pakenkti pastarosios
          interesams.
        </p>
        <p>
          Be to, pažymima, kad svetainės, turinčios hipertekstinę nuorodą su šia Svetaine
          (hipertekstinės nuorodos į Svetainę arba iš jos), nėra{' '}
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> ir su jais
          susijusių bendrovių kontroliuojamos, todėl šie subjektai neprisiima jokios atsakomybės
          už jų turinį.
        </p>
      </section>
      <section>
        <h2>3. Naudojimasis paslauga</h2>
        <p>
          Mūsų paslaugomis, įskaitant Programėlę, galima laisvai naudotis asmeniniais ar
          komerciniais tikslais. Pasiliekame teisę uždrausti naudotis mūsų paslaugomis, jei jos
          naudojamos, mūsų nuomone, netinkamai arba taip, kad tai galėtų pakenkti kitiems
          naudotojams.
        </p>
      </section>
      <section>
        <h2>4. Atsakomybė</h2>
        <h3>4.1. Interneto svetainė</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> ir su jais
          susijusios bendrovės negali būti laikomos atsakingomis už jokią tiesioginę ar
          netiesioginę žalą, atsiradusią naudojantis interneto svetaine ar joje pateikta
          informacija. <strong>SAS French Community Agency</strong> negarantuoja Svetainėje
          pateiktos informacijos tikslumo ar išsamumo ir pasilieka teisę bet kada, be
          išankstinio įspėjimo, ją keisti ar šalinti.
        </p>
        <h3>4.2. Programėlė</h3>
        <p>
          Programėlė <strong>RaidProtect</strong> teikiama „tokia, kokia yra“, be jokios
          aiškios ar numanomos garantijos. <strong>SAS French Community Agency</strong> negali
          būti laikoma atsakinga už netinkamo ar piktnaudžiaujamojo Programėlės naudojimo
          pasekmes, taip pat už galimą žalą, kilusią dėl laikino ar nuolatinio veikimo
          sutrikimo.
        </p>
        <p>
          Discord serverių administratoriai, naudojantys <strong>RaidProtect</strong>, patys
          vieni atsako už atliktus nustatymus ir už sprendimus, priimtus po automatinių
          Programėlės veiksmų (pavyzdžiui, blokavimų ar žinučių šalinimo). Jei pažeidžiamos
          Discord naudojimo sąlygos ar galiojantys įstatymai, atitinkamo serverio
          administratoriai prisiima visą atsakomybę.
        </p>
      </section>
      <section>
        <h2>5. Naudojimo sąlygų keitimas</h2>
        <p>
          Šios Bendrosios naudojimo sąlygos gali būti bet kada keičiamos, kad atspindėtų paslaugų
          ar taikomų teisės aktų pokyčius. Bet koks pakeitimas bus paskelbtas svetainėje ir,
          jei reikia, pranešta per Programėlę. Toliau naudodamiesi paslaugomis po sąlygų
          atnaujinimo, naudotojai sutinka su atliktais pakeitimais.
        </p>
      </section>
      <section>
        <h2>6. Taikytina teisė ir jurisdikcija</h2>
        <p>
          Šioms sąlygoms taikoma Prancūzijos teisė. Kilus ginčui, po bandymo jį išspręsti
          taikiai, jurisdikcija suteikiama Paryžiaus apygardos kompetentingiems teismams, nebent
          įstatymas numato kitaip.
        </p>
      </section>
    </LegalLayout>
  );
}
