# Politique de sécurité - BF2B-DEV-AI

## 🔒 Soutien à la sécurité

BF2B-DEV-AI prend la sécurité au sérieux. Si vous découvrez une vulnérabilité de sécurité, merci de la signaler de manière responsable.

## 📧 Contact sécurité

Pour signaler une vulnérabilité, envoyez un e-mail à : security@bf2b.ai

## 🛡️ Bonnes pratiques

- Ne commitez jamais de secrets, clés API ou mots de passe dans le dépôt
- Utilisez des variables d'environnement pour les configurations sensibles
- Les fichiers `.env`, `.secrets` et `secrets.json` sont ignorés par Git
- Scannez régulièrement les dépendances avec `bun audit` ou équivalent

## 📋 Versions supportées

| Version | Support sécurité |
|---------|-----------------|
| main    | ✅ Supporté     |

## 🔍 Scan de secrets

Ce dépôt utilise `.gitleaks.toml` pour la détection de secrets dans l'historique Git.
