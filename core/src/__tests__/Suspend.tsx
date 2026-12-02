// @vitest-environment node
import React from 'react';
import { prerender } from 'react-dom/static';
import { hookstate, useHookstate, suspend } from '../';

async function renderToHtml(element: React.ReactElement) {
    const { prelude } = await prerender(element);
    return new Response(prelude).text();
}

test('suspend: server rendering waits for a promised state', async () => {
    const state = hookstate(() => new Promise<string[]>(resolve => setTimeout(() => resolve(['a', 'b']), 10)));
    const Items = () => {
        const s = useHookstate(state);
        return suspend(s) || <ul>{s.value.map(i => <li key={i}>{i}</li>)}</ul>;
    };
    const html = await renderToHtml(<React.Suspense fallback={<p>loading</p>}><Items /></React.Suspense>);
    // prerender waits for the promise, then renders the suspended element.
    // Without a client to rerender Items, that element renders nothing, and
    // the server does not fall back to client rendering.
    expect(html).not.toContain('Switched to client rendering');
    expect(html).not.toContain('loading');
});

test('suspend: a rejected state promise reaches the error boundary', async () => {
    const state = hookstate(() => new Promise<string[]>((_, reject) => setTimeout(() => reject(new Error('load failed')), 10)));
    const Items = () => {
        const s = useHookstate(state);
        return suspend(s) || <ul>{s.value.map(i => <li key={i}>{i}</li>)}</ul>;
    };
    const errors: unknown[] = [];
    const { prelude } = await prerender(
        <React.Suspense fallback={<p>loading</p>}><Items /></React.Suspense>,
        { onError: e => { errors.push(e) } });
    await new Response(prelude).text();
    expect(errors.map(e => (e as Error).message)).toEqual(['load failed']);
});
