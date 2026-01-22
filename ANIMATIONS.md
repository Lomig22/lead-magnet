# 🎬 Guide des Animations - Leadmagnet.io

Ce document décrit toutes les animations implémentées sur la landing page pour maximiser l'engagement et la conversion.

## 📋 Table des Matières

1. [Animations du Hero](#animations-du-hero)
2. [Timeline Interactive](#timeline-interactive)
3. [Cartes Interactives](#cartes-interactives)
4. [Scénario de Conversion](#scénario-de-conversion)
5. [CTAs et Boutons](#ctas-et-boutons)
6. [Formulaire](#formulaire)
7. [Effets de Scroll](#effets-de-scroll)
8. [Configuration](#configuration)

---

## 🎭 Animations du Hero

### Soulignement Dynamique
**Élément** : `.text-accent` dans le titre principal  
**Animation** : Ligne rouge qui se dessine de gauche à droite  
**Durée** : 1s (démarre après 500ms)  
**Code** : `initDynamicTextHighlight()`

```css
/* Ligne qui se remplit */
width: 0% → 100%
transition: width 1s ease
```

### Bulles Flottantes
**Éléments** : `::before` et `::after` du `.hero`  
**Animation** : Float vertical avec dégradé radial  
**Durée** : 15-20s infinite  
**Couleur** : rgba(239, 68, 68, 0.03-0.05)

```css
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
}
```

### Compteurs Animés
**Éléments** : `.trust-number`  
**Animation** : Pulse + scale au scroll  
**Trigger** : Intersection Observer (threshold: 0.5)  
**Code** : `animateTrustNumbers()`

---

## 📍 Timeline Interactive

### Ligne de Progression
**Élément** : `.timeline-progress`  
**Animation** : Height 0% → 100%  
**Durée** : 1.5s ease  
**Trigger** : Scroll dans la section (threshold: 0.1)

### Révélation des Étapes
**Éléments** : `.timeline-item` (x6)  
**Animation** : Fade in + translateY  
**Délai** : 300ms entre chaque étape  
**Code** : `initTimelineAnimation()`

```javascript
setTimeout(() => {
    item.classList.add('revealed');
}, index * 300);
```

### Dots Pulsants
**Éléments** : `.timeline-dot`  
**Animation** : Scale 1 ↔ 1.05  
**Durée** : 1.5s infinite ease-in-out  
**Effet** : Box-shadow qui pulse aussi

### Stats Bar
**Éléments** : `.stat-number` (x3)  
**Animation** : Comptage de 0 à valeur cible  
**Durée** : 2s  
**Valeurs** : 90, 150, 100  
**Code** : `initAnimatedStats()`

```javascript
function animateCounter(element, target, duration) {
    const increment = target / (duration / 16);
    // Animation frame par frame
}
```

---

## 🎴 Cartes Interactives

### Effet Tilt 3D
**Éléments** : `.problem-card`, `.benefit-card`, `.bloc-card`  
**Trigger** : `mousemove`  
**Calcul** : Position relative du curseur → rotation X/Y  
**Code** : `initInteractiveHoverEffects()`

```javascript
const rotateX = (y - centerY) / 20;
const rotateY = (centerX - x) / 20;
card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
```

### Révélation en Cascade
**Problem Cards** : `slideInLeft` avec stagger 100ms  
**Benefit Cards** : `slideInLeft` avec stagger 100ms  
**Bloc Cards** : `slideInRight` avec stagger 150ms  

### Animations d'Icônes
**Au hover** :
- Problem cards : rotate(360deg) scale(1.1)
- Benefit cards : scale(1.15) rotate(-5deg) + float infinite
- Bloc numbers : scale(1.2) avec text-shadow glow

### Bounce au Clic
**Éléments** : `.problem-card`  
**Trigger** : `click`  
**Animation** : bounce (0.6s)  
**Reset** : Automatique après 600ms

---

## 📈 Scénario de Conversion

### Flèches Animées
**Éléments** : `.scenario-arrow`  
**Animation** : Pulse (scale 1 ↔ 1.05)  
**Durée** : 2s infinite

### Barres de Progression
**Éléments** : `.scenario-step::after`  
**Animation** : width 0% → 80%  
**Durée** : 0.8s ease  
**Trigger** : Classe `.active` ajoutée au scroll

### Hover Élévation
**Éléments** : `.scenario-step`  
**Animation** : translateY(-5px) + scale(1.02)  
**Transition** : 0.3s ease

---

## 🔴 CTAs et Boutons

### Float Continue
**Éléments** : `.btn-primary`  
**Animation** : float (translateY ±10px)  
**Durée** : 3s infinite  
**Délai** : Décalé de 0.5s entre chaque bouton

### Glow Effect
**Trigger** : `mouseenter`  
**Animation** : Box-shadow qui pulse  
**Durée** : 2s infinite  
**Couleur** : Rouge avec opacity variable

```css
@keyframes glow {
    0%, 100% { box-shadow: 0 0 5px var(--primary-red-light); }
    50% { box-shadow: 0 0 20px var(--primary-red), 0 0 30px var(--primary-red-light); }
}
```

### Pulse d'Attention
**Fréquence** : Toutes les 10 secondes  
**Durée** : 0.8s  
**Code** : `initCTAAttentionGrabber()`

### Click Feedback
**Animation** : scale(0.98)  
**Durée** : Instantané  
**Reset** : Au mouseup

---

## 📝 Formulaire

### Focus Scale
**Trigger** : `focus` sur input/select  
**Animation** : Parent `.form-group` → scale(1.02)  
**Reset** : `blur`

### Pulse on Input
**Trigger** : `input` event (quand la valeur change)  
**Animation** : pulse (0.3s)  
**Code** : `initFormFieldAnimations()`

### Success Animation
**Trigger** : Soumission réussie  
**Animation** : Notification slide in + fade  
**Durée** : 5 secondes (auto-disparaît)

### Loading State
**Bouton** : Texte change + disabled  
**Animation** : Scale légère + opacity  
**Texte** : "Envoi en cours..."

---

## 📊 Effets de Scroll

### Barre de Progression
**Position** : Fixed top  
**Height** : 3px  
**Couleur** : Gradient rouge  
**Calcul** : `(scrollTop / totalHeight) * 100`  
**Code** : `initScrollProgress()`

### Fade In Sections
**Éléments** : Toutes les `.section`  
**Animation** : Fade + translateY(30px → 0)  
**Durée** : 0.6-0.8s  
**Trigger** : Intersection Observer (threshold: 0.1)

### Scroll Reveal
**Éléments** : Cards, items, boxes  
**Classe** : `.scroll-reveal` → `.revealed`  
**Délai** : Variable selon la position

---

## ⚙️ Configuration

### Variables CSS Clés

```css
:root {
    --transition: all 0.3s ease;
    --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    --primary-red: #EF4444;
}
```

### Keyframes Principales

| Nom | Usage | Durée |
|-----|-------|-------|
| `float` | Éléments flottants | 3s |
| `pulse` | Attention, focus | 2s |
| `bounce` | Feedback, interaction | 0.6s |
| `fadeIn` | Apparition | 1s |
| `scaleIn` | Révélation | 0.5s |
| `slideInLeft` | Entrée gauche | 0.6-0.8s |
| `slideInRight` | Entrée droite | 0.7s |
| `glow` | Effet lumineux | 2s |
| `shimmer` | Brillance | 3s |

### Fonctions JavaScript

| Fonction | Déclenchement | Performance |
|----------|---------------|-------------|
| `initScrollReveal()` | DOMContentLoaded | IO |
| `initTimelineAnimation()` | Scroll section | IO |
| `initAnimatedStats()` | Scroll stats | IO |
| `initInteractiveHoverEffects()` | mousemove | RAF |
| `initCTAAttentionGrabber()` | setInterval | Leger |
| `initScrollProgress()` | scroll | RAF |

**IO** = Intersection Observer  
**RAF** = RequestAnimationFrame

---

## 🎯 Bonnes Pratiques Appliquées

### Performance
- ✅ Animations CSS3 (GPU accelerated)
- ✅ Intersection Observer (pas de scroll listener)
- ✅ RequestAnimationFrame pour les animations JS
- ✅ will-change pour les éléments animés
- ✅ Throttling/Debouncing non nécessaire grâce à IO

### UX
- ✅ Animations subtiles (pas trop agressives)
- ✅ Durées cohérentes (0.3-0.8s)
- ✅ Feedback visuel immédiat
- ✅ Respect des préférences motion

### Accessibilité
- ✅ Respecte `prefers-reduced-motion`
- ✅ Focus visible maintenu
- ✅ Pas de clignotement rapide
- ✅ Contraste préservé

---

## 🔧 Personnalisation

### Désactiver une Animation

```javascript
// Dans script.js, commenter la ligne :
// initTimelineAnimation();
```

### Modifier une Durée

```css
/* Dans style.css */
.timeline-progress.active {
    transition: height 2s ease; /* Au lieu de 1.5s */
}
```

### Ajouter un Délai

```javascript
setTimeout(() => {
    element.classList.add('revealed');
}, 500); // 500ms de délai
```

---

**Développé pour maximiser l'engagement et la conversion 🚀**
