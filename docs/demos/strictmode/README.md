# Strict mode and performance application demo

Frequent state updates demo. 10K cells table updating 1 cell every millisecond(*).

* - results maybe different depending on a machine performance

## Workflow

From the repository root directory:

- `pnpm install`
- `pnpm --filter "@hookstate/strictmode^..." run build` - build the packages it uses, once
- `pnpm --filter @hookstate/strictmode start` - slow performance demo, for debugging only
- `pnpm --filter @hookstate/strictmode build` - build in release mode
- `pnpm --filter @hookstate/strictmode preview` - open the release build in a browser and see it running

## Screenshot

![frequent state updates](hookstate-performance-demo.png "Hookstate frequent state updates demo")
