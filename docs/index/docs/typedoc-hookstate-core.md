---
id: typedoc-hookstate-core
title: API @hookstate/core
---

## Interfaces

### Configuration

Defined in: [index.ts:2100](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2100)

A type of an argument of the configure function

#### Properties

##### interceptDependencyListsMode

> **interceptDependencyListsMode**: `"always"` \| `"development"` \| `"never"`

Defined in: [index.ts:2114](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2114)

By default Hookstate intercepts calls to useEffect, useMemo and
other functions where a dependency lists are used as arguments.
This allows these hook functions to have Hookstate State objects
in dependency lists and everything to work as 'expected'.

It is possible to opt-out from this mode, configuring the option to never.

Alternatively, it is possible to set it to intercept only during development,
which will raise HOOKSTATE-100 error whenever Hookstate State is used in a dependency list of standard React hook function.
This error can be fixed by replacing standard React hooks by Hookstate provided hooks,
for example useEffect by useHookstateEffect

##### isDevelopmentMode

> **isDevelopmentMode**: `boolean`

Defined in: [index.ts:2121](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2121)

Defines is Hookstate is running in a development mode.
Development mode enables additional checking and HMR support.
By default, it detects if process.env.NODE_ENV is set to 'development'.
It might not work in all environments and so expected to be provided by an application explicitly.

##### promiseDetector

> **promiseDetector**: (`p`) => `boolean`

Defined in: [index.ts:2127](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2127)

A callback which allows Hookstate to detect if a provided variable is a promise or not.
This allows to enable Hookstate working in Angular environment when Promises are wrapped by zone.js,
which breaks standard promise resolution / detection convention.

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `p` | `any` |

###### Returns

`boolean`

***

### Extension

Defined in: [index.ts:372](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L372)

For extension developers only.
Set of callbacks, an extension may subscribe to.

