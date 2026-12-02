# Changesets

Each pull request that changes a published package adds a changeset:
`pnpm changeset` asks which packages changed, how (patch, minor or major),
and for a line for the changelog.

To release, `pnpm changeset version` applies the pending changesets to the
package versions and changelogs; commit that, then `pnpm release` builds and
publishes the bumped packages and tags them.

The plugins depend on `@hookstate/core` as a peer. A core release bumps them
only when it leaves their peer range (the `onlyUpdatePeerDependentsWhenOutOfRange`
option in config.json).
