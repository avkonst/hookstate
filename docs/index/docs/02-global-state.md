---
id: global-state
title: Global state
sidebar_label: Global state
---

import { PreviewSample } from '../src/PreviewSample'

## Creating and using global state

Create the state and use it within and outside a React component. Few lines of code. No boilerplate!

<PreviewSample example="global-getting-started" />

The state is created by [hookstate](typedoc-hookstate-core#hookstate). The first argument is the initial state value. The result value is an instance of [State](typedoc-hookstate-core#state),
which **can be** used directly to get and set the state value outside a React component.

When you need to use the state in a functional React component,
pass the created state to [useHookstate](typedoc-hookstate-core#usehookstate) function
and use the returned result in the component's logic.
The returned result is an instance of [State](typedoc-hookstate-core#state) too,
which **must be** used within a React component (during rendering
or in effects) and/or it's children components.

Read more about [hookstate](typedoc-hookstate-core#hookstate) and [useHookstate](typedoc-hookstate-core#usehookstate) in the [API reference](typedoc-hookstate-core).

## Global state and hot module replacement

With hot module replacement (HMR), for example in Vite or Next.js, saving a file runs its module again. A module that creates a global state with `hookstate` at its top level then creates a new state, with the initial value, and the components using the state switch to it. So the state looks reset after saving that module, or a module the update runs again: React Fast Refresh updates a module in place only if it exports nothing but components, and otherwise runs it again.

To keep global states while you edit components, create them in modules of their own, which export no components.

To keep a state even while you edit its own module, reuse the state from the module's previous run. With Vite:

```tsx
import { hookstate, State } from '@hookstate/core';

interface Settings { theme: string }

export const settings: State<Settings> =
    import.meta.hot?.data.settings ?? hookstate<Settings>({ theme: 'light' });

if (import.meta.hot) {
    import.meta.hot.data.settings = settings;
}
```

The state keeps its value across edits. A change to its initial value takes effect after a full page reload.
