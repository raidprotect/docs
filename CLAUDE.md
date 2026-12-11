# RaidProtect Docs — Claude Code conventions

Site public de RaidProtect (Docusaurus 3) : documentation du bot, glossaire (`/learn`), offres, blog, pages
légales. Gestionnaire de paquets : **pnpm**. Le README décrit les commandes et la sortie d'une version ; ce
fichier dit comment travailler ici.

## Ce dépôt est public

Rien de privé n'y entre, ni dans une page, ni dans un commit, un nom de branche, une PR ou ses commentaires :
pas de clé d'expérience du bot, pas de nom de fonctionnalité non annoncée, pas d'outil interne. Une
fonctionnalité du bot derrière une expérience n'est documentée que si elle est publique (environnements
`alpha` ou `beta`, ou stade `ROLLOUT` / `LAUNCHED`).

## Le bot est la source

La doc décrit ce que fait `raidprotect/bot`, jamais l'inverse : une commande, une option ou une limite
gratuit/premium se vérifie dans le code du bot avant de s'écrire ici. Les issues vivent dans
`raidprotect/bot` avec le label `repo:docs` ; une PR d'ici les ferme avec `Closes raidprotect/bot#<n>`.

## Versions

- `docs/` est la version `current`, servie sous `/docs/beta` : elle décrit la branche `develop` du bot.
- `versioned_docs/version-<x.y.z>/` sont les versions sorties : **ne jamais y toucher**, sauf pour la
  sortie d'une version (checklist du README).
- Seules `current` et la dernière version stable sont construites (`onlyIncludeVersions`).
- `docs/edit.mdx` et `versioned_docs/*/edit.mdx` sont générés et ignorés par git.

## Langues

Le français est la source : `docs/` s'écrit d'abord, seul. Les dix autres langues (`en`, `de`, `es`, `pt`,
`it`, `tr`, `vi`, `ja`, `zh-CN`, `zh-TW`) vivent dans `i18n/<langue>/docusaurus-plugin-content-docs/current/`
et se traduisent ensuite, une passe par langue. Une traduction garde intacts le front matter (hors `title`
et `description`), les liens, les ancres `{#id}`, les composants MDX et les blocs de code.

## Écrire une page

- Vouvoiement, « nous » pour RaidProtect. Les titres de section portent une ancre explicite (`{#working}`) :
  la garder quand le titre change, des liens pointent dessus.
- Liens internes relatifs entre pages de doc (`../setup.md`), absolus vers le glossaire (`/learn/…`).
- Les aperçus Discord sont des composants (`src/components/DiscordMessage/mockups/`), pas des captures :
  un écran du bot qui change se corrige dans son mockup.

## Branches, commits, PR

- Pas de `develop` : base et cible `master`. PR en draft, jamais de merge.
- Branches `<type>(PascalCase)` : `docs(Stable3711)`, `feat(AdventDay9Docs)`. La corvée de doc de
  l'autopilot du bot utilise `docs/beta-<AAAA-MM-JJ>`.
- Commits d'une ligne, en anglais, `<type>(<zone>): <description>` ; types `docs` (contenu), `feat` et
  `fix` (site), `chore`.

## Vérifier

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm docusaurus build --locale fr      # puis les langues touchées ; un lien cassé fait échouer le build
```

Passer par `docusaurus build` et non par `pnpm build -- --locale fr` : le script `build` enchaîne plusieurs
commandes, l'option y atterrit sur la dernière et toutes les langues sont construites.
