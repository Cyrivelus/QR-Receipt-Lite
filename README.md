# 🧾 QR-Receipt Lite | Micro-Trust Utility

**QR-Receipt Lite** est une application mobile "Security-First" conçue pour digitaliser les transactions informelles et éliminer la fraude documentaire liée aux reçus papier.

## 🎯 Problématique & Solution

En Afrique, de nombreuses transactions (loyers, petits commerces, tontines) reposent sur des reçus papier fragiles, faciles à falsifier ou à perdre.
**QR-Receipt Lite** résout ce problème en générant une **preuve numérique infalsifiable** directement sur smartphone, sans besoin d'internet.

## 🛡️ Spécifications de Sécurité (Cybersecurity Highlights)

- **Contrôle d'Accès (Licensing)** : Système de verrouillage par clé d'activation gérée par l'administrateur.
- **Signature d'Intégrité** : Chaque QR Code intègre un hash SHA-basé calculé à partir du montant, de l'objet et de l'horodatage.
- **Anti-Tampering** : Une simple capture d'écran modifiée est détectée dès le scan grâce à la signature discordante.
- **Privacy by Design** : Aucune donnée n'est envoyée sur le cloud. Tout est stocké localement.

## 🛠️ Stack Technique

- **Framework** : React Native (Expo SDK 54)
- **Génération QR** : `react-native-qrcode-svg`
- **Moteur PDF** : `expo-print` & `expo-sharing`
- **Poids APK** : ~18 Mo (Optimisé pour tous les terminaux)

## 📦 Installation & Déploiement

1. **Cloner le projet** : `git clone https://github.com/votre-user/QR-Receipt-Lite.git`
2. **Installer les dépendances** : `npm install`
3. **Lancer en local** : `npx expo start`
4. **Générer l'APK** : `eas build -p android --profile preview`

## 👨‍💻 Développeur

**Steve** - _Full-Stack Developer & Cybersecurity Specialist_
