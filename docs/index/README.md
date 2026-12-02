# Website

This website is built using [Docusaurus 3](https://docusaurus.io/), a modern static website generator.

## Workflow

From the repository root directory:

- `pnpm install`
- `pnpm docs:start` - build the packages the site uses and run it locally
- `pnpm docs:build` - build the site into `build/`
- `pnpm docs:typecheck` - type check the site's TypeScript, the examples included, strictly
- `pnpm docs:api` - regenerate the API reference page, `docs/typedoc-hookstate-core.md`, from the core package's source
