# Biyadi Event : site web

Site bilingue (français / arabe, avec mise en page inversée en RTL) pour Biyadi Event :
boutique, anniversaires, événements, coffrets sur mesure, galerie Instagram, FAQ, contact.
Les commandes et les devis partent **sur WhatsApp**, avec un message déjà rédigé.
Pas de paiement en ligne dans cette première version.

> Note technique : le site est construit avec React + Vite + Tailwind CSS (et non Next.js).
> Il produit un site statique : il se met en ligne n'importe où, y compris sur Vercel.

---

## 1. Ce qu'il faut remplir en premier

Ouvrez **`src/config/site.ts`**. C'est le seul fichier de réglages.

| Champ | À quoi ça sert |
|---|---|
| `whatsapp` | Numéro WhatsApp au format international, sans `+` ni espaces. Exemple : `"212612345678"` |
| `phone`, `email`, `city` | Affichés dans la section Contact |
| `address`, `hours` | Adresse et horaires (en français et en arabe) |
| `mapEmbedUrl` | Lien d'intégration Google Maps (Partager > Intégrer une carte) |
| `delivery.fee` / `delivery.freeFrom` | Frais de livraison (0 = « à confirmer ») et seuil de livraison offerte |
| `colors` | Couleurs de la marque |
| `trust` | Les 4 points de la bande de confiance (modifiez ou supprimez) |
| `reviews` | Vrais avis clients. **Laissez vide** tant que vous n'en avez pas. |
| `showSampleNotice` | Mettez `false` quand les vrais prix sont saisis |
| `siteUrl` | L'adresse du site une fois en ligne (sert au référencement) |

Un champ vide s'affiche comme « À compléter ». Le site n'invente rien.

## 2. Modifier un prix ou ajouter un produit

Ouvrez **`src/data/products.json`**. Chaque produit ressemble à ceci :

```json
{
  "id": "amandes-grillees",
  "nomFr": "Amandes grillées",
  "nomAr": "لوز محمص",
  "categorie": "fruits-a-coque",
  "descriptionFr": "…", "descriptionAr": "…",
  "ingredientsFr": "Amandes.", "ingredientsAr": "لوز.",
  "prix": { "250": 45, "500": 85, "1000": 160 },
  "images": ["nuts-1", "nuts-2"],
  "allergenes": ["nuts"],
  "occasions": ["anniversaire", "aid"],
  "badge": "popular",
  "meilleureVente": true,
  "disponible": true,
  "exemple": true
}
```

- **Changer un prix** : modifiez le nombre dans `prix`. Les clés `250`, `500`, `1000` sont les poids en grammes.
- **Produit vendu à la pièce** : ajoutez `"unite": "piece"` ; les clés de `prix` sont alors le nombre de pièces du lot (`"10": 15, "24": 30`).
- **Ajouter un produit** : copiez un bloc existant, collez-le à la suite (n'oubliez pas la virgule), changez l'`id` (unique, sans espaces) et les textes.
- **Retirer un produit** : supprimez son bloc.
- **Rupture de stock** : `"disponible": false` et `"badge": "soldout"`.
- **Badges** : `"new"`, `"popular"`, `"soldout"` ou `null`.
- **Allergènes possibles** : `nuts`, `peanuts`, `sesame`, `milk`, `gluten`, `soy`.
- **Occasions possibles** : `anniversaire`, `mariage`, `naissance`, `aid`, `ramadan`, `cadeau`.
- **`"exemple": true`** affiche « prix d'exemple ». Passez-le à `false` (ou supprimez-le) quand le produit et le prix sont réels. Les données structurées Google n'affichent un prix que pour les produits réels.
- `meilleureVente: true` : le produit apparaît dans le carrousel (8 maximum).

> Les 29 produits fournis sont **des exemples à remplacer**. Leurs prix sont factices.

## 3. Catégories, événements, FAQ

- **`src/data/categories.json`** : mettez `"visible": false` pour cacher une catégorie que vous ne vendez pas.
- **`src/data/events.json`** : les occasions de l'espace Événements.
- **`src/data/faq.ts`** : questions et réponses. Une réponse vide (`""`) affiche « Réponse à compléter ». Ne remplissez que ce que vous savez avec certitude.
- **`src/config/options.ts`** : thèmes d'anniversaire, tailles de coffret, emballages et rubans (avec leurs prix d'exemple).
- **`src/i18n/ui.ts`** : tous les textes de l'interface, en français et en arabe.

## 4. Photos

Les photos sont dans **`src/assets/images/`** (format WebP léger). Ce sont des photos libres de droits
servant de **remplaçantes**. Pour mettre les vôtres :

1. Exportez vos photos en `.webp` (largeur ≈ 800 px, hero ≈ 1400 px).
2. Placez-les dans `src/assets/images/` **avec le même nom** que la photo à remplacer
   (par exemple `hero.webp` pour la grande photo d'accueil), ou ajoutez-les et changez le nom dans les fichiers JSON.
3. La galerie Instagram utilise 9 de ces images (liste dans `src/components/Gallery.tsx`). Pas d'API Instagram.

Pensez à décrire chaque nouvelle image (texte alternatif) pour l'accessibilité.

## 5. Lancer le site sur votre ordinateur

```bash
npm install
npm run dev      # site de test sur http://localhost:5173
npm run build    # fabrique le site final dans le dossier dist/
```

## 6. Mettre en ligne (Vercel)

1. Mettez le dossier du projet sur GitHub.
2. Sur vercel.com : **Add New > Project**, choisissez le dépôt.
3. Vercel reconnaît Vite. Commande de build : `npm run build`. Dossier de sortie : `dist`.
4. Cliquez sur **Deploy**. Ajoutez ensuite votre nom de domaine dans les réglages Vercel.
5. Remplacez `VOTRE-DOMAINE.ma` dans `public/robots.txt` et `public/sitemap.xml`, et renseignez `siteUrl` dans `src/config/site.ts`.

Le site utilise des adresses de type `/#/boutique` : aucun réglage serveur n'est nécessaire.

## 7. Référencement et partage

- Titre et description par page, balises Open Graph, données structurées `LocalBusiness` (uniquement avec les champs réellement remplis) et `Product`.
- Pour une belle vignette de partage, ajoutez une balise `og:image` (URL complète d'une image 1200×630) dans `index.html` une fois le site en ligne.

## 8. Ce que le site ne fait pas (volontairement)

- Aucun faux avis, faux chiffre ou faux certificat. Les avis restent « à ajouter » tant que `reviews` est vide.
- Aucune allégation santé sur les produits.
- Aucun personnage sous licence dans les thèmes d'anniversaire.
- Le panier est enregistré dans le navigateur du visiteur (localStorage) ; rien n'est envoyé à un serveur.

## 9. Arborescence

```
src/
  config/      site.ts (réglages), options.ts (anniversaires, coffrets)
  data/        products.json, categories.json, events.json, faq.ts, catalog.ts, images.ts
  i18n/        ui.ts (textes FR/AR), LangContext.tsx (langue + RTL)
  context/     CartContext.tsx (panier sauvegardé)
  lib/         whatsapp.ts, messages.ts, seo.ts, text.ts
  components/  Header, Hero, Categories, BestSellers, Birthday, Events, GiftBuilder, …
  pages/       Home, Shop, Product, Cart, Checkout
  assets/images/  photos WebP
public/        robots.txt, sitemap.xml
```
