# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Capgo live updates

The Android app checks for updates on the `production` channel and applies them
when the app moves to the background. Live updates can change bundled
JavaScript, HTML, and CSS only; native plugin or permission changes still
require a new Android release. The About screen discloses live updates and
shows the installed app and bundle versions.

Before publishing updates, register `com.alfataawaa.mobile` in Capgo, create a
`production` channel, and complete Capgo CLI setup. From this directory, build
and upload the web bundle with:

```bash
npm run build
npx @capgo/cli@latest bundle upload --channel=production
```

Keep the Capgo API key out of source control. Test updates on a separate
channel before publishing them to `production`.
