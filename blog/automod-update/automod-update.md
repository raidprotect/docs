---
title: "L'AutoMod de RaidProtect est complet (X.Y.0)"
tags: [release]
authors: [zallom]
slug: automod-update
date: 2026-12-31
image: ./assets/rp-automod-update.webp
draft: true
---

{/* Brouillon à sortir quand l'AutoMod est terminé : version, date et sections à vérifier avant publication. */}

import BotIcon from '@site/src/components/BotIcon';

La version X.Y.0, c'est **l'AutoMod Update** : l'AutoMod de RaidProtect est complet. Vos règles sur les messages et sur les noms des membres passent par l'AutoMod de Discord, et **RaidProtect applique lui-même celles qui ne tiennent plus chez Discord**.

![RaidProtect AutoMod Update (X.Y.0) blog post social card](./assets/rp-automod-update.webp)

<!--truncate-->

## <BotIcon name="Filter" />Tout l'AutoMod au même endroit {#everything}

Dans `/settings` > Protection > Automod, chaque filtre a son écran :

- **Images d'arnaque** : les images d'arnaque connues sont supprimées et leur auteur sanctionné.
- **Messages** : vos mots, vos regex et les règles toutes prêtes de RaidProtect (liens, alphabets, zalgo, emojis, mise en forme…), bloqués avant l'envoi.
- **Profils des membres** : les noms en tête de liste, stylisés ou dans un autre alphabet mettent leur auteur en quarantaine.
- **Autres serveurs** et **Extensions de fichiers** : les invitations, transferts, tags et fichiers que vous refusez.
- **Filtres de Discord** : spam de mentions, spam et mots signalés, réglés sans quitter RaidProtect.

Chaque règle est [testée avant l'enregistrement](/docs/features/automod#rules-checks) sur vos exemples et sur des messages ordinaires, et les règles toutes prêtes se mettent à jour seules sur les serveurs Premium.

---

## <BotIcon name="Premium" />Plus de limite de place {#raidprotect-rules}

Discord n'accepte que 6 règles de mots et une seule règle de profil par serveur. Jusqu'ici, une règle qui ne trouvait pas de place n'était pas appliquée.

Sur les serveurs Premium, **RaidProtect applique lui-même les règles que Discord ne peut pas porter** :

- les règles au-delà des places de Discord ;
- les règles qui exemptent un membre précis, ou plus de rôles et de salons que Discord n'en accepte ;
- les regex que le dialecte de Discord ne sait pas lire ;
- les règles de profil qui ont leurs propres exceptions.

Le message est supprimé dès son envoi et la sanction de la règle s'applique, comme si Discord l'avait bloqué. La ligne “**Exécution**” de chaque règle dit qui l'applique : Discord ou RaidProtect.

---

## <BotIcon name="User" />Les noms des membres, corrigés tout seuls {#auto-rename}

Avec le **renommage automatique** (Premium), RaidProtect retire les symboles de tête et les caractères spéciaux du pseudo d'un membre mis en quarantaine pour son nom. La quarantaine est levée aussitôt, sans que le membre ait à faire quoi que ce soit.

Sans Premium, le [rôle de renommage](/docs/features/automod#profile-common) laisse le membre corriger son pseudo lui-même.

---

## <BotIcon name="Block" />Les noms protégés {#impersonation}

{/* À confirmer : l'usurpation est encore coupée partout. Retirer la section si elle ne sort pas avec cette version. */}

Un faux compte prend le nom d'un membre du staff ou de votre marque pour arnaquer vos membres en MP. La règle **Noms protégés** met en quarantaine les noms qui imitent ceux que vous protégez, même déguisés : chiffres et symboles à la place des lettres, lettres cyrilliques ou grecques, accents, majuscules.

- Écrivez les noms à protéger, ou choisissez un rôle : les noms de ses membres suivent les arrivées et les départs.
- Les membres du rôle choisi sont exemptés d'office.

---

## <BotIcon name="Success" />Les listes de Discord, sans faux positifs {#allowed-words}

Les listes de mots signalés de Discord bloquent parfois des mots ordinaires dans votre langue, comme « retard » en français. RaidProtect tient des **listes de mots autorisés par langue**, cochées par défaut pour les serveurs de cette langue.

Les [mots les plus bloqués](/docs/features/automod#discord-words) (Premium) montrent les 20 mots qui ont bloqué le plus de messages ces 30 derniers jours, à autoriser en un clic.

---

Retrouvez tout le détail sur la page [Automod](/docs/features/automod) de la documentation.
