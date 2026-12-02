{
  description = "hookstate development shell: one toolchain for local work and CI";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs =
    { nixpkgs, ... }:
    let
      # nixpkgs dropped x86_64-darwin (Intel Macs) in 26.11.
      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "aarch64-darwin"
      ];

      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f system nixpkgs.legacyPackages.${system});

      # npm and pnpm are pinned to their latest upstream releases, because
      # nixpkgs lags on both: its Node.js bundles an older npm, and its pnpm_12
      # is an older release built from source. To bump one, change its version
      # and set each hash to what `nix store prefetch-file <url>` prints.
      npm = {
        version = "12.2.3";
        hash = "sha256-+gcR3VE/oThrutOWKiksuBNGHLV97fB9brfv523/6Jc=";
      };

      # pnpm 12 is a native binary. Linux takes the static (musl) build, so it
      # runs without patching.
      pnpm = {
        version = "12.25.1";
        assets = {
          x86_64-linux = {
            name = "linux-x64-musl";
            hash = "sha256-LFJyjgWVU+SM+FVsmo10uqpJX0DyeMyMv+ePo2CnatA=";
          };
          aarch64-linux = {
            name = "linux-arm64-musl";
            hash = "sha256-MA5goRCdWwhqlraWxj01utFHj2o/kUXz1tn2TQ/VjLk=";
          };
          aarch64-darwin = {
            name = "darwin-arm64";
            hash = "sha256-QIWqxSnGWD0OaAUHmkgm+uxPHb98a1vOsXi633tY1Ik=";
          };
        };
      };
    in
    {
      devShells = forAllSystems (
        system: pkgs:
        let
          # The slim build leaves out the npm that Node.js bundles, so the npm
          # below is the only one on the PATH.
          nodejs = pkgs.nodejs-slim_26;

          # The registry tarball bundles all of npm's dependencies.
          npmBin = pkgs.stdenvNoCC.mkDerivation {
            pname = "npm";
            inherit (npm) version;
            src = pkgs.fetchurl {
              url = "https://registry.npmjs.org/npm/-/npm-${npm.version}.tgz";
              inherit (npm) hash;
            };
            nativeBuildInputs = [ pkgs.makeWrapper ];
            # Points the shebangs of npm's scripts at this Node.js.
            buildInputs = [ nodejs ];
            installPhase = ''
              mkdir -p $out/lib/node_modules/npm
              cp -r . $out/lib/node_modules/npm
              for cmd in npm npx; do
                makeWrapper ${nodejs}/bin/node $out/bin/$cmd \
                  --add-flags $out/lib/node_modules/npm/bin/$cmd-cli.js
              done
            '';
          };

          # The release archive holds the binary and, beside it, a dist/ with
          # the bundled node-gyp. Both keep that layout under lib/, and bin/
          # holds wrappers, so the binary runs from its own directory. The
          # pnpx, pn and pnx aliases match the ones nixpkgs' pnpm installs.
          pnpmBin = pkgs.stdenvNoCC.mkDerivation {
            pname = "pnpm";
            inherit (pnpm) version;
            src = pkgs.fetchurl {
              url = "https://github.com/pnpm/pnpm/releases/download/v${pnpm.version}/pnpm-${pnpm.assets.${system}.name}.tar.gz";
              inherit (pnpm.assets.${system}) hash;
            };
            sourceRoot = ".";
            nativeBuildInputs = [ pkgs.makeWrapper ];
            buildInputs = [ nodejs ];
            installPhase = ''
              mkdir -p $out/lib/pnpm
              cp -r pnpm dist $out/lib/pnpm/
              makeWrapper $out/lib/pnpm/pnpm $out/bin/pnpm
              makeWrapper $out/lib/pnpm/pnpm $out/bin/pnpx --add-flags dlx
              ln -s pnpm $out/bin/pn
              ln -s pnpx $out/bin/pnx
            '';
          };
        in
        {
          default = pkgs.mkShell {
            packages = [
              nodejs
              npmBin
              pnpmBin
            ];
          };
        }
      );
    };
}
