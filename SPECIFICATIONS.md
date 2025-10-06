# Application d'Étude de Faisabilité de Ferme d'Élevage

## Vue d'ensemble

Application web francophone responsive pour réaliser des études de faisabilité complètes de projets de fermes d'élevage. L'application calcule automatiquement la superficie recommandée et le budget prévisionnel initial basés sur les paramètres du projet, puis génère un rapport complet exportable avec visualisation 3D.

## Principe Fondamental

**L'utilisateur ne saisit QUE les informations de base** :
- Informations personnelles
- Type(s) d'animaux
- Nombre d'animaux par type
- Date de démarrage

**L'application CALCULE et RECOMMANDE** :
- Superficie totale nécessaire (m²)
- Budget prévisionnel initial (€)
- Tous les détails techniques et financiers

---

## 1. Données Saisies par l'Utilisateur

### Formulaire d'entrée (champs obligatoires)

#### Informations personnelles
- Nom (obligatoire)
- Prénom (obligatoire)
- Téléphone (obligatoire)
- Email (obligatoire)
- Adresse (obligatoire)
- Nom de l'exploitation (optionnel)
- Localisation - Pays/Région (optionnel)

#### Paramètres du projet
- **Type d'animaux** (sélection multiple) :
  - Poules pondeuses
  - Poulets de chair
  - Bovins (vaches laitières)
  - Porcs
  - Chèvres
  - Moutons
  
- **Nombre d'animaux par type** (nombre entier positif)
- **Date d'arrivée / Date de démarrage** (date)

### ⚠️ Important
**NE PAS demander** :
- Superficie disponible
- Budget initial disponible

Ces valeurs sont des **résultats calculés**, pas des entrées.

---

## 2. Calculs Automatiques et Valeurs de Sortie

### A. Superficie Recommandée

