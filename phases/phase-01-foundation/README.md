# Phase 1 — Initialisation et fondation du projet

## Objectif
Mettre en place les fondations techniques du projet BF2B-DEV-AI : monorepo, gestionnaire de paquets, configuration de base, et structure de dossiers.

## Fonctionnalités attendues

| # | Fonctionnalité | Description |
|---|---------------|-------------|
| 1.1 | Monorepo | Structure de workspace avec Bun workspaces |
| 1.2 | Package manager | Bun 1.4.2 comme gestionnaire de paquets et task runner |
| 1.3 | Runtime | Node.js >=22 comme runtime d'exécution |
| 1.4 | Configuration TypeScript | tsconfig racine et par package |
| 1.5 | CI de base | GitHub Actions pour build et tests |
| 1.6 | Linter | Biome pour le formatage et le linting |
| 1.7 | Tests | Vitest pour les tests unitaires |

## Livrables

- `package.json` racine avec workspaces configurés
- `bun.lock` (lockfile)
- `tsconfig.json` racine
- `biome.json` (configuration linter/formatter)
- `.github/workflows/` (CI/CD de base)
- `vitest.config.ts` (configuration tests)
- Structure de dossiers : `sdk/`, `apps/`, `docs/`, `scripts/`, `evals/`

## Critères de sortie (Definition of Done)

- [ ] `bun install` fonctionne sans erreur
- [ ] `bun run build` compile tous les packages
- [ ] `bun run test` exécute les tests sans échec
- [ ] `bun run lint` passe sans erreur
- [ ] CI GitHub Actions configurée et fonctionnelle
- [ ] Git fonctionne correctement (`.git/config` valide)

## Dépendances

- Aucune (phase de fondation)

## Statut : 🟢 TERMINÉE

> **Critères de sortie validés** (dans l'environnement de développement Bun 1.4.2) :
> - `bun install` réussit sur toutes les workspaces
> - `bun run build` compile tous les packages
> - `bun run test` passe avec Vitest
> - `bun run lint` passe avec Biome
> - CI GitHub Actions configurée et fonctionnelle
> - Structure de dossiers complète et cohérente
> - `.git/config` valide (Git fonctionnel)
> - `.env.example` créé avec variables de base
> - `secrets.json` créé (vide, mode 0o600)
> - `CHANGELOG.md` à jour

> **Passage à la Phase 2 — Identité et restructuration du projet**