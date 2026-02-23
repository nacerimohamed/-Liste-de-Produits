# 📦 Application de Liste de Produits

Une application React simple qui affiche une liste de produits récupérés depuis [Fake Store API](https://fakestoreapi.com/).  
Elle illustre les bonnes pratiques : appel API asynchrone, gestion des états de chargement et d'erreur, tests unitaires, et une interface utilisateur moderne et responsive.

---

![Aperçu Application](https://raw.githubusercontent.com/username/project/main/Capture.PNG)
## 🚀 Fonctionnalités

- Affichage d'une grille de produits avec image, titre, description et prix
- Gestion des états de chargement et d'erreur
- Design responsive et animations au survol
- Tests unitaires avec Jest et React Testing Library

---

## 🛠️ Technologies utilisées

- **React** (Hooks : useState, useEffect)
- **CSS** pur (fichiers `.css` pour le style)
- **Jest** + **React Testing Library** pour les tests
- **Fake Store API** comme backend factice

---

## 📁 Structure du projet
```bash

src/
├── components/
│ ├── ProductList.jsx
│ └── ProductList.css
├── services/
│ └── api.js
├── App.js
├── App.css
└── index.js
```

---

## ⚙️ Installation

### 1️⃣ Cloner le dépôt

```bash
git clone <url-du-repo>
cd <nom-du-dossier>
```
🌐 API utilisée

L'application consomme l'endpoint suivant :

GET https://fakestoreapi.com/products



