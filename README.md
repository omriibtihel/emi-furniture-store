# EMI : boutique en ligne de mobilier

Interface d'une boutique en ligne de mobilier haut de gamme, réalisée en React (2025). Les produits sont des données de démonstration intégrées à l'application, sans paiement réel.

## Pages

- **Accueil** : bannière, collections par pièce de la maison, produits mis en avant, carte du magasin.
- **Boutique** : catalogue avec barre de filtres et pagination.
- **Panier** : panier latéral et page dédiée, conservé dans le navigateur (`localStorage`) grâce à un contexte React.
- **Commande** : formulaire client, récapitulatif du panier, puis page de confirmation.
- **Contact, connexion et inscription** : interfaces seules, sans authentification côté serveur.

## Technologies

React 19, React Router 7, Context API, Tailwind CSS, Framer Motion, Google Maps (`@react-google-maps/api`).

## Lancer le projet

```bash
npm install
cp .env.example .env   # clé Google Maps facultative
npm start              # http://localhost:3000
```

Sans clé Google Maps, l'application fonctionne et la carte est remplacée par un message.

---

Réalisé par **Ibtihel Omri**, ingénieure en génie logiciel. Portfolio : https://portfolio-ibtihelomri.netlify.app
