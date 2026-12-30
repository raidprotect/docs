import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Sütikezelési szabályzat"
      lastUpdated="Utolsó frissítés: 2025. február 1."
      description="Tudd meg, hogyan védi a RaidProtect a magánszférádat azzal, hogy nem használ sütiket a biztonságos és privát böngészéshez. Olvasd el a szabályzatunkat.">
      <section>
        <p>
          A RaidProtect-nél elkötelezettek vagyunk felhasználóink magánszférájának és adatainak védelme mellett. Ennek keretében tájékoztatunk a weboldalunkon alkalmazott sütikezelési
          szabályzatunkról.
        </p>
      </section>
      <section>
        <h2>1. A sütik használata</h2>
        <p>
          Átláthatóan szeretnénk tájékoztatni az általunk használt technológiákról. Ezért közöljük,
          hogy weboldalunk <strong>nem használ sütiket</strong>. A sütik apró szövegfájlok, amelyeket a weboldalak a felhasználói élmény hatékonyabbá tételére használhatnak. Felhasználóink
          adatainak lehető legnagyobb fokú védelme érdekében azonban úgy döntöttünk, hogy nem alkalmazzuk őket a platformunkon.
        </p>
      </section>
      <section>
        <h2>2. Mit jelent ez számodra?</h2>
        <p>
          A sütik mellőzése azt jelenti, hogy úgy böngészhetsz a weboldalunkon, hogy a látogatásodról semmilyen információt nem rögzítünk és nem elemzünk. Ezzel azt szeretnénk biztosítani,
          hogy minden felhasználónk privát és biztonságos böngészési élményben részesüljön.
        </p>
      </section>
      <section>
        <h2>3. Hogyan védjük a magánszférádat?</h2>
        <p>
          A sütik mellőzése mellett további intézkedéseket is hozunk a magánszférád és a személyes adataid védelmére. Szigorúan betartjuk az adatvédelemre vonatkozó hatályos jogszabályokat
          és előírásokat, és korszerű információbiztonsági gyakorlatokat alkalmazunk, hogy megelőzzük a személyes adataid jogosulatlan elérését, módosítását, nyilvánosságra
          hozatalát vagy megsemmisítését.
        </p>
      </section>
      <section>
        <h2>4. A sütikezelési szabályzat módosítása</h2>
        <p>
          Fenntartjuk a jogot, hogy ezt a sütikezelési szabályzatot bármikor módosítsuk. Minden módosítás a weboldalunkon való közzétételt követően azonnal hatályba lép. Javasoljuk,
          hogy rendszeresen nézd meg ezt az oldalt, hogy naprakész maradj a sütikre vonatkozó szabályzatunkkal kapcsolatban.
        </p>
      </section>
      <section>
        <h2>5. Kapcsolat</h2>
        <p>
          Ha kérdésed vagy aggályod van a sütikezelési szabályzatunkkal vagy a személyes adataid védelmének módjával kapcsolatban, bátran fordulj hozzánk a következő címen:{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
