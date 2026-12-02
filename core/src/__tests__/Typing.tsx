import { hookstate, none, State, useHookstate, Immutable } from '../';

import { renderHook, act } from '@testing-library/react';

test('check assignability on typescript level', async () => {
    {
        // assign state to state of reduced value
        let a = hookstate<{ a: string, b?: string }>({ a: 'a', b: 'b' })
        let b: State<{ a: string }> = a;
    }
    
    {
        //assign state with extension method to a state without
        interface Inf {
            m(): void,
        }
        let a = hookstate<{ a: string, b?: string }, Inf>({ a: 'a', b: 'b' }, () => ({
            onCreate: () => ({
                m: () => () => {}
            })
        }))
        let b: State<{ a: string }> = a;
    }
});
test('get with noproxy returns the mutable value type, other reads stay immutable', () => {
    interface Value { a: string[], b: { c: number } }
    const state = hookstate<Value>({ a: ['x'], b: { c: 1 } })

    // The raw object that noproxy returns has the state's own type (#413, #421).
    expectTypeOf(state.get({ noproxy: true })).toEqualTypeOf<Value>()
    expectTypeOf(state.get({ noproxy: true, stealth: true })).toEqualTypeOf<Value>()
    expectTypeOf(state.a.get({ noproxy: true })).toEqualTypeOf<string[]>()

    // Proxied reads stay immutable.
    expectTypeOf(state.get()).toEqualTypeOf<Immutable<Value>>()
    expectTypeOf(state.get({ stealth: true })).toEqualTypeOf<Immutable<Value>>()
    expectTypeOf(state.value).toEqualTypeOf<Immutable<Value>>()

    const takesValue = (v: Value) => v
    takesValue(state.get({ noproxy: true }))
    // @ts-expect-error a proxied value is read-only
    takesValue(state.get())
    // @ts-expect-error a boolean that may be false does not select the raw type
    takesValue(state.get({ noproxy: Math.random() > 0.5 }))
});
test('properties typed any are nested states, properties holding functions are not', () => {
    interface Value { a: any, o: object, u: unknown, f: () => void }
    const state = hookstate<Value>({ a: 1, o: {}, u: 1, f: () => {} })

    // An any-typed property was taken for a function and left off the state (#394).
    expectTypeOf(state).toHaveProperty('a')
    expectTypeOf(state).toHaveProperty('o')
    expectTypeOf(state).toHaveProperty('u')
    expectTypeOf(state).not.toHaveProperty('f')
    state.a.set(2)
    expect(state.a.get()).toBe(2)

    // An index signature of any keeps every key.
    const record = hookstate<Record<string, any>>({ x: 1 })
    expectTypeOf(record).toHaveProperty('x')
    expect(record.x.get()).toBe(1)
});