[Learn more...](https://hookstate.js.org/docs/writing-extension)

The callbacks are methods, not function properties, so that an extension
with methods of its own can be passed where any extension is accepted,
`ExtensionFactory<S, I, StateExtensionUnknown>`, also under TypeScript's
`strictFunctionTypes`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-s"></a> `S` |
| <a id="type-parameter-i"></a> `I` |
| <a id="type-parameter-e"></a> `E` |

#### Methods

##### onCreate()?

> `optional` **onCreate**(`state`, `extensionsCallbacks`): \{ readonly \[K in string \| number \| symbol\]: (state: State\<any, E & I\>) =\> E\[K\] \}

Defined in: [index.ts:373](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L373)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `state` | [`State`](#state)\<`S`, \{ \}\> |
| `extensionsCallbacks` | \{ \[K in string \| number \| symbol\]: (i: State\<any, E & I\>) =\> I\[K\] \} |

###### Returns

\{ readonly \[K in string \| number \| symbol\]: (state: State\<any, E & I\>) =\> E\[K\] \}

##### onDestroy()?

> `optional` **onDestroy**(`state`): `void`

Defined in: [index.ts:388](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L388)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `state` | [`State`](#state)\<`S`, `E` & `I`\> |

###### Returns

`void`

##### onInit()?

> `optional` **onInit**(`state`, `extensionsCallbacks`): `void`

Defined in: [index.ts:379](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L379)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `state` | [`State`](#state)\<`S`, `E` & `I`\> |
| `extensionsCallbacks` | \{ \[K in string \| number \| symbol\]: (i: State\<any, E & I\>) =\> (E & I)\[K\] \} |

###### Returns

`void`

##### onPremerge()?

> `optional` **onPremerge**(`state`, `value`, `rootState`): `void`

Defined in: [index.ts:386](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L386)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `state` | [`State`](#state)\<`any`, `E` & `I`\> |
| `value` | `any` |
| `rootState` | [`State`](#state)\<`any`, `E` & `I`\> |

###### Returns

`void`

##### onPreset()?

> `optional` **onPreset**(`state`, `value`, `rootState`): `void`

Defined in: [index.ts:385](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L385)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `state` | [`State`](#state)\<`any`, `E` & `I`\> |
| `value` | `any` |
| `rootState` | [`State`](#state)\<`any`, `E` & `I`\> |

###### Returns

`void`

##### onSet()?

> `optional` **onSet**(`state`, `descriptor`, `rootState`): `void`

Defined in: [index.ts:387](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L387)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `state` | [`State`](#state)\<`any`, `E` & `I`\> |
| `descriptor` | `SetActionDescriptor` |
| `rootState` | [`State`](#state)\<`any`, `E` & `I`\> |

###### Returns

`void`

***

### StateMethods

Defined in: [index.ts:103](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L103)

An interface to manage a state in Hookstate.

#### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s-1"></a> `S` | Type of a value of a state |
| <a id="type-parameter-e-1"></a> `E` | - |

#### Properties

##### error

> `readonly` **error**: `any`

Defined in: [index.ts:166](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L166)

If a state was set to a promise and the promise was rejected,
this property will return the error captured from the promise rejection

##### keys

> `readonly` **keys**: [`InferStateKeysType`](#inferstatekeystype)\<`S`\>

Defined in: [index.ts:126](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L126)

Return the keys of nested states.
For a given state of [State](#state) type,
`state.keys` will be structurally equal to Object.keys(state),
with two minor difference:
1. if `state.value` is an array, the returned result will be
an array of numbers, not strings like with `Object.keys`.
2. if `state.value` is not an object, the returned result will be undefined.

##### ornull

> **ornull**: [`InferStateOrnullType`](#inferstateornulltype)\<`S`, `E`\>

Defined in: [index.ts:238](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L238)

If state value is null or undefined, returns state value.
Otherwise, it returns this state instance but
with null and undefined removed from the type parameter.

[Learn more...](https://hookstate.js.org/docs/nullable-state)

##### path

> `readonly` **path**: [`Path`](#path-1)

Defined in: [index.ts:115](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L115)

'Javascript' object 'path' to an element relative to the root object
in the state. For example:

```tsx
const state = useHookstate([{ name: 'First Task' }])
state.path IS []
state[0].path IS [0]
state.[0].name.path IS [0, 'name']
```

##### promise

> `readonly` **promise**: `Promise`\<[`State`](#state)\<`S`, `E`\>\> \| `undefined`

Defined in: [index.ts:160](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L160)

If the State is promised, this will be a defined promise
which an application can use to subscribe to with 'then' callback.

##### promised

> `readonly` **promised**: `boolean`

Defined in: [index.ts:154](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L154)

True if state value is not yet available (eg. equal to a promise)

##### value

> `readonly` **value**: [`Immutable`](#immutable)\<`S`\>

Defined in: [index.ts:149](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L149)

Unwraps and returns the underlying state value referred by
[path](#path) of this state instance.

It returns the same result as [State.get](#get) method.

This property is more useful than [get](#get) method for the cases,
when a value may hold null or undefined values.
Typescript compiler does not handle elimination of undefined with get(),
like in the following examples, but value does:

```tsx
const state = useHookstate<number | undefined>(0)
const myvalue: number = state.value
     ? state.value + 1
     : 0; // <-- compiles
const myvalue: number = state.get()
     ? state.get() + 1
     : 0; // <-- does not compile
```

#### Methods

##### get()

###### Call Signature

> **get**(`options`): `S`

Defined in: [index.ts:187](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L187)

Unwraps and returns the underlying state value referred by
[path](#path) of this state instance.

It returns the same result as [State.value](#value) method.

If the additional option `noproxy` is set, the method will return
the original data object without wrapping it by proxy.
All properties of the object will be marked as used and on change will trigger the rerender.
With `noproxy: true`, the returned type is the state's own type `S`,
not `Immutable<S>`, so the object can be passed where `S` is expected.
It is still the state's data: change it with `set` or `merge`, never in place.

If the additional option `stealth` is set, the method will not mark
the object as used and it will not trigger the rerender if it is changed.
It might be helpful to use it during debugging, for example:
`console.log(state.get({ stealth: true }))`.
If you use it, make sure you know what you are doing.

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | \{ `noproxy`: `true`; `stealth?`: `boolean`; \} |
| `options.noproxy` | `true` |
| `options.stealth?` | `boolean` |

###### Returns

`S`

###### Call Signature

> **get**(`options?`): [`Immutable`](#immutable)\<`S`\>

Defined in: [index.ts:188](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L188)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | \{ `noproxy?`: `boolean`; `stealth?`: `boolean`; \} |
| `options.noproxy?` | `boolean` |
| `options.stealth?` | `boolean` |

###### Returns

[`Immutable`](#immutable)\<`S`\>

##### merge()

> **merge**(`newValue`): `void`

Defined in: [index.ts:217](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L217)

Similarly to [set](#set) method updates state value.

- If current state value is an object, it does partial update for the object.
- If state value is an array and the argument is an array too,
it concatenates the current value with the value of the argument and sets it to the state.
- If state value is an array and the `merge` argument is an object,
it does partial update for the current array value.
- If current state value is a string, it concatenates the current state
value with the argument converted to string and sets the result to the state.

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `newValue` | [`SetPartialStateAction`](#setpartialstateaction)\<`S`\> |

###### Returns

`void`

##### nested()

> **nested**\<`K`\>(`key`): [`State`](#state)\<`S`\[`K`\], `E`\>

Defined in: [index.ts:229](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L229)

Returns nested state by key.
`state.nested('myprop')` returns the same as `state.myprop` or `state['myprop']`,
but also works for properties, which names collide with names of state methods.

[Learn more about nested states...](https://hookstate.js.org/docs/nested-state)

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-k"></a> `K` *extends* `string` \| `number` |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `key` | `K` | child property name or index. Symbol keys are not nested states: they stay on the value, where extensions keep hidden data. |

###### Returns

[`State`](#state)\<`S`\[`K`\], `E`\>

##### set()

> **set**(`newValue`): `void`

Defined in: [index.ts:204](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L204)

Sets new value for a state.
If `this.path === []`,
it is similar to the `setState` variable returned by `React.useState` hook.
If `this.path !== []`, it sets only the segment of the state value, pointed out by the path.
Unlike [merge](#merge) method, this method will not accept partial updates.
Partial updates can be also done by walking the nested states and setting those.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `newValue` | [`SetStateAction`](#setstateaction)\<`S`\> | new value to set to a state. It can be a value, a promise resolving to a value (only if [this.path](#path) is `[]`), or a function returning one of these. The function receives the current state value as an argument. |

###### Returns

`void`

## Type Aliases

### ExtensionFactory

> **ExtensionFactory**\<`S`, `I`, `E`\> = (`typemarker?`) => [`Extension`](#extension)\<`S`, `I`, `E`\>

Defined in: [index.ts:391](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L391)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-s-2"></a> `S` |
| <a id="type-parameter-i-1"></a> `I` |
| <a id="type-parameter-e-2"></a> `E` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `typemarker?` | `__State`\<`S`, `I`\> |

#### Returns

[`Extension`](#extension)\<`S`, `I`, `E`\>

***

### Immutable

> **Immutable**\<`T`\> = `T` *extends* [`ImmutablePrimitive`](#immutableprimitive) ? `T` : `T` *extends* infer U[] ? [`ImmutableArray`](#immutablearray)\<`U`\> : `T` *extends* `Map`\<infer K, infer V\> ? [`ImmutableMap`](#immutablemap)\<`K`, `V`\> : `T` *extends* `Set`\<infer M\> ? [`ImmutableSet`](#immutableset)\<`M`\> : [`ImmutableObject`](#immutableobject)\<`T`\>

Defined in: [index.ts:87](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L87)

Makes a value deep readonly

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

***

### ImmutableArray

> **ImmutableArray**\<`T`\> = `ReadonlyArray`\<[`Immutable`](#immutable)\<`T`\>\>

Defined in: [index.ts:93](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L93)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> `T` |

***

### ImmutableMap

> **ImmutableMap**\<`K`, `V`\> = `ReadonlyMap`\<[`Immutable`](#immutable)\<`K`\>, [`Immutable`](#immutable)\<`V`\>\>

Defined in: [index.ts:94](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L94)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-k-1"></a> `K` |
| <a id="type-parameter-v"></a> `V` |

***

### ImmutableObject

> **ImmutableObject**\<`T`\> = `{ readonly [K in keyof T]: Immutable<T[K]> }`

Defined in: [index.ts:96](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L96)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-2"></a> `T` |

***

### ImmutablePrimitive

> **ImmutablePrimitive** = `undefined` \| `null` \| `boolean` \| `string` \| `number` \| `Function`

Defined in: [index.ts:92](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L92)

***

### ImmutableSet

> **ImmutableSet**\<`T`\> = `ReadonlySet`\<[`Immutable`](#immutable)\<`T`\>\>

Defined in: [index.ts:95](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L95)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-3"></a> `T` |

***

### InferKeysOfType

> **InferKeysOfType**\<`T`, `U`, `B`\> = `{ [P in keyof T]: 0 extends 1 & T[P] ? never : B extends true ? T[P] extends U ? U extends T[P] ? P : never : never : T[P] extends U ? P : never }`\[keyof `T`\]

Defined in: [index.ts:247](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L247)

Returns an interface stripped of all keys that don't resolve to U, defaulting 
to a non-strict comparison of T[key] extends U. Setting B to true performs
a strict type comparison of T[key] extends U & U extends T[key].
Keys typed `any` are stripped too: `any` does not resolve to any type in particular.

#### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-t-4"></a> `T` | - |
| <a id="type-parameter-u"></a> `U` | - |
| <a id="type-parameter-b"></a> `B` | `false` |

***

### InferReturnType

> **InferReturnType**\<`V`\> = `V` *extends* (...`args`) => infer R ? [`InferReturnType`](#inferreturntype)\<`R`\> : `V`

Defined in: [index.ts:292](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L292)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-v-1"></a> `V` |

***

### InferStateExtensionType

> **InferStateExtensionType**\<`V`\> = [`InferReturnType`](#inferreturntype)\<`V`\> *extends* `__State`\<infer \_, infer E\> ? `E` : [`InferReturnType`](#inferreturntype)\<`V`\> *extends* [`Extension`](#extension)\<infer \_, infer \_, infer E\> ? `E` : `V`

Defined in: [index.ts:288](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L288)

A routine which allows to extract extension methods / properties type of a state.
Useful for extension developers.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-v-2"></a> `V` |

***

### InferStateKeysType

> **InferStateKeysType**\<`S`\> = `S` *extends* `ReadonlyArray`\<infer \_\> ? `ReadonlyArray`\<`number`\> : `S` *extends* `null` ? `undefined` : `S` *extends* `object` ? `ReadonlyArray`\<`string`\> : `undefined`

Defined in: [index.ts:69](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L69)

Return type of [State.keys](#keys).

#### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s-3"></a> `S` | Type of a value of a state |

***

### InferStateOrnullType

> **InferStateOrnullType**\<`S`, `E`\> = `S` *extends* `undefined` ? `undefined` : `S` *extends* `null` ? `null` : [`State`](#state)\<`S`, `E`\>

Defined in: [index.ts:80](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L80)

Return type of [State.ornull](#ornull).

#### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s-4"></a> `S` | Type of a value of a state |
| <a id="type-parameter-e-3"></a> `E` | - |

***

### InferStateValueType

> **InferStateValueType**\<`V`\> = [`InferReturnType`](#inferreturntype)\<`V`\> *extends* `__State`\<infer S, infer \_\> ? `S` : `V`

Defined in: [index.ts:283](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L283)

A routine which allows to extract value type of a state. Useful for extension developers.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-v-3"></a> `V` |

***

### Path

> **Path** = `ReadonlyArray`\<`string` \| `number`\>

Defined in: [index.ts:29](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L29)

'JSON path' from root of a state object to a nested property.
Return type of [StateMethod.path](#path).

For example, an object `{ a: [{ b: 1 }, { 1000: 'value' }, '3rd'] }`,
has got the following paths pointing to existing properties:

- `[]`
- `['a']`
- `['a', 0]`
- `['a', 0, 'b']`
- `['a', 1]`
- `['a', 1, 1000]`
- `['a', 2]`

***

### SetInitialStateAction

> **SetInitialStateAction**\<`S`\> = `S` \| `Promise`\<`S`\> \| (() => `S` \| `Promise`\<`S`\>)

Defined in: [index.ts:54](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L54)

Type of an argument of [hookstate](#hookstate) and [useHookstate](#usehookstate).

#### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s-5"></a> `S` | Type of a value of a state |

***

### SetPartialStateAction

> **SetPartialStateAction**\<`S`\> = `S` *extends* `ReadonlyArray`\<infer U\> ? `ReadonlyArray`\<`U` \| [`Immutable`](#immutable)\<`U`\>\> \| `Record`\<`number`, `U` \| [`Immutable`](#immutable)\<`U`\>\> \| ((`prevValue`) => `ReadonlyArray`\<`U` \| [`Immutable`](#immutable)\<`U`\>\> \| `Record`\<`number`, `U` \| [`Immutable`](#immutable)\<`U`\>\>) : `S` *extends* `object` \| `string` ? `Partial`\<`S` \| [`Immutable`](#immutable)\<`S`\>\> \| ((`prevValue`) => `Partial`\<`S` \| [`Immutable`](#immutable)\<`S`\>\>) : `S` \| [`Immutable`](#immutable)\<`S`\> \| ((`prevState`) => `S` \| [`Immutable`](#immutable)\<`S`\>)

Defined in: [index.ts:43](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L43)

Type of an argument of [State.merge](#merge).

#### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s-6"></a> `S` | Type of a value of a state |

***

### SetStateAction

> **SetStateAction**\<`S`\> = `S` \| [`Immutable`](#immutable)\<`S`\> \| `Promise`\<`S` \| [`Immutable`](#immutable)\<`S`\>\> \| ((`prevState`) => `S` \| [`Immutable`](#immutable)\<`S`\> \| `Promise`\<`S` \| [`Immutable`](#immutable)\<`S`\>\>)

Defined in: [index.ts:36](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L36)

Type of an argument of [State.set](#set).

#### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s-7"></a> `S` | Type of a value of a state |

***

### State

> **State**\<`S`, `E`\> = `__State`\<`S`, `E`\> & [`StateMethods`](#statemethods)\<`S`, `E`\> & `E` & (`S` *extends* `ReadonlyArray`\<infer U\> ? `ReadonlyArray`\<[`State`](#state)\<`U`, `E`\>\> : `S` *extends* `object` ? `Omit`\<`{ readonly [K in Exclude<keyof Required<S>, symbol>]: State<S[K], E> }`, keyof [`StateMethods`](#statemethods)\<`S`, `E`\> \| [`InferKeysOfType`](#inferkeysoftype)\<`S`, `Function`\> \| keyof `E`\> : `object`)

Defined in: [index.ts:303](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L303)

Type of a result of [hookstate](#hookstate) and [useHookstate](#usehookstate) functions

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-s-8"></a> `S` | - | Type of a value of a state [Learn more about global states...](https://hookstate.js.org/docs/global-state) [Learn more about local states...](https://hookstate.js.org/docs/local-state) [Learn more about nested states...](https://hookstate.js.org/docs/nested-state) |
| <a id="type-parameter-e-4"></a> `E` | `object` | - |

## Variables

### none

> `const` **none**: `any`

Defined in: [index.ts:62](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L62)

Special symbol which might be used to delete properties
from an object calling [State.set](#set) or [State.merge](#merge).

[Learn more...](https://hookstate.js.org/docs/nested-state#deleting-existing-element)

## Functions

### configure()

> **configure**(`config`): `void`

Defined in: [index.ts:2144](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2144)

Configures Hookstate behavior globally. This is for special cases only, when default
heuristics fail to work in a specific environment.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `config` | `Partial`\<[`Configuration`](#configuration)\> | - |

#### Returns

`void`

***

### destroy()

> **destroy**\<`S`, `E`\>(`state`): `void`

Defined in: [index.ts:445](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L445)

A method to destroy a global state and resources allocated by the extensions

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-s-9"></a> `S` |
| <a id="type-parameter-e-5"></a> `E` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `state` | `__State`\<`S`, `E`\> |

#### Returns

`void`

***

### extend()

> **extend**\<`S`, `E`, `E1`, `E2`, `E3`, `E4`, `E5`\>(`e1?`, `e2?`, `e3?`, `e4?`, `e5?`): [`ExtensionFactory`](#extensionfactory)\<`S`, `E`, `E5` & `E4` & `E3` & `E2` & `E1`\>

Defined in: [index.ts:467](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L467)

A function combines multiple extensions into one extension and returns it
Browse an example [here](https://hookstate.js.org/docs/extensions-snapshotable)

#### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-s-10"></a> `S` | - |
| <a id="type-parameter-e-6"></a> `E` | - |
| <a id="type-parameter-e1"></a> `E1` *extends* `object` | `object` |
| <a id="type-parameter-e2"></a> `E2` *extends* `object` | `object` |
| <a id="type-parameter-e3"></a> `E3` *extends* `object` | `object` |
| <a id="type-parameter-e4"></a> `E4` *extends* `object` | `object` |
| <a id="type-parameter-e5"></a> `E5` *extends* `object` | `object` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `e1?` | [`ExtensionFactory`](#extensionfactory)\<`S`, `E`, `E1`\> |
| `e2?` | [`ExtensionFactory`](#extensionfactory)\<`S`, `E1` & `E`, `E2`\> |
| `e3?` | [`ExtensionFactory`](#extensionfactory)\<`S`, `E2` & `E1` & `E`, `E3`\> |
| `e4?` | [`ExtensionFactory`](#extensionfactory)\<`S`, `E3` & `E2` & `E1` & `E`, `E4`\> |
| `e5?` | [`ExtensionFactory`](#extensionfactory)\<`S`, `E4` & `E3` & `E2` & `E1` & `E`, `E5`\> |

#### Returns

[`ExtensionFactory`](#extensionfactory)\<`S`, `E`, `E5` & `E4` & `E3` & `E2` & `E1`\>

***

### hookstate()

#### Call Signature

> **hookstate**\<`S`, `E`\>(`source`, `extension?`): `never`

Defined in: [index.ts:393](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L393)

##### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-s-11"></a> `S` | - |
| <a id="type-parameter-e-7"></a> `E` | `object` |

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `source` | `__State`\<`S`, `E`\> |
| `extension?` | [`ExtensionFactory`](#extensionfactory)\<`S`, `E`, `any`\> |

##### Returns

`never`

#### Call Signature

> **hookstate**\<`S`, `E`\>(`initial`, `extension?`): [`State`](#state)\<`S`, `E`\>

Defined in: [index.ts:428](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L428)

Creates new state and returns it.

You can create as many global states as you need.

When you the state is not needed anymore,
it should be destroyed by calling
`destroy()` function.
This is necessary for some extensions,
which allocate native resources,
like subscription to databases, broadcast channels, etc.
In most cases, a global state is used during
whole life time of an application and would not require
destruction. However, if you have got, for example,
a catalog of dynamically created and destroyed global states,
the states should be destroyed as advised above.

##### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-s-12"></a> `S` | - | Type of a value of the state |
| <a id="type-parameter-e-8"></a> `E` *extends* `object` | `object` | - |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `initial` | [`SetInitialStateAction`](#setinitialstateaction)\<`S`\> | Initial value of the state. It can be a value OR a promise, which asynchronously resolves to a value, OR a function returning a value or a promise. |
| `extension?` | [`ExtensionFactory`](#extensionfactory)\<`S`, \{ \}, `E`\> | - |

##### Returns

[`State`](#state)\<`S`, `E`\>

[State](#state) instance,
which can be used directly to get and set state value
outside of React components.
When you need to use the state in a functional `React` component,
pass the created state to [useHookstate](#usehookstate) function and
use the returned result in the component's logic.

***

### hookstateMemo()

> **hookstateMemo**\<`T`\>(`Component`, `propsAreEqual?`): `MemoExoticComponent`\<`T`\>

Defined in: [index.ts:2263](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2263)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-5"></a> `T` *extends* `ComponentType`\<`any`\> |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `Component` | `T` |
| `propsAreEqual?` | (`prevProps`, `nextProps`) => `boolean` |

#### Returns

`MemoExoticComponent`\<`T`\>

***

### isHookstate()

> **isHookstate**(`v`): `boolean`

Defined in: [index.ts:452](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L452)

A method to check if a variable is an instance of Hookstate State

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `v` | `any` |

#### Returns

`boolean`

***

### isHookstateValue()

> **isHookstateValue**(`v`): `boolean`

Defined in: [index.ts:459](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L459)

A method to check if a variable is an instance of traced (wrapped in a proxy) Hookstate Value

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `v` | `any` |

#### Returns

`boolean`

***

### StateFragment()

#### Call Signature

> **StateFragment**\<`S`, `E`\>(`props`): `never`

Defined in: [index.ts:851](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L851)

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-s-13"></a> `S` |
| <a id="type-parameter-e-9"></a> `E` *extends* `object` |

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `props` | \{ `children`: (`state`) => `ReactElement`; `extension`: [`ExtensionFactory`](#extensionfactory)\<`S`, `E`, `any`\>; `state`: `__State`\<`S`, `E`\>; `suspend?`: `boolean`; \} |
| `props.children` | (`state`) => `ReactElement` |
| `props.extension` | [`ExtensionFactory`](#extensionfactory)\<`S`, `E`, `any`\> |
| `props.state` | `__State`\<`S`, `E`\> |
| `props.suspend?` | `boolean` |

##### Returns

`never`

#### Call Signature

> **StateFragment**\<`S`, `E`\>(`props`): `ReactElement`

Defined in: [index.ts:868](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L868)

Allows to use a state without defining a functional react component.
It can be also used in class-based React components. It is also
particularly useful for creating *scoped* states.

[Learn more...](https://hookstate.js.org/docs/using-without-statehook)

##### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s-14"></a> `S` | Type of a value of a state |
| <a id="type-parameter-e-10"></a> `E` *extends* `object` | - |

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `props` | \{ `children`: (`state`) => `ReactElement`; `state`: `__State`\<`S`, `E`\>; `suspend?`: `boolean`; \} |
| `props.children` | (`state`) => `ReactElement` |
| `props.state` | `__State`\<`S`, `E`\> |
| `props.suspend?` | `boolean` |

##### Returns

`ReactElement`

#### Call Signature

> **StateFragment**\<`S`, `E`\>(`props`): `ReactElement`

Defined in: [index.ts:883](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L883)

Allows to use a state without defining a functional react component.
See more at [StateFragment](#statefragment)

[Learn more...](https://hookstate.js.org/docs/using-without-statehook)

##### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s-15"></a> `S` | Type of a value of a state |
| <a id="type-parameter-e-11"></a> `E` *extends* `object` | - |

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `props` | \{ `children`: (`state`) => `ReactElement`; `extension?`: [`ExtensionFactory`](#extensionfactory)\<`S`, \{ \}, `E`\>; `state`: [`SetInitialStateAction`](#setinitialstateaction)\<`S`\>; `suspend?`: `boolean`; \} |
| `props.children` | (`state`) => `ReactElement` |
| `props.extension?` | [`ExtensionFactory`](#extensionfactory)\<`S`, \{ \}, `E`\> |
| `props.state` | [`SetInitialStateAction`](#setinitialstateaction)\<`S`\> |
| `props.suspend?` | `boolean` |

##### Returns

`ReactElement`

***

### suspend()

> **suspend**\<`S`, `E`\>(`state`): `FunctionComponentElement`\<\{ \}\> \| `undefined`

Defined in: [index.ts:908](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L908)

If the state is promised, returns an element that suspends rendering until
the promise settles, so the nearest `React.Suspense` boundary shows its
fallback meanwhile. Otherwise, returns `undefined`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-s-16"></a> `S` |
| <a id="type-parameter-e-12"></a> `E` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `state` | [`State`](#state)\<`S`, `E`\> |

#### Returns

`FunctionComponentElement`\<\{ \}\> \| `undefined`

***

### useHookstate()

#### Call Signature

> **useHookstate**\<`S`, `E`\>(`source`, `extension?`): `never`

Defined in: [index.ts:548](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L548)

**Warning:** Initializing a local state to a promise without using
an initializer callback function, which returns a Promise,
is almost always a mistake. So, it is blocked.
Use `useHookstate(() => your_promise)` instead of `useHookstate(your_promise)`.

##### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-s-17"></a> `S` | - |
| <a id="type-parameter-e-13"></a> `E` *extends* `object` | `object` |

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `source` | `Promise`\<`S`\> |
| `extension?` | [`ExtensionFactory`](#extensionfactory)\<`S`, \{ \}, `E`\> |

##### Returns

`never`

#### Call Signature

> **useHookstate**\<`S`, `E`\>(`source`, `extension`): `never`

Defined in: [index.ts:552](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L552)

**Warning:** Initializing a local state to a promise without using
an initializer callback function, which returns a Promise,
is almost always a mistake. So, it is blocked.
Use `useHookstate(() => your_promise)` instead of `useHookstate(your_promise)`.

##### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-s-18"></a> `S` | - |
| <a id="type-parameter-e-14"></a> `E` *extends* `object` | `object` |

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `source` | `__State`\<`S`, `E`\> |
| `extension` | [`ExtensionFactory`](#extensionfactory)\<`S`, `E`, `any`\> |

##### Returns

`never`

#### Call Signature

> **useHookstate**\<`S`, `E`\>(`source`): [`State`](#state)\<`S`, `E`\>

Defined in: [index.ts:583](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L583)

Enables a functional React component to use a state,
either created by [hookstate](#hookstate) (*global* state) or
derived from another call to [useHookstate](#usehookstate) (*scoped* state).

The `useHookstate` forces a component to rerender every time, when:
- a segment/part of the state data is updated *AND only if*
- this segment was **used** by the component during or after the latest rendering.

For example, if the state value is `{ a: 1, b: 2 }` and
a component uses only `a` property of the state, it will rerender
only when the whole state object is updated or when `a` property is updated.
Setting the state value/property to the same value is also considered as an update.

A component can use one or many states,
i.e. you may call `useHookstate` multiple times for multiple states.

The same state can be used by multiple different components.

##### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-s-19"></a> `S` | - |
| <a id="type-parameter-e-15"></a> `E` *extends* `object` | `object` |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `source` | `__State`\<`S`, `E`\> | a reference to the state to hook into The `useHookstate` is a hook and should follow React's rules of hooks. |

##### Returns

[`State`](#state)\<`S`, `E`\>

an instance of [State](#state),
which **must be** used within the component (during rendering
or in effects) or it's children.

#### Call Signature

> **useHookstate**\<`S`, `E`\>(`source`, `extension?`): [`State`](#state)\<`S`, `E`\>

Defined in: [index.ts:613](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L613)

This function enables a functional React component to use a state,
created per component by [useHookstate](#usehookstate) (*local* state).
In this case `useHookstate` behaves similarly to `React.useState`,
but the returned instance of [State](#state)
has got more features.

When a state is used by only one component, and maybe it's children,
it is recommended to use *local* state instead of *global*,
which is created by [hookstate](#hookstate).

*Local* (per component) state is created when a component is mounted
and automatically destroyed when a component is unmounted.

The same as with the usage of a *global* state,
`useHookstate` forces a component to rerender when:
- a segment/part of the state data is updated *AND only if*
- this segment was **used** by the component during or after the latest rendering.

You can use as many local states within the same component as you need.

##### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-s-20"></a> `S` | - |
| <a id="type-parameter-e-16"></a> `E` *extends* `object` | `object` |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `source` | [`SetInitialStateAction`](#setinitialstateaction)\<`S`\> | An initial value state. |
| `extension?` | [`ExtensionFactory`](#extensionfactory)\<`S`, \{ \}, `E`\> | - |

##### Returns

[`State`](#state)\<`S`, `E`\>

an instance of [State](#state),
which **must be** used within the component (during rendering
or in effects) or it's children.

***

### useHookstateCallback()

> **useHookstateCallback**\<`T`\>(`callback`, `deps`): `T`

Defined in: [index.ts:2250](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2250)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-6"></a> `T` *extends* `Function` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `callback` | `T` |
| `deps` | `DependencyList` |

#### Returns

`T`

***

### useHookstateEffect()

> **useHookstateEffect**(`effect`, `deps?`): `void`

Defined in: [index.ts:2200](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2200)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `effect` | `EffectCallback` |
| `deps?` | `DependencyList` |

#### Returns

`void`

***

### useHookstateImperativeHandle()

> **useHookstateImperativeHandle**\<`T`, `R`\>(`ref`, `init`, `deps?`): `void`

Defined in: [index.ts:2230](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2230)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-7"></a> `T` |
| <a id="type-parameter-r"></a> `R` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `ref` | `Ref`\<`T`\> \| `undefined` |
| `init` | () => `R` |
| `deps?` | `DependencyList` |

#### Returns

`void`

***

### useHookstateInsertionEffect()

> **useHookstateInsertionEffect**(`effect`, `deps?`): `void`

Defined in: [index.ts:2220](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2220)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `effect` | `EffectCallback` |
| `deps?` | `DependencyList` |

#### Returns

`void`

***

### useHookstateLayoutEffect()

> **useHookstateLayoutEffect**(`effect`, `deps?`): `void`

Defined in: [index.ts:2210](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2210)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `effect` | `EffectCallback` |
| `deps?` | `DependencyList` |

#### Returns

`void`

***

### useHookstateMemo()

> **useHookstateMemo**\<`T`\>(`factory`, `deps`): `T`

Defined in: [index.ts:2240](https://github.com/avkonst/hookstate/blob/master/core/src/index.ts#L2240)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-8"></a> `T` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `factory` | () => `T` |
| `deps` | `DependencyList` \| `undefined` |

#### Returns

`T`