#### Formule de base
\`\`\`
Surface_totale_recommandée (m²) = Σ [N_type × surface_par_animal_type] × facteur_circulation
\`\`\`

Où :
- `N_type` = nombre d'animaux du type
- `surface_par_animal_type` = surface requise par animal (voir paramètres par défaut)
- `facteur_circulation` = 1.15 (par défaut) pour couloirs, stockage, circulation

#### Répartition en zones
- Bâtiment principal (hébergement animaux)
- Stockage aliments
- Zone technique (équipements)
- Aires de manipulation
- Zone de quarantaine

#### Autres spécifications
- Hauteur recommandée des bâtiments
- Exigences de ventilation
- Plans simplifiés avec dimensions

#### Affichage
- Surface totale (m²)
- Surface par bâtiment/zone (m²)
- Plans 2D simplifiés
- Visualisation 3D interactive

---

### B. Budget Prévisionnel Initial

#### Formule de base
\`\`\`
Budget_initial_estimé = 
  coût_construction_estimé +
  coût_equipements +
  coût_achat_animaux +
  stock_initial_aliments +
  frais_vétérinaires_initiaux +
  réserve_de_trésorerie
\`\`\`

#### Détail des postes

**1. Coût de construction**
\`\`\`
coût_construction = surface_totale_recommandée × cout_m2_construction
\`\`\`
- Matériaux (tôles, briques, ciment, bois)
- Main d'œuvre construction
- Fondations

**2. Coût des équipements**
\`\`\`
coût_equipements = Σ (prix_unitaire_equipement × quantite)
\`\`\`
- Abreuvoirs
- Mangeoires
- Silos
- Système de ventilation
- Éclairage
- Brouettes, outils
- Système d'eau
- Générateur (si nécessaire)

**3. Coût d'achat des animaux**
\`\`\`
coût_achat_animaux = Σ (N_type × prix_unitaire_animal_type)
\`\`\`

**4. Stock initial d'aliments**
\`\`\`
stock_initial = besoin_aliment_premier_mois × 2 × prix_sac
\`\`\`
(Stock pour 2 mois de sécurité)

**5. Frais vétérinaires initiaux**
- Vaccins de démarrage
- Produits vétérinaires de base
- Consultation vétérinaire initiale

**6. Réserve de trésorerie**
\`\`\`
réserve = 0.10 × (coûts_variables_mensuels × 3)
\`\`\`
(10% des coûts variables sur 3 mois)

#### Affichage
- **Montant total recommandé** (€)
- **Ventilation par poste** (graphique + tableau)
- **Montant minimal** (scénario pessimiste)
- **Montant optimal** (scénario réaliste/optimiste)

---

### C. Autres Sorties Automatiques

#### 1. Liste de matériaux et quantités
- Nombre de tôles
- Nombre de briques
- Sacs de ciment
- Quantité de bois
- Nombre d'abreuvoirs
- Nombre de mangeoires
- Autres équipements
- **Coût estimé par article**

#### 2. Planning vaccinal et calendrier des soins
- Dates de vaccination (relatives à la date de démarrage)
- Type de vaccins par animal
- Rappels
- Traitements préventifs
- Calendrier de suivi sanitaire

#### 3. Besoins alimentaires
- Besoin alimentaire par jour et par phase
- Nombre de sacs à acheter (par mois)
- Calendrier d'approvisionnement
- Coût mensuel estimé

#### 4. Besoins en eau et énergie
- Consommation d'eau par jour (litres)
- Consommation d'eau par mois
- Besoins énergétiques (kWh/jour)
- Coût estimé mensuel

#### 5. Main d'œuvre
- Nombre d'agents recommandé
- Répartition des tâches
- Coût salarial mensuel estimé

#### 6. Coûts récurrents mensuels
- Aliments
- Eau et énergie
- Salaires
- Vétérinaire
- Entretien
- Autres charges

#### 7. Calculs financiers
- **Chiffre d'affaires projeté** (par mois, par an)
- **Marge brute**
- **Point mort** (seuil de rentabilité)
- **Durée estimée avant rentabilité** (mois)
- **Retour sur investissement (ROI)**

#### 8. Indicateurs de productivité
- Taux de mortalité par défaut
- Taux de conversion alimentaire
- Production par animal (œufs, lait, viande)
- Rendement attendu

#### 9. Visualisation 3D
- Modèle 3D de la ferme (three.js)
- Dimensions des bâtiments
- Positionnement des équipements
- Vue interactive (rotation, zoom)

#### 10. Rapport final exportable
- Format PDF et/ou DOCX
- Récapitulatif complet
- Toutes les valeurs et hypothèses
- Graphiques et visualisations
- Recommandations

---

## 3. Valeurs par Défaut et Formules

### Paramètres par Type d'Animal

#### Poule pondeuse
\`\`\`javascript
{
  surface_par_animal: 0.25,        // m²
  ration_jour_adulte: 0.110,       // kg/jour
  eau_jour_adulte: 0.35,           // L/jour
  animaux_par_abreuvoir: 25,
  animaux_par_mangeoire: 20,
  prix_unitaire: 5,                // € par poule
  duree_production: 18,            // mois
  oeufs_par_jour: 0.85,            // œufs/jour/poule
  prix_oeuf: 0.15,                 // € par œuf
  taux_mortalite: 0.05,            // 5%
  vaccins: [
    { nom: "Gumboro", jour: 1 },
    { nom: "Newcastle", jour: 14 },
    { nom: "Salmonella", jour: 30 },
    { nom: "Rappel Newcastle", jour: 180 }
  ]
}
\`\`\`

#### Poulet de chair
\`\`\`javascript
{
  surface_par_animal: 0.08,        // m²
  ration_moyenne: 0.090,           // kg/jour (varie par phase)
  eau_jour: 0.20,                  // L/jour
  animaux_par_abreuvoir: 30,
  animaux_par_mangeoire: 25,
  prix_unitaire: 2,                // € par poussin
  duree_cycle: 42,                 // jours
  poids_final: 2.5,                // kg
  prix_kg_vif: 3.5,                // € par kg
  taux_conversion: 1.7,            // kg aliment / kg gain
  taux_mortalite: 0.08,            // 8%
  vaccins: [
    { nom: "Marek", jour: 1 },
    { nom: "Newcastle", jour: 7 },
    { nom: "Gumboro", jour: 14 }
  ]
}
\`\`\`

#### Vache laitière
\`\`\`javascript
{
  surface_par_animal: 8,           // m² (stalle)
  ration_jour: 20,                 // kg/jour (fourrage + concentré)
  eau_jour: 100,                   // L/jour
  animaux_par_abreuvoir: 10,
  prix_unitaire: 1500,             // € par vache
  production_lait_jour: 20,        // litres/jour
  prix_litre_lait: 0.35,           // € par litre
  duree_lactation: 305,            // jours
  taux_mortalite: 0.02,            // 2%
  vaccins: [
    { nom: "Fièvre aphteuse", mois: 0 },
    { nom: "Brucellose", mois: 1 },
    { nom: "Rappel annuel", mois: 12 }
  ]
}
\`\`\`

#### Porc
\`\`\`javascript
{
  surface_par_animal: 1.5,         // m²
  ration_jour: 2.5,                // kg/jour
  eau_jour: 8,                     // L/jour
  animaux_par_abreuvoir: 15,
  animaux_par_mangeoire: 10,
  prix_unitaire: 50,               // € par porcelet
  duree_engraissement: 150,        // jours
  poids_final: 100,                // kg
  prix_kg_vif: 2.0,                // € par kg
  taux_conversion: 3.0,
  taux_mortalite: 0.05,
  vaccins: [
    { nom: "Peste porcine", jour: 1 },
    { nom: "Rouget", jour: 30 },
    { nom: "Rappel", jour: 90 }
  ]
}
\`\`\`

#### Chèvre
\`\`\`javascript
{
  surface_par_animal: 2,           // m²
  ration_jour: 1.5,                // kg/jour
  eau_jour: 5,                     // L/jour
  animaux_par_abreuvoir: 20,
  prix_unitaire: 150,              // € par chèvre
  production_lait_jour: 3,         // litres/jour
  prix_litre_lait: 0.80,           // € par litre
  duree_lactation: 270,            // jours
  taux_mortalite: 0.03,
  vaccins: [
    { nom: "Entérotoxémie", mois: 0 },
    { nom: "Pasteurellose", mois: 1 },
    { nom: "Rappel annuel", mois: 12 }
  ]
}
\`\`\`

#### Mouton
\`\`\`javascript
{
  surface_par_animal: 1.5,         // m²
  ration_jour: 1.2,                // kg/jour
  eau_jour: 4,                     // L/jour
  animaux_par_abreuvoir: 25,
  prix_unitaire: 120,              // € par mouton
  duree_engraissement: 120,        // jours
  poids_final: 40,                 // kg
  prix_kg_vif: 4.5,                // € par kg
  taux_mortalite: 0.04,
  vaccins: [
    { nom: "Entérotoxémie", mois: 0 },
    { nom: "Pasteurellose", mois: 1 },
    { nom: "Rappel annuel", mois: 12 }
  ]
}
\`\`\`

---

### Paramètres Construction et Matériaux

\`\`\`javascript
{
  surface_par_tole: 2.2,           // m² (1.1 × 2.0)
  surface_brique_visible: 0.02,    // m² par brique
  hauteur_batiment_defaut: 3.0,    // m
  facteur_securite_materiaux: 1.1, // 10% de plus
  cout_m2_construction: 150,       // € par m² (modifiable par région)
  cout_main_oeuvre_jour: 25,       // € par jour
  jours_construction_par_m2: 0.5   // jours
}
\`\`\`

---

### Calculs Alimentaires et Stocks

\`\`\`javascript
// Besoin total d'aliment
besoin_total_aliment_kg = Σ (N_animaux_stage × ration_kg_par_jour_stage × jours_stage)

// Nombre de sacs
poids_sac_kg = 50  // par défaut
nb_sacs = Math.ceil(besoin_total_aliment_kg / poids_sac_kg)

// Coût aliment
prix_sac = 20  // € (modifiable)
cout_aliment_total = nb_sacs × prix_sac
\`\`\`

---

### Calcul Budget Détaillé

\`\`\`javascript
// Construction
cout_construction = surface_totale_recommandée × cout_m2_construction

// Équipements
cout_equipements = Σ (prix_unitaire_equipement × quantite)

// Réserve de trésorerie
reserve_tresorerie = 0.10 × (couts_variables_mois × 3)

// Budget total
budget_total = cout_construction + cout_equipements + cout_animaux + 
               stock_aliments + frais_veterinaires + reserve_tresorerie
\`\`\`

---

## 4. Interface et Dashboard

### Structure de Navigation

**Sidebar principale** :
1. 🏠 **Accueil / Dashboard**
2. 📝 **Nouveau Projet** (Formulaire de saisie)
3. 📊 **Résultats**
   - Superficie recommandée
   - Budget recommandé
4. 🧱 **Matériaux & Achats**
5. 💉 **Planning Vétérinaire**
6. 🌾 **Stocks & Approvisionnement**
7. 📈 **Scénarios Financiers**
8. 🏗️ **Visualisation 3D**
9. 📄 **Rapports & Export**
10. ⚙️ **Paramètres**

---

### Page : Formulaire de Saisie

**Sections** :
1. Informations personnelles (carte)
2. Paramètres du projet (carte)
   - Sélection type(s) d'animaux
   - Nombre par type
   - Date de démarrage
3. Bouton "Calculer la faisabilité"

---

### Page : Résultats (Dashboard)

**En-tête (KPI principaux)** :
- 📐 **Superficie recommandée** : XXX m²
- 💰 **Budget initial recommandé** : XXX €
- 📅 **Point mort** : XX mois
- 💹 **ROI estimé** : XX%

**Sections** :
1. **Résumé du projet**
   - Type(s) d'animaux
   - Nombre total
   - Date de démarrage

2. **Superficie détaillée**
   - Surface totale
   - Répartition par zone (graphique)
   - Plans 2D simplifiés

3. **Budget détaillé**
   - Montant total
   - Ventilation par poste (graphique en barres)
   - Tableau détaillé

4. **Projections financières**
   - Chiffre d'affaires mensuel/annuel
   - Coûts récurrents
   - Marge brute
   - Graphique de rentabilité

5. **Indicateurs clés**
   - Taux de mortalité
   - Taux de conversion
   - Production attendue

---

### Page : Matériaux & Achats

**Liste complète** :
- Matériaux de construction (quantités + coûts)
- Équipements (quantités + coûts)
- Animaux (nombre + coût)
- Aliments (sacs + coût)

**Export** : CSV, Excel

---

### Page : Planning Vétérinaire

**Calendrier visuel** :
- Timeline des vaccinations
- Dates relatives au démarrage
- Rappels
- Coûts associés

---

### Page : Stocks & Approvisionnement

**Tableaux** :
- Besoins alimentaires mensuels
- Calendrier d'approvisionnement
- Besoins en eau
- Besoins énergétiques

---

### Page : Scénarios Financiers

**3 scénarios** :
1. **Optimiste**
   - Prix de vente +10%
   - Taux de mortalité -20%
   - Coûts aliments -5%

2. **Réaliste** (par défaut)
   - Valeurs standards

3. **Pessimiste**
   - Prix de vente -10%
   - Taux de mortalité +20%
   - Coûts aliments +10%

**Pour chaque scénario** :
- Superficie recommandée
- Budget recommandé
- Rentabilité
- Point mort

**Recommandation finale** :
- ✅ Lancer le projet
- ⚠️ Lancer avec précautions
- ❌ Ne pas lancer

**Critères** :
- Point mort < 24 mois
- Marge brute > 30%
- ROI > 15%

---

### Page : Visualisation 3D

**Modèle 3D interactif (three.js)** :
- Bâtiments avec dimensions réelles
- Positionnement des équipements
- Zones colorées
- Contrôles : rotation, zoom, pan
- Export image PNG

---

### Page : Rapports & Export

**Formats disponibles** :
- 📄 PDF (rapport complet)
- 📄 DOCX (rapport éditable)
- 📊 Excel (données financières)
- 📋 CSV (listes de matériaux)
- 🖼️ PNG (visualisation 3D)

**Contenu du rapport** :
1. Page de garde
2. Résumé exécutif
3. Informations du projet
4. Superficie recommandée (plans)
5. Budget détaillé
6. Liste de matériaux
7. Planning vaccinal
8. Projections financières
9. Scénarios
10. Recommandations
11. Annexes (hypothèses, formules)

---

## 5. Scénarios et Recommandations

### Génération Automatique de Scénarios

**Variables ajustées** :
- Prix de vente des produits
- Taux de mortalité
- Prix des aliments
- Coûts salariaux
- Coûts de construction

### Recommandation Finale

**Algorithme de décision** :
\`\`\`javascript
function recommandation(scenario) {
  let score = 0;
  
  if (scenario.pointMort < 24) score += 3;
  else if (scenario.pointMort < 36) score += 2;
  else score += 1;
  
  if (scenario.margeBrute > 0.30) score += 3;
  else if (scenario.margeBrute > 0.20) score += 2;
  else score += 1;
  
  if (scenario.roi > 0.15) score += 3;
  else if (scenario.roi > 0.10) score += 2;
  else score += 1;
  
  if (score >= 8) return "✅ Projet recommandé";
  if (score >= 6) return "⚠️ Projet à risque modéré";
  return "❌ Projet non recommandé";
}
\`\`\`

---

## 6. Traçabilité et Transparence

### Affichage des Hypothèses

**Pour chaque calcul** :
- Formule utilisée
- Valeurs des paramètres
- Source des données
- Possibilité de modifier

**Exemple** :
\`\`\`
Superficie recommandée : 250 m²

Calcul :
  100 poules × 0.25 m²/poule = 25 m²
  Facteur circulation (1.15) = 28.75 m²
  
Hypothèses :
  - Surface par poule : 0.25 m² (norme standard)
  - Facteur circulation : 1.15 (couloirs + stockage)
  
[Modifier les hypothèses]
\`\`\`

---

## 7. Visualisation 3D (three.js)

### Fonctionnalités

**Éléments affichés** :
- Bâtiments (boîtes 3D avec dimensions)
- Zones colorées (hébergement, stockage, technique)
- Équipements (abreuvoirs, mangeoires, silos)
- Annotations (dimensions en m²)

**Contrôles** :
- Rotation (clic + glisser)
- Zoom (molette)
- Pan (clic droit + glisser)
- Reset vue

**Export** :
- Capture PNG
- Intégration dans PDF

---

## 8. Export et Livrables

### Rapport PDF/DOCX

**Structure** :
1. **Page de garde**
   - Titre du projet
   - Nom de l'exploitation
   - Date
   - Logo

2. **Résumé exécutif**
   - Superficie recommandée
   - Budget recommandé
   - Recommandation finale

3. **Informations du projet**
   - Porteur de projet
   - Localisation
   - Type(s) d'animaux
   - Effectifs

4. **Superficie et plans**
   - Surface totale
   - Répartition par zone
   - Plans 2D
   - Image 3D

5. **Budget détaillé**
   - Tableau récapitulatif
   - Graphiques
   - Détail par poste

6. **Liste de matériaux**
   - Matériaux de construction
   - Équipements
   - Quantités et coûts

7. **Planning vaccinal**
   - Calendrier
   - Types de vaccins
   - Coûts

8. **Besoins opérationnels**
   - Aliments
   - Eau
   - Énergie
   - Main d'œuvre

9. **Projections financières**
   - Chiffre d'affaires
   - Coûts récurrents
   - Rentabilité
   - Point mort

10. **Scénarios**
    - Optimiste
    - Réaliste
    - Pessimiste

11. **Recommandations**
    - Analyse de faisabilité
    - Points d'attention
    - Conseils

12. **Annexes**
    - Hypothèses détaillées
    - Formules de calcul
    - Sources

---

## 9. Paramètres Administrateur

### Panneau de Configuration

**Paramètres modifiables** :
- Coefficients par type d'animal
- Prix unitaires (matériaux, équipements, animaux)
- Coûts de construction par région
- Taux de change (si multi-devises)
- Formules de calcul
- Seuils de recommandation

**Interface** :
- Tableau éditable
- Import/Export CSV
- Réinitialisation aux valeurs par défaut
- Historique des modifications

---

## 10. Technologies Recommandées

### Frontend
- **Framework** : Next.js 14+ (App Router)
- **UI** : React + TypeScript
- **Styling** : Tailwind CSS + shadcn/ui
- **3D** : Three.js + React Three Fiber
- **Graphiques** : Recharts
- **Formulaires** : React Hook Form + Zod
- **Export PDF** : jsPDF ou react-pdf
- **Export DOCX** : docx.js

### Backend
- **API** : Next.js API Routes / Server Actions
- **Base de données** : PostgreSQL (Supabase ou Neon)
- **ORM** : Prisma (optionnel)
- **Authentification** : NextAuth.js (si multi-utilisateurs)

### Déploiement
- **Hébergement** : Vercel
- **Base de données** : Supabase / Neon
- **Stockage fichiers** : Vercel Blob

---

## 11. Phases de Développement

### Phase 1 : MVP
- ✅ Formulaire de saisie
- ✅ Calculs de base (superficie + budget)
- ✅ Affichage des résultats
- ✅ 2-3 types d'animaux

### Phase 2 : Fonctionnalités Avancées
- ✅ Tous les types d'animaux
- ✅ Dashboard complet
- ✅ Graphiques
- ✅ Scénarios

### Phase 3 : Visualisation et Export
- ✅ Visualisation 3D
- ✅ Export PDF/DOCX
- ✅ Rapports complets

### Phase 4 : Optimisation
- ✅ Paramètres administrateur
- ✅ Multi-utilisateurs
- ✅ Historique des projets
- ✅ Comparaison de projets

---

## 12. Exemples de Calculs

### Exemple 1 : 100 Poules Pondeuses

**Entrées** :
- Type : Poules pondeuses
- Nombre : 100
- Date démarrage : 01/06/2025

**Calculs** :

**Superficie** :
\`\`\`
Surface animaux = 100 × 0.25 = 25 m²
Facteur circulation = 1.15
Surface totale = 25 × 1.15 = 28.75 m² ≈ 30 m²

Répartition :
- Bâtiment principal : 25 m²
- Stockage aliments : 3 m²
- Zone technique : 2 m²
\`\`\`

**Budget** :
\`\`\`
Construction : 30 m² × 150 €/m² = 4 500 €
Équipements :
  - 4 abreuvoirs (100/25) × 30 € = 120 €
  - 5 mangeoires (100/20) × 25 € = 125 €
  - 1 silo × 200 € = 200 €
  Total équipements = 445 €
  
Animaux : 100 × 5 € = 500 €

Aliments (2 mois) :
  - Consommation/jour : 100 × 0.110 = 11 kg
  - 60 jours : 11 × 60 = 660 kg
  - Sacs (50 kg) : 660/50 = 14 sacs
  - Coût : 14 × 20 € = 280 €

Vétérinaire : 150 €

Réserve (10% × 3 mois coûts variables) :
  - Coûts mensuels : 280 € (aliments) + 50 € (divers) = 330 €
  - Réserve : 0.10 × (330 × 3) = 99 € ≈ 100 €

BUDGET TOTAL = 4 500 + 445 + 500 + 280 + 150 + 100 = 5 975 €
\`\`\`

**Projections** :
\`\`\`
Production : 100 poules × 0.85 œufs/jour = 85 œufs/jour
CA mensuel : 85 × 30 × 0.15 € = 382.50 €
CA annuel : 382.50 × 12 = 4 590 €

Coûts annuels : 280 × 12 = 3 360 € (aliments) + 600 € (divers) = 3 960 €

Marge brute annuelle : 4 590 - 3 960 = 630 €
ROI : 630 / 5 975 = 10.5%
Point mort : 5 975 / 630 × 12 = 114 mois (non rentable)
\`\`\`

**Recommandation** : ❌ Projet non recommandé (échelle trop petite)

---

### Exemple 2 : 1000 Poulets de Chair

**Entrées** :
- Type : Poulets de chair
- Nombre : 1000
- Date démarrage : 01/07/2025

**Calculs** :

**Superficie** :
\`\`\`
Surface animaux = 1000 × 0.08 = 80 m²
Facteur circulation = 1.15
Surface totale = 80 × 1.15 = 92 m²

Répartition :
- Bâtiment principal : 80 m²
- Stockage aliments : 8 m²
- Zone technique : 4 m²
\`\`\`

**Budget** :
\`\`\`
Construction : 92 m² × 150 €/m² = 13 800 €
Équipements :
  - 34 abreuvoirs × 30 € = 1 020 €
  - 40 mangeoires × 25 € = 1 000 €
  - 2 silos × 200 € = 400 €
  - Ventilation × 500 € = 500 €
  Total équipements = 2 920 €
  
Animaux : 1000 × 2 € = 2 000 €

Aliments (cycle 42 jours) :
  - Consommation/jour : 1000 × 0.090 = 90 kg
  - 42 jours : 90 × 42 = 3 780 kg
  - Sacs : 3 780/50 = 76 sacs
  - Coût : 76 × 20 € = 1 520 €

Vétérinaire : 300 €

Réserve : 0.10 × (1 520 + 200) × 3 = 516 €

BUDGET TOTAL = 13 800 + 2 920 + 2 000 + 1 520 + 300 + 516 = 21 056 €
\`\`\`

**Projections** :
\`\`\`
Production : 1000 poulets × 2.5 kg × 0.92 (taux survie) = 2 300 kg
CA : 2 300 kg × 3.5 €/kg = 8 050 € (par cycle)

Cycles/an : 365/42 ≈ 8.7 cycles
CA annuel : 8 050 × 8 = 64 400 €

Coûts annuels : 1 520 × 8 + 2 000 × 8 + 300 × 8 = 30 560 €

Marge brute annuelle : 64 400 - 30 560 = 33 840 €
ROI : 33 840 / 21 056 = 160%
Point mort : 21 056 / 33 840 × 12 = 7.5 mois
\`\`\`

**Recommandation** : ✅ Projet recommandé (rentable)

---

## 13. Notes Finales

### Principes Clés

1. **Automatisation maximale** : L'utilisateur ne saisit que le strict minimum
2. **Transparence** : Toutes les formules et hypothèses sont visibles et modifiables
3. **Professionnalisme** : Rapports de qualité exportables
4. **Pédagogie** : Explications claires pour chaque calcul
5. **Flexibilité** : Paramètres ajustables par région/contexte

### Points d'Attention

- Valider toutes les entrées utilisateur
- Gérer les cas limites (0 animaux, dates invalides)
- Afficher des messages d'erreur clairs
- Sauvegarder les projets (si authentification)
- Permettre la modification des hypothèses
- Responsive design (mobile, tablette, desktop)
- Performance (calculs rapides, 3D fluide)
- Accessibilité (WCAG 2.1)

### Évolutions Futures

- Multi-langues (anglais, espagnol)
- Multi-devises
- Comparaison de projets
- Historique et suivi
- Intégration avec des APIs de prix (aliments, animaux)
- Module de gestion post-création (suivi réel vs prévisionnel)
- Communauté / Forum
- Marketplace de consultants

---

**Version** : 1.0  
**Date** : 2025-01-10  
**Auteur** : Spécifications pour Application de Faisabilité de Ferme d'Élevage
