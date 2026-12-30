import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Všeobecné podmínky použití"
      lastUpdated="Poslední aktualizace: 1. února 2025"
      description="Přečtěte si naše podmínky použití a seznamte se s právy duševního vlastnictví, hypertextovými odkazy, nakládáním s osobními údaji a naší odpovědností za web a bota RaidProtect.">
      <section>
        <p>
          Přidáním RaidProtect na svůj server na Discordu potvrzujete, že jste si přečetli Podmínky
          použití a že s nimi souhlasíte. Pokud nesouhlasíte s některou z těchto podmínek, musíte
          přestat naše služby používat.
        </p>
      </section>
      <section>
        <h2>1. Duševní vlastnictví</h2>
        <p>
          Tento web, jeho celková struktura, obchodní značka RaidProtect, jakož i texty, obrázky,
          animace, loga a všechny další prvky, z nichž se skládá, jsou výhradním vlastnictvím
          společnosti SAS French Community Agency nebo jejích partnerů a jsou chráněny francouzskými
          i mezinárodními právními předpisy o duševním vlastnictví. Jakékoli rozmnožování,
          zveřejňování, používání nebo úprava těchto prvků, včetně softwaru, a to v jakékoli podobě,
          celých či jejich částí, bez předchozího písemného souhlasu společnosti SAS French
          Community Agency je přísně zakázáno a představovalo by porušení autorských práv.
        </p>
        <p>
          Stejná ustanovení se vztahují na funkce a zdrojový kód Aplikace, které jsou rovněž
          chráněny právy duševního vlastnictví. Jakýkoli pokus o neoprávněné rozmnožování, úpravu
          nebo používání funkcí Aplikace je zakázán a může být předmětem soudního stíhání.
        </p>
      </section>
      <section>
        <h2>2. Hypertextové odkazy</h2>
        <p>
          Jakýkoli odkaz na Web vyžaduje předchozí písemné povolení společnosti{' '}
          <strong>SAS French Community Agency</strong>. Společnost{' '}
          <strong>SAS French Community Agency</strong> si v každém případě vyhrazuje právo toto
          povolení kdykoli odvolat, pokud se jí zdá, že odkaz na Web může poškodit jeho zájmy.
        </p>
        <p>
          Dále se upřesňuje, že weby propojené hypertextovým odkazem s tímto Webem (odkazy
          směřující na Web nebo z něj vedoucí) nejsou pod kontrolou společnosti{' '}
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> ani jejích
          přidružených společností, které odmítají jakoukoli odpovědnost za jejich obsah.
        </p>
      </section>
      <section>
        <h2>3. Používání služby</h2>
        <p>
          Naše služby, včetně Aplikace, lze volně používat k osobním i komerčním účelům.
          Vyhrazujeme si právo zakázat používání našich služeb v případě použití, které považujeme
          za nevhodné nebo které by mohlo škodit ostatním uživatelům.
        </p>
      </section>
      <section>
        <h2>4. Odpovědnost</h2>
        <h3>4.1. Web</h3>
        <p>
          Společnost <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> a
          jejich přidružené společnosti nenesou odpovědnost za žádnou přímou ani nepřímou škodu
          vzniklou používáním Webu nebo informací, které obsahuje.{' '}
          <strong>SAS French Community Agency</strong> neručí za přesnost ani úplnost informací
          uvedených na Webu a vyhrazuje si právo je kdykoli a bez upozornění změnit nebo odstranit.
        </p>
        <h3>4.2. Aplikace</h3>
        <p>
          Aplikace <strong>RaidProtect</strong> je poskytována „tak, jak je“, bez jakékoli záruky,
          ať výslovné, nebo předpokládané. <strong>SAS French Community Agency</strong> nenese
          odpovědnost za následky nesprávného nebo zneužívajícího používání Aplikace ani za případné
          škody vzniklé dočasnou či trvalou poruchou.
        </p>
        <p>
          Správci serverů na Discordu, kteří používají <strong>RaidProtect</strong>, nesou
          výhradní odpovědnost za provedená nastavení a za rozhodnutí přijatá na základě
          automatizovaných akcí Aplikace (například zabanování nebo mazání zpráv). V případě
          porušení Podmínek služby Discordu nebo platných právních předpisů nesou plnou
          odpovědnost správci dotčeného serveru.
        </p>
      </section>
      <section>
        <h2>5. Změna VPP</h2>
        <p>
          Tyto Všeobecné podmínky použití (dále jen „VPP“) mohou být kdykoli změněny, aby
          odrážely změny ve službách nebo v platných právních předpisech. Každá změna bude
          zveřejněna na webu a v případě potřeby oznámena prostřednictvím Aplikace. Pokračováním v
          používání služeb po aktualizaci VPP uživatelé s provedenými změnami souhlasí.
        </p>
      </section>
      <section>
        <h2>6. Rozhodné právo a příslušnost soudů</h2>
        <p>
          Tyto VPP se řídí francouzským právem. V případě sporu a po pokusu o smírné řešení jsou
          příslušné soudy v obvodu Paříže, nestanoví-li právní předpis jinak.
        </p>
      </section>
    </LegalLayout>
  );
}
