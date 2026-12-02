# Changesets

Each change to a published package adds a changeset: `pnpm changeset` asks
which packages changed, how (patch, minor or major), and for a line for the
changelog.

To release, `pnpm changeset version` applies the pending changesets to the
package versions and changelogs. Commit that and push it to master: once the
checks pass, CI's release job publishes the bumped packages to npm and pushes
their tags. npm trusts that job (trusted publishing), so no token is needed.

The plugins depend on `@hookstate/core` as a peer. A core release bumps them
only when it leaves their peer range (the `onlyUpdatePeerDependentsWhenOutOfRange`
option in config.json).
