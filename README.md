# RaidProtect Docs

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ npm i
```

### Local Development

```
$ npm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ npm build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Use translation

```
$ npm run write-translations -- --locale <locale>
```

This command regenerates translation files in `i18n/<locale>` directory.

### Release

The documentation has a single version, in `docs/`, served at `/docs`. For each release:

1. Update the pages in `docs/`, then add the section to `docs/changelog.mdx`.
2. Translate them in `i18n/<locale>/docusaurus-plugin-content-docs/current/`.
3. Build every locale to catch broken links: `npm run build`.

Old `/docs/beta/...` addresses redirect to `/docs/...` (`@docusaurus/plugin-client-redirects`).
