---
title: "Activează Comunitatea pe un server Discord"
sidebar_label: Activează Comunitatea
description: "Activează Comunitatea pe serverul tău Discord în patru pași, ca să deblochezi blocarea mesajelor private și blocarea invitațiilor din RaidProtect."
keywords: ["server de comunitate", "activare comunitate", "community", "server community"]
---

Comunitatea este un mod Discord care deblochează setări de securitate suplimentare pe serverul tău. Unele protecții RaidProtect se bazează pe ea. Acest ghid îți arată cum să o activezi.

Comunitatea este necesară pentru:
- [Blocarea mesajelor private](../features/dm-lock.mdx);
- [modul anti-raid](../features/raid-mode.md) și [Join Lock](../features/join-lock.mdx), **doar** cu acțiunea în timpul raidului „**Blochează invitațiile**” (setarea implicită).

[Captcha](../features/captcha.md) și celelalte acțiuni ale modului anti-raid („**Exclude noii sosiți**”, „**Trimite la captcha**”, „**Captcha înghețat în timpul raidului**”) funcționează fără Comunitate.

## <BotIcon name="ServerOwner" />Înainte să începi {#requirement}

Trebuie să fii administrator al serverului Discord.

## <BotIcon name="Succeed" />Activează Comunitatea {#steps}

1. **Deschide setările serverului tău.** Apasă numele serverului din stânga sus, apoi „**Setări server**”.

2. **Deschide fila „Activează comunitatea”**, în bara laterală, apoi apasă „**Începe**”. Dacă fila se numește „**Prezentare generală a comunității**”, Comunitatea este deja activată: nu ai nimic de făcut.

   ![Captură de ecran a activării Comunității Discord](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Urmează asistentul Discord**:
   - activează verificarea prin e-mail pentru toți membrii;
   - activează filtrul pentru conținut explicit;
   - alege un canal de reguli și un canal de anunțuri;
   - acceptă ghidul de utilizare al serverelor de comunitate.

4. **Apasă „Finalizează configurarea”.** Insigna „Comunitate” apare apoi pe serverul tău.

## <BotIcon name="Settings" />Activează protecțiile RaidProtect {#use}

Comunitatea este activă? Reglează acum protecțiile care aveau nevoie de ea, cu [comanda `/settings`](../setup.md#settings):

- **[Blocarea mesajelor private](../features/dm-lock.mdx)**: <SettingsPath to={['Protecție', 'Blocarea mesajelor private']} />, butonul „**Modifică**”.
- **[Modul raid](../features/raid-mode.md#config)**: <SettingsPath to={['Sosiri', 'Auto RaidMode']} />, butonul „**Configurează**”.

Dacă un chenar îți cerea să activezi Comunitatea, apasă „**Reîmprospătează**”: dispare odată ce Comunitatea este activată.

## Întrebări frecvente {#faq}

### Face activarea Comunității serverul Discord public?

Nu. Discord precizează asta pe pagina de activare: Comunitatea nu face serverul tău vizibil în căutările din Descoperirea serverelor.

### Pot folosi RaidProtect fără să activez Comunitatea?

Da. [Captcha](../features/captcha.md) funcționează fără ea, iar [modul raid](../features/raid-mode.md#action) la fel, dacă alegi altă acțiune decât „**Blochează invitațiile**”. [Blocarea mesajelor private](../features/dm-lock.mdx) cere însă mereu Comunitatea.
