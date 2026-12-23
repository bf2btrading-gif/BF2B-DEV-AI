# Phase 2 — Identité et restructuration du projet

## Objectif
Définir l'identité du projet BF2B-DEV-AI (nom, branding, repository) et restructurer le code pour séparer clairement le SDK des applications.

## Fonctionnalités attendues

| # | Fonctionnalité | Description |
|---|---------------|-------------|
| 2.1 | Identité projet | Nom "BF2B-DEV-AI", repository `https://github.com/bf2btrading-gif/BF2B-DEV-AI` |
| 2.2 | Branding | Logo, nom de package `@bf2b/*`, documentation |
| 2.3 | Restructuration SDK | Séparation `@bf2b/shared`, `@bf2b/llms`, `@bf2b/agents`, `@bf2b/core`, `@bf2b/sdk`, `@bf2b/ui` |
| 2.4 | Restructuration Apps | `apps/cli`, `apps/cline-hub`, `apps/vscode`, `apps/examples/*` |
| 2.5 | Documentation | README, AGENTS.md, CONTRIBUTING.md à jour |

## Livrables

- `package.json` racine avec `"name": "@bf2b/packages"` et repository BF2B-DEV-AI
- Packages SDK renommés `@bf2b/*`
- Documentation d'identité mise à jour
- Structure d'import cohérente entre packages

## Critères de sortie (Definition of Done)

- [ ] Tous les packages utilisent le préfixe `@bf2b/`
- [ ] `repository` pointe vers `https://github.com/bf2btrading-gif/BF2B-DEV-AI`
- [ ] README.md décrit le projet BF2B-DEV-AI
- [ ] Aucun référence à "cline" dans les fichiers de configuration principaux
- [ ] `bun install` résout tous les workspaces `@bf2b/*`

## Dépendances

- Phase 1 (Initialisation et fondation) doit être TERMINÉE

## Statut : 🟢 TERMINÉE

> **Phase 2 complétée** — Identité BF2B-DEV-AI et restructuration SDK terminée.
> **Passage à la Phase 3 — Code Diagnostic et Audit technique**