---
sidebar_position: 1050
title: SCP-1050-KR (True Divine Pills)
tags:
    - Soin
    - Respawn
description: Version purifiée capable de résurrection de masse.
date: 2025-11-30
hide_table_of_contents: true
sidebar_custom_props:
  addedIn: "2.0.0"
---

import SCPImage from '@site/src/components/docs/SCPImage.tsx'
import ACSHeader from '@site/src/components/docs/ACSHeader.tsx'
import Sons from '@site/src/components/docs/Sons';
import TruePillsItem from '@site/static/img/doc/TrueDivinePills.jpg'

<ACSHeader 
  item="SCP-1050-KR" 
  name="True Divine Pills"
  ObjectClass="THAUMIEL"
  Level="5"
  Disruption="EKHI"
  itemColor="#FFD700"
  credits={[
    { role: "MIRACLE ALCHIMIQUE", name: "Dr. Patrique" },
    { role: "CAUCHEMAR ADMINISTRATIF", name: "Manager Maël" },
  ]}
/>

# SCP-1050-KR : "True Divine Pills"

<SCPImage
  src={TruePillsItem}
  alt="True Divine Pills"
  width="500px"
  caption="La forme parfaite de SCP-1047. Pure à 99.9%."
  type="normal"
/>

## 1. Perfectionnement

**SCP-1050-KR** est le résultat du raffinement extrême de **[SCP-1047-KR (Divine Pills)](./divine-pills)**.
Alors que la version originale est instable et dangereuse (25% de mortalité), cette version "True" représente l'apogée des travaux du **Dr. Patrique**.

En passant l'original dans **SCP-914** sur le réglage *Very Fine*, les impuretés mortelles sont filtrées. Il ne reste qu'une essence divine pure capable de réaliser l'impossible : inverser l'entropie locale à grande échelle.
En termes simples : cela ne ramène pas une personne. Cela ramène **tout le monde**.

**Le Problème de Maël :**
Le Manager Maël déteste cet objet. Non pas parce qu'il est dangereux, mais parce que *"Quand je viens de signer 20 certificats de décès et de payer les primes aux veuves, voir ces 20 imbéciles revenir à la cantine 30 secondes plus tard me fait passer pour un fraudeur fiscal."*

### Obtention

Cet objet n'existe pas à l'état naturel.

| Input | Réglage | Probabilité | Résultat |
| :--- | :--- | :--- | :--- |
| **[SCP-1047-KR (Divine Pills)](./divine-pills)** | **Very Fine** | **10 %** | **SCP-1050-KR** |

---

## 2. Le Miracle de Masse

:::danger PUISSANCE MAXIMALE
Cet objet est un "Game Changer". Il consomme l'item pour faire respawn **TOUS** les spectateurs en attente.
:::

### A. Le Mode de Déploiement
Avant de manger la pilule, vous devez choisir OÙ l'armée va apparaître.
Pour changer de mode, appuyez sur la touche **Lâcher l'item (Drop)**.

| Mode | Message affiché | Effet au moment du soin |
| :--- | :--- | :--- |
| **TP ACTIVÉ** | *« Les joueurs vont apparaître sur toi »* | Les spectateurs apparaissent **SUR VOUS**. |
| **TP DÉSACTIVÉ** (Défaut) | *« Les joueurs ne vont pas apparaître sur toi »* | Les spectateurs apparaissent à leur **Spawn Naturel** |

### B. La Consommation
Une fois mangée (Clic Gauche) :
1.  **Vérification :** S'il n'y a aucun spectateur, l'item n'est pas consommé (*« Pas de joueur à faire réapparaître »*).
2.  **Résurrection :** **100% des morts** reviennent à la vie.
3.  **Recrutement :** Ils rejoignent VOTRE équipe.
    * Si vous êtes **MTF** ➔ Ils deviennent **NTF Private**.
    * Si vous êtes **Chaos** ➔ Ils deviennent **Chaos Rifleman**.
4.  **Bilan :** un message vous indique combien de joueurs vous avez ramenés (*« Tu as fait réapparaître 12 »*). La pilule disparaît, une seule utilisation.
5.  **Annonce :** un son prévient **tous les joueurs du serveur**, où qu'ils soient.

<Sons titre="Le son" sons={[
  { src: '/audio/true-divine-pills.ogg', nom: "Résurrection de masse", quand: "Quelqu'un vient d'utiliser des True Divine Pills. Tout le serveur l'entend" },
]} />

---

## 3. Rapport d'Incident : "L'Armée d'un Seul Homme"

**Contexte :** Le Site-19 est tombé. Les SCPs ont tué tout le monde. Il ne reste que le Capitaine Romain (MTF) caché dans la salle 914.
**Spectateurs :** 25 personnes en attente.

> **< Début de l'enregistrement >**
>
> **Radio (Dr. Patrique) :** "Romain ? Vous êtes le dernier. SCP-173 et SCP-096 sont derrière la porte. C'est fini."
>
> **Cpt. Romain :** "Non Doc. La machine vient de finir. La pilule jaune brille... elle est différente."
>
> **Radio (Dr. Patrique) :** "C'est la True Divine ! Romain, écoutez-moi ! Jetez-la par terre une fois pour activer la balise, puis avalez-la !"
>
> **Cpt. Romain :** "Compris. *[Bruit de drop]* Mode TP activé. À la vôtre."
>
> *[Bruit de déglutition.]*
>
> *[Soudain, un tonnerre sonore déchire la réalité. La petite salle de 914 se remplit instantanément.]*
>
> **Voix Multiples :** "Garde à vous !" / "On est où ?" / "J'étais mort !"
>
> **Cpt. Romain :** "BIENVENUE CHEZ LES VIVANTS ! VOUS ÊTES TOUS DANS MON ESCQUADE MAINTENANT ! EN JOUE !"
>
> *[La porte s'ouvre. SCP-173 entre, s'attendant à trouver une victime isolée. Il se retrouve face à 26 canons de fusils E-11 braqués sur lui.]*
>
> **Cpt. Romain :** "FEU À VOLONTÉ !"
>
> **< Fin de l'enregistrement >**

---

## 4. Note de Service RH

:::warning MÉMO DE MAËL
"À l'attention du personnel.
L'utilisation de SCP-1050-KR constitue un cauchemar logistique.
Hier, nous avions 0 survivants. J'ai annulé la commande de repas du soir.
Une minute plus tard, le Capitaine Romain a utilisé la pilule, et nous avions 30 survivants affamés.
La cuisine a dû servir des boîtes de conserve pour chien.

Dorénavant, si vous comptez ressusciter tout le serveur, prévenez la cantine **AVANT**."
:::