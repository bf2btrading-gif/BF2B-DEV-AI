# BF2B-DEV-AI

Projet de plateforme d'intelligence artificielle et d'automatisation de développement.

## 📋 Vue d'ensemble

BF2B-DEV-AI regroupe un SDK et des applications d’assistance au développement logiciel.

## 🗺️ Roadmap

Les spécifications des phases 1 à 15, ainsi que la phase 6.5, se trouvent dans le [roadmap des phases](phases/ROADMAP.md). Les statuts qui y figurent décrivent le suivi du projet. Les résultats des vérifications techniques sont disponibles dans [GitHub Actions](https://github.com/bf2btrading-gif/BF2B-DEV-AI/actions).

## 🛠️ Stack technique

- **Runtime** : Node.js >=22
- **Package manager** : Bun 1.4.2
- **Langage** : TypeScript
- **Tests** : Vitest
- **Lint** : Biome

## 🚀 Démarrage rapide

Utiliser Node.js 22 ou ultérieur et Bun 1.4.2.

```bash
# Installation des dépendances
bun install

# Compilation du SDK
bun run build:sdk

# Diagnostic du CLI
bun run cli doctor

# Tests
bun run test

# Lint
bun run lint
```

Les packages du SDK sont chargés depuis leur répertoire `dist/`. Après une modification du SDK, relancer `bun run build:sdk` avant les tests ou le démarrage du CLI. Une session d’agent nécessite un fournisseur LLM configuré.

La commande `bun run build` effectue également un nettoyage et une installation avant la compilation.

## 📁 Structure

```
BF2B-DEV-AI/
├── phases/                    # Une sous-répertoire par phase
│   ├── phase-01-foundation/
│   ├── phase-02-identity/
│   ├── ...
│   └── phase-15-deployment/
├── sdk/                       # SDK packages
├── apps/                      # Applications
├── docs/                      # Documentation
├── evals/                     # Évaluations et tests
└── scripts/                   # Scripts utilitaires
```

## 📄 Licence

Apache-2.0