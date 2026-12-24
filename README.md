# BF2B-DEV-AI

Projet de plateforme d'intelligence artificielle et d'automatisation de développement.

## 📋 Vue d'ensemble

BF2B-DEV-AI est une plateforme complète d'IA pour le développement logiciel, organisée en 15 phases de développement.

## 🗺️ Roadmap - 15 Phases

| Phase | Nom | Statut |
|-------|-----|--------|
| 1 | Initialisation et fondation du projet | 🔲 À faire |
| 2 | Identité et restructuration du projet | 🔲 À faire |
| 3 | Code Diagnostic et Audit technique | 🔲 À faire |
| 4 | Stabilisation et correction du socle | 🔲 À faire |
| 5 | Test Intelligence & TDD | 🔲 À faire |
| 6 | Autonomous Coding & Debugging | 🔲 À faire |
| 6.5 | Sécurisation et fiabilisation avancées | 🔲 À faire |
| 7 | Visual & Browser Intelligence | 🔲 À faire |
| 8 | Advanced Quality & Security | 🔲 À faire |
| 9 | Validation globale et Release | 🔲 À faire |
| 10 | Intelligence avancée et orchestration | 🔲 À faire |
| 11 | Expérience utilisateur et interface avancée | 🔲 À faire |
| 12 | Écosystème et intégrations | 🔲 À faire |
| 13 | Sécurité, gouvernance et conformité | 🔲 À faire |
| 14 | Tests utilisateurs et optimisation | 🔲 À faire |
| 15 | Déploiement et commercialisation | 🔲 À faire |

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