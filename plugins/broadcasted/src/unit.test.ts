import { hookstate, destroy } from '@hookstate/core';
import { broadcasted } from './broadcasted';

// A stand-in for the broadcast-channel library, without other tabs: each
// message is copied with structuredClone, as a browser's BroadcastChannel
// does, and kept for the test to read. No tab ever becomes the leader.
const channel = vi.hoisted(() => ({
    sent: [] as unknown[],
    errors: [] as unknown[],
}));

vi.mock('broadcast-channel', () => ({
    BroadcastChannel: class {
        onmessage: ((m: unknown) => void) | null = null;
        constructor(readonly name: string) {}
        postMessage(message: unknown) {
            try {
                channel.sent.push(structuredClone(message));
            } catch (e) {
                channel.errors.push(e);
            }
            return Promise.resolve();
        }
        close() {
            return Promise.resolve();
        }
    },
    createLeaderElection: () => ({
        awaitLeadership: () => new Promise(() => {}),
        die: () => Promise.resolve(),
    }),
}));

beforeEach(() => {
    channel.sent.length = 0;
    channel.errors.length = 0;
});

// #406: the update of an array or object was sent as the state's proxy,
// which a BroadcastChannel cannot copy.
test('broadcasted: sends an update of an array or object value as a copy of the value', async () => {
    const state = hookstate([{ name: 'First Task' }], broadcasted({ topic: 'tasks' }));

    state.merge([{ name: 'Untitled' }]);
    state[0].set({ name: 'Renamed' });

    expect(channel.errors).toEqual([]);
    // each message carries the value as it was when sent
    expect(channel.sent).toContainEqual(expect.objectContaining({
        path: [], value: [{ name: 'First Task' }, { name: 'Untitled' }]
    }));
    expect(channel.sent).toContainEqual(expect.objectContaining({
        path: [0], value: { name: 'Renamed' }
    }));
    destroy(state);
});
