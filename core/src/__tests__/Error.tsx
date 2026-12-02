import { configure, hookstate, useHookstate } from '../';

import { renderHook } from '@testing-library/react';

test('error: should not allow set to another state value', async () => {
    const state1 = renderHook(() => {
        return useHookstate({ prop1: [0, 0] })
    });

    const state2 = renderHook(() => {
        return useHookstate({ prop2: [0, 0] })
    });

    expect(() => {
        state2.result.current.prop2.set(p => state1.result.current.get().prop1);
    // tslint:disable-next-line: max-line-length
    }).toThrow(`Error: HOOKSTATE-102 [path: /prop2]. See https://hookstate.js.org/docs/exceptions#hookstate-102`);
});

// A value read from a state and stored in it again made the state read itself,
// and the next read overflowed the call stack (#384).
test('error: should not allow set to a value holding a value of the state', async () => {
    const state = hookstate<{ nestedObject?: { n: number }, nestedObject2?: { n: number } }>({ nestedObject: { n: 1 } })
    const value = state.nestedObject.get()

    expect(() => state.set({ nestedObject: value, nestedObject2: { n: 2 } }))
        .toThrow(`Error: HOOKSTATE-102 [path: /nestedObject]. See https://hookstate.js.org/docs/exceptions#hookstate-102`);
    // the state is left as it was
    expect(state.nestedObject.ornull?.n.get()).toBe(1)
    expect(state.get({ noproxy: true })).toEqual({ nestedObject: { n: 1 } })
});

test('error: should not allow set to a spread of the state value', async () => {
    const state = hookstate({ inner: { n: 1 }, list: [{ n: 1 }], x: 0 })

    expect(() => state.set({ ...state.value, x: 1 })).toThrow('HOOKSTATE-102 [path: /inner]');
    expect(() => state.list.set([...state.list.value, { n: 2 }])).toThrow('HOOKSTATE-102 [path: /list/0]');
    expect(state.inner.n.get()).toBe(1)

    // the updater receives the raw value, which is fine to spread
    state.set(p => ({ ...p, x: 1 }))
    state.list.set(p => [...p, { n: 2 }])
    expect(state.get({ noproxy: true })).toEqual({ inner: { n: 1 }, list: [{ n: 1 }, { n: 2 }], x: 1 })
});

test('error: should not allow merge of a value holding a value of a state', async () => {
    const state = hookstate<{ a?: { n: number }, b: { n: number } }>({ b: { n: 1 } })

    expect(() => state.merge({ a: state.b.value })).toThrow('HOOKSTATE-102 [path: /a]');
    // checked before the merge writes into the value, so nothing has changed
    expect(state.get({ noproxy: true })).toEqual({ b: { n: 1 } })
});

test('merge copies the properties of a value read from a state', async () => {
    const form = hookstate({ name: 'a', age: 1 })
    const state = hookstate({ name: '', age: 0, id: 7 })

    state.merge(form.value)
    expect(state.get({ noproxy: true })).toEqual({ name: 'a', age: 1, id: 7 })
});

test('error: should not allow set to a value holding a state', async () => {
    const state = hookstate<{ a?: unknown, b: { n: number } }>({ b: { n: 1 } })

    expect(() => state.set({ a: state.b, b: { n: 2 } })).toThrow('HOOKSTATE-102 [path: /a]');
});

test('error: in development mode, should not allow a value of a state nested at any depth', async () => {
    configure({ isDevelopmentMode: true })
    try {
        const state = hookstate<{ a?: { b: { c: number[] }[] }, d: number[] }>({ d: [1] })

        expect(() => state.set({ a: { b: [{ c: state.d.value }] }, d: [] }))
            .toThrow('HOOKSTATE-102 [path: /a/b/0/c]');

        // objects other than plain objects and arrays are not looked into,
        // and a value which refers to itself is checked once
        const cyclic: { self?: unknown, at: Date, n: number } = { at: new Date(0), n: 1 }
        cyclic.self = cyclic
        const other = hookstate<unknown>(null)
        other.set(cyclic)
        expect(other.get({ noproxy: true })).toBe(cyclic)
    } finally {
        configure({ isDevelopmentMode: process.env.NODE_ENV === 'development' })
    }
});

test('error: should not allow create state from another state value', async () => {
    const state1 = renderHook(() => {
        return useHookstate({ prop1: [0, 0] })
    });

    // An error thrown while rendering is rethrown by renderHook.
    expect(() => renderHook(() => {
        return useHookstate(state1.result.current.get().prop1)
    }))
        // tslint:disable-next-line: max-line-length
        .toThrow(new Error(`Error: HOOKSTATE-101 [path: /]. See https://hookstate.js.org/docs/exceptions#hookstate-101`))
});

test('error: should not allow create state from another state value (nested)', async () => {
    const state1 = renderHook(() => {
        return useHookstate({ prop1: [0, 0] })
    });

    const state2 = renderHook(() => {
        return useHookstate(state1.result.current)
    })

    expect(() => renderHook(() => {
        return useHookstate(state2.result.current.prop1.get())
    }))
        // tslint:disable-next-line: max-line-length
        .toThrow(new Error(`Error: HOOKSTATE-101 [path: /]. See https://hookstate.js.org/docs/exceptions#hookstate-101`))
});

test('error: should not allow serialization of statelink', async () => {
    const state1 = renderHook(() => {
        return useHookstate({ prop1: [0, 0] })
    });
    
    expect(() => JSON.stringify(state1))
    .toThrow('Error: HOOKSTATE-109 [path: /]. See https://hookstate.js.org/docs/exceptions#hookstate-109')
});
