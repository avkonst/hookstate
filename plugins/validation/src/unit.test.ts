
import { useHookstate } from '@hookstate/core';
import { renderHook, act } from '@testing-library/react';
import { validation } from './validation';

test('validation: basic test', async () => {
    let renderTimes = 0
    const { result } = renderHook(() => {
        renderTimes += 1;
        let result = useHookstate({ a: [0, 1], b: [1, 1], value: 2 }, validation())
        result.a.validate(r => r[0] === 0, "a.0 should be zero")
        result.b[1].validate(r => r === 1, "b.* should be one")
        result.nested("value").validate(r => r === 2, "value should be two")
        return result;
    });
    expect(renderTimes).toStrictEqual(1);
    expect(result.current.valid()).toStrictEqual(true);
    expect(result.current.a.valid()).toStrictEqual(true);
    expect(result.current.a[0].valid()).toStrictEqual(true);
    expect(result.current.a[1].valid()).toStrictEqual(true);
    expect(result.current.b.valid()).toStrictEqual(true);
    expect(result.current.b[0].valid()).toStrictEqual(true);
    expect(result.current.b[1].valid()).toStrictEqual(true);
    expect(result.current.nested("value").valid()).toStrictEqual(true);

    act(() => {
        result.current.a[0].set(p => p + 1);
    });
    expect(renderTimes).toStrictEqual(2);
    expect(result.current.valid()).toStrictEqual(false);
    expect(result.current.a.valid()).toStrictEqual(false);
    expect(result.current.a[0].valid()).toStrictEqual(true);
    expect(result.current.a[1].valid()).toStrictEqual(true);
    expect(result.current.b.valid()).toStrictEqual(true);
    expect(result.current.b[0].valid()).toStrictEqual(true);
    expect(result.current.b[1].valid()).toStrictEqual(true);
    expect(result.current.nested("value").valid()).toStrictEqual(true);

    act(() => {
        result.current.a[0].set(p => p - 1);
    });
    expect(renderTimes).toStrictEqual(3);
    expect(result.current.valid()).toStrictEqual(true);
    expect(result.current.a.valid()).toStrictEqual(true);
    expect(result.current.a[0].valid()).toStrictEqual(true);
    expect(result.current.a[1].valid()).toStrictEqual(true);
    expect(result.current.b.valid()).toStrictEqual(true);
    expect(result.current.b[0].valid()).toStrictEqual(true);
    expect(result.current.b[1].valid()).toStrictEqual(true);
    expect(result.current.nested("value").valid()).toStrictEqual(true);

    act(() => {
        result.current.b[0].set(p => p + 1);
    });
    expect(renderTimes).toStrictEqual(4);
    expect(result.current.valid()).toStrictEqual(false);
    expect(result.current.a.valid()).toStrictEqual(true);
    expect(result.current.a[0].valid()).toStrictEqual(true);
    expect(result.current.a[1].valid()).toStrictEqual(true);
    expect(result.current.b.valid()).toStrictEqual(false);
    expect(result.current.b[0].valid()).toStrictEqual(false);
    expect(result.current.b[1].valid()).toStrictEqual(true);
    expect(result.current.nested("value").valid()).toStrictEqual(true);

    act(() => {
        result.current.nested("value").set(p => p + 1);
    });
    expect(renderTimes).toStrictEqual(5);
    expect(result.current.valid()).toStrictEqual(false);
    expect(result.current.a.valid()).toStrictEqual(true);
    expect(result.current.a[0].valid()).toStrictEqual(true);
    expect(result.current.a[1].valid()).toStrictEqual(true);
    expect(result.current.b.valid()).toStrictEqual(false);
    expect(result.current.b[0].valid()).toStrictEqual(false);
    expect(result.current.b[1].valid()).toStrictEqual(true);
    expect(result.current.nested("value").valid()).toStrictEqual(false);
});

test('validation: ', async () => {
    let renderTimes = 0
    const { result } = renderHook(() => {
        renderTimes += 1;
        let result = useHookstate("", validation())
        return result;
    });
    expect(renderTimes).toStrictEqual(1);
    expect(result.current.valid()).toStrictEqual(true);
});

test('validation: rules receive the path of the value they validate', async () => {
    const { result } = renderHook(() => {
        const state = useHookstate({ b: [1, 2] }, validation())
        // a rule for an array element applies to every element
        state.b[0].validate((v, path) => v > 0 && path.length === 2, "b.* should be positive")
        return state
    })
    const paths: string[] = []
    result.current.b[0].validate((v, path) => { paths.push(path.join('.')); return true }, "records paths")
    expect(result.current.valid()).toStrictEqual(true)
    expect(paths).toEqual(['b.0', 'b.1'])
});

test('validation: resetValidations removes the rules of every path, the root included', async () => {
    const { result } = renderHook(() => {
        const state = useHookstate({ a: 0, b: [0] }, validation())
        state.validate(v => v.a > 0, "a should be positive")
        state.b[0].validate(v => v > 0, "b.* should be positive")
        return state
    })
    expect(result.current.errors().map(e => e.message))
        .toEqual(["a should be positive", "b.* should be positive"])

    result.current.resetValidations()
    expect(result.current.valid()).toStrictEqual(true)
});
