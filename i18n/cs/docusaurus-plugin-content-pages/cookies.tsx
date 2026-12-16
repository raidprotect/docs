import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Zásady používání cookies"
      lastUpdated="Poslední aktualizace: 1. února 2025"
      description="Zjistěte, jak RaidProtect chrání vaše soukromí tím, že nepoužívá cookies, a zajišťuje tak bezpečné a soukromé procházení. Přečtěte si naše zásady.">
      <section>
        <p>
          Ve společnosti RaidProtect se zavazujeme chránit soukromí a údaje našich uživatelů. V rámci
          tohoto závazku vás informujeme o našich zásadách týkajících se používání cookies na našem
          webu.
        </p>
      </section>
      <section>
        <h2>1. Používání cookies</h2>
        <p>
          Chceme být transparentní, pokud jde o technologie, které používáme. Proto vás informujeme,
          že náš web <strong>nepoužívá cookies</strong>. Cookies jsou malé textové soubory, které
          mohou weby využívat k tomu, aby byl pohyb po nich pro uživatele efektivnější. Abychom však
          co nejvíce chránili důvěrnost údajů našich uživatelů, rozhodli jsme se je na naší platformě
          nepoužívat.
        </p>
      </section>
      <section>
        <h2>2. Co to znamená pro vás?</h2>
        <p>
          Nepoužívání cookies znamená, že můžete náš web procházet, aniž by se jakékoli informace o
          vaší návštěvě zaznamenávaly nebo analyzovaly. Cílem tohoto přístupu je zajistit všem našim
          uživatelům soukromé a bezpečné procházení.
        </p>
      </section>
      <section>
        <h2>3. Jak chráníme vaše soukromí?</h2>
        <p>
          Kromě zásady nepoužívat cookies přijímáme další opatření na ochranu vašeho soukromí a
          vašich osobních údajů. Důsledně dodržujeme platné zákony a předpisy o ochraně údajů a
          uplatňujeme špičkové postupy v oblasti zabezpečení informací, abychom předešli jakémukoli
          neoprávněnému přístupu k vašim osobním údajům, jejich změně, zveřejnění nebo zničení.
        </p>
      </section>
      <section>
        <h2>4. Změny zásad používání cookies</h2>
        <p>
          Vyhrazujeme si právo tyto zásady používání cookies kdykoli změnit. Každá změna nabude
          účinnosti okamžitě po zveřejnění na našem webu. Doporučujeme vám tuto stránku pravidelně
          navštěvovat, abyste byli informováni o našich zásadách týkajících se cookies.
        </p>
      </section>
      <section>
        <h2>5. Kontakt</h2>
        <p>
          Pokud máte dotazy nebo obavy ohledně našich zásad používání cookies či způsobu, jakým
          chráníme vaše osobní údaje, neváhejte nás kontaktovat na adrese{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
