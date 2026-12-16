import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Általános felhasználási feltételek"
      lastUpdated="Utolsó frissítés: 2025. február 1."
      description="Olvasd el a felhasználási feltételeinket, hogy megértsd a szellemi tulajdonjogokat, a hivatkozásokat, a személyes adatok kezelését és a felelősségünket a RaidProtect oldalával és botjával kapcsolatban.">
      <section>
        <p>
          Azzal, hogy hozzáadod a RaidProtect-et a Discord-szerveredhez, elismered, hogy elolvastad és elfogadtad a Felhasználási Feltételeket. Ha ezek közül bármelyiket nem fogadod el,
          abba kell hagynod a szolgáltatásaink használatát.
        </p>
      </section>
      <section>
        <h2>1. Szellemi tulajdon</h2>
        <p>
          Ez a weboldal, annak általános felépítése, a RaidProtect védjegy, valamint a szövegek, képek, animációk, logók és minden más, az oldalt alkotó elem a SAS French Community Agency
          vagy partnereinek kizárólagos tulajdonát képezi, és a szellemi tulajdonra vonatkozó francia és nemzetközi jogszabályok védik. Ezen elemek egészének vagy egy részének
          bármilyen formában történő másolása, bemutatása, felhasználása vagy átdolgozása, a szoftvereket is beleértve, a SAS French Community Agency előzetes írásbeli engedélye
          nélkül szigorúan tilos, és jogsértésnek minősül.
        </p>
        <p>
          Ugyanezek a rendelkezések vonatkoznak az Alkalmazás funkcióira és forráskódjára is, amelyeket szintén szellemi tulajdonjogok védenek. Az Alkalmazás funkcióinak jogosulatlan
          másolására, módosítására vagy felhasználására tett minden kísérlet tilos, és bírósági eljárást vonhat maga után.
        </p>
      </section>
      <section>
        <h2>2. Hivatkozások</h2>
        <p>
          Az Oldalra mutató minden hivatkozáshoz a <strong>SAS French Community Agency</strong>{' '}
          előzetes írásbeli engedélye szükséges. A <strong>SAS French Community Agency</strong>{' '}
          minden esetben fenntartja a jogot, hogy ezt az engedélyt bármikor visszavonja, ha úgy ítéli meg, hogy az Oldalra létrehozott hivatkozás sértheti az Oldal érdekeit.
        </p>
        <p>
          Továbbá pontosítjuk, hogy az Oldallal hivatkozással összekapcsolt oldalak (az Oldalra
          mutató vagy onnan induló hivatkozások) nem állnak a <strong>SAS French Community Agency</strong>,
          a <strong>RaidProtect</strong> és kapcsolt vállalkozásaik ellenőrzése alatt, amelyek semmilyen felelősséget nem vállalnak ezek tartalmáért.
        </p>
      </section>
      <section>
        <h2>3. A szolgáltatás használata</h2>
        <p>
          Szolgáltatásaink, az Alkalmazást is beleértve, személyes és kereskedelmi célra egyaránt szabadon használhatók. Fenntartjuk a jogot, hogy megtiltsuk a szolgáltatásaink
          használatát, ha azt nem megfelelőnek ítéljük, vagy ha az árthat a többi Felhasználónak.
        </p>
      </section>
      <section>
        <h2>4. Felelősség</h2>
        <h3>4.1. Weboldal</h3>
        <p>
          A <strong>SAS French Community Agency</strong>, a <strong>RaidProtect</strong> és kapcsolt vállalkozásaik nem tehetők felelőssé az Oldal vagy az abban található információk
          használatából eredő semmilyen közvetlen vagy közvetett kárért.{' '}
          A <strong>SAS French Community Agency</strong> nem szavatolja az Oldalon közölt információk pontosságát vagy teljességét, és fenntartja a jogot, hogy azokat bármikor,
          előzetes értesítés nélkül módosítsa vagy törölje.
        </p>
        <h3>4.2. Alkalmazás</h3>
        <p>
          A <strong>RaidProtect</strong> Alkalmazás „jelenlegi állapotában” érhető el, kifejezett vagy hallgatólagos szavatosság nélkül. A <strong>SAS French Community Agency</strong>{' '}
          nem tehető felelőssé az Alkalmazás helytelen vagy visszaélésszerű használatának következményeiért, sem az ideiglenes vagy tartós meghibásodásból eredő esetleges károkért.
        </p>
        <p>
          A <strong>RaidProtect-et</strong> használó Discord-szerverek adminisztrátorai kizárólagos felelősséggel tartoznak az elvégzett beállításokért, valamint az Alkalmazás automatikus
          műveleteit követően hozott döntésekért (például kitiltásokért vagy üzenetek törléséért). A Discord felhasználási feltételeinek vagy a hatályos jogszabályoknak a megsértése
          esetén az érintett szerver adminisztrátorai viselik a teljes felelősséget.
        </p>
      </section>
      <section>
        <h2>5. Az ÁFF módosítása</h2>
        <p>
          Ezek az Általános Felhasználási Feltételek bármikor módosíthatók, hogy tükrözzék a szolgáltatásokban vagy a vonatkozó szabályozásban bekövetkező változásokat. Minden
          módosítás közzétételre kerül a weboldalon, és szükség esetén az Alkalmazáson keresztül is közöljük. Azzal, hogy az ÁFF frissítése után is használják a szolgáltatásokat, a
          felhasználók elfogadják a módosításokat.
        </p>
      </section>
      <section>
        <h2>6. Irányadó jog és illetékesség</h2>
        <p>
          Ezekre az ÁFF-ekre a francia jog az irányadó. Jogvita esetén, a peren kívüli rendezési kísérletet követően, a jogszabály eltérő rendelkezésének hiányában a párizsi illetékességi
          területű bíróságok illetékesek.
        </p>
      </section>
    </LegalLayout>
  );
}
