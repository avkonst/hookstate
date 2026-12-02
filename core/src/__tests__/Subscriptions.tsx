import React from 'react';
import { hookstate, useHookstate, State } from '../';
import { renderHook, render, act } from '@testing-library/react';

// A component that switches to another state must stop listening to the one
// it showed before. A subscription left behind (#424) rerenders the component
// whenever that old state changes, and keeps its state objects alive.

const modes = [
    { mode: 'plain', wrapper: undefined },
    { mode: 'StrictMode', wrapper: React.StrictMode },
];

test.each(modes)('subscriptions: switching between global states leaves no subscription behind ($mode)', async ({ wrapper }) => {
    const a = hookstate('a'), b = hookstate('b'), c = hookstate('c');
    let renders = 0;
    const { result, rerender } = renderHook(
        ({ s }: { s: State<string>, n: number }) => {
            renders += 1;
            return useHookstate(s).value;
        },
        { initialProps: { s: a, n: 0 }, wrapper });

    rerender({ s: b, n: 0 });
    rerender({ s: b, n: 1 }); // a render without a switch
    rerender({ s: c, n: 1 });
    expect(result.current).toStrictEqual('c');

    const rendersOnC = renders;
    act(() => {
        a.set('a2');
        b.set('b2');
    });
    expect(renders).toStrictEqual(rendersOnC);

    act(() => c.set('c2'));
    expect(renders).toBeGreaterThan(rendersOnC);
    expect(result.current).toStrictEqual('c2');
});

test.each(modes)('subscriptions: switching a scoped state between parent states leaves no subscription behind ($mode)', async ({ wrapper }) => {
    let states: State<string>[] = [];
    let childRenders = 0;

    const Child = (props: { state: State<string> }) => {
        childRenders += 1;
        return <>{useHookstate(props.state).value}</>;
    };
    const Parent = (props: { shown: number, n: number }) => {
        states = [useHookstate('a'), useHookstate('b'), useHookstate('c')];
        return <Child state={states[props.shown]} />;
    };

    const { rerender, container } = render(<Parent shown={0} n={0} />, { wrapper });
    rerender(<Parent shown={1} n={0} />);
    rerender(<Parent shown={1} n={1} />); // a render without a switch
    rerender(<Parent shown={2} n={1} />);
    expect(container.textContent).toStrictEqual('c');

    const childRendersOnC = childRenders;
    act(() => {
        states[0].set('a2');
        states[1].set('b2');
    });
    expect(childRenders).toStrictEqual(childRendersOnC);

    act(() => states[2].set('c2'));
    expect(container.textContent).toStrictEqual('c2');
});
