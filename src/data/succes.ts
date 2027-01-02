/**
 * Les succès du serveur (Kruacent-Exiled v2.2.4).
 *
 * Seuls les succès visibles en jeu sont listés : les succès cachés n'apparaissent
 * nulle part sur le wiki, ils se découvrent en jouant.
 *
 * Pour ajouter un succès : copiez une ligne et changez les valeurs.
 * - nom      : le nom exact affiché en jeu
 * - objectif : ce qu'il faut faire, en français
 * - compteur : (optionnel) nombre à atteindre, pour les succès qui se cumulent d'une partie à l'autre
 * - astuce   : (optionnel) une précision utile
 * - liens    : (optionnel) pages du wiki liées
 */

export interface Succes {
  nom: string;
  objectif: string;
  compteur?: string;
  astuce?: string;
  liens?: { texte: string; to: string }[];
}

const I = '/docs/kruacent-exiled/custom-item/';
const R = '/docs/kruacent-exiled/custom-role/';
const S = '/docs/kruacent-exiled/scp/';
const M = '/docs/kruacent-exiled/miscellaneous/';

export const succes: Succes[] = [
  { nom: 'A Long Way', objectif: 'Ouvrir 1 500 portes.', compteur: '1 500', astuce: 'Le compteur continue d\'une partie à l\'autre.' },
  { nom: 'Unlimited Access', objectif: 'Obtenir une Omni-Card.' },
  { nom: 'Collector', objectif: 'Ramasser les 12 types de cartes d\'accès dans la même partie.', astuce: 'Seules les cartes ramassées au sol ou dans un casier comptent, pas celle que vous avez en apparaissant.' },
  { nom: 'Kaboom? Kaboom', objectif: 'Vous tuer avec votre propre explosion.' },
  { nom: '(Kaboom? Kaboom)²', objectif: 'Vous tuer 10 fois avec votre propre explosion.', compteur: '10', astuce: 'Le compteur continue d\'une partie à l\'autre.' },
  { nom: 'Sorry Guys...', objectif: 'Réapparaître seul dans une vague de renforts.', liens: [{ texte: 'Renforts', to: M + 'renforts' }] },
  { nom: 'Unoptimal resource management', objectif: 'Mourir moins de 10 secondes après avoir été réanimé par un Défibrillateur.', liens: [{ texte: 'Defibrilator', to: I + 'defibrilator' }] },
  { nom: 'The Best Way To Go', objectif: 'Mourir par la meilleure porte du serveur.' },
  { nom: 'I love when you go up and down baby', objectif: 'Appeler tous les ascenseurs de la carte depuis l\'intérieur, au moins une fois dans la même partie.' },
  { nom: 'Holy hell, Actual KGB Agent', objectif: 'Rester à côté d\'un SCP pendant 3 minutes d\'affilée sans mourir.', astuce: 'SCP-079 et les zombies de SCP-049 ne comptent pas.' },
  { nom: 'The King Of Skill', objectif: 'Pendant une panne des portes, être coincé seul avec un SCP dans une salle et survivre jusqu\'à la fin de la panne.', liens: [{ texte: 'Pannes du Site', to: '/docs/kruacent-exiled/map/pannes' }] },
  { nom: 'Betray pills? More like Betray pharmacy', objectif: 'Être Garde, Scientifique, Classe-D, MTF et Chaos dans une seule vie.' },
  { nom: '...but I don\'t need you', objectif: 'Être le seul humain en vie quand la deadman se déclenche.' },
  { nom: 'Dark Place', objectif: "En tant qu'humain, être envoyé dans la dimension de poche alors que vous et SCP-106 êtes dans une salle sans lumière.", liens: [{ texte: 'Pannes du Site', to: '/docs/kruacent-exiled/map/pannes' }, { texte: 'SCP-106', to: S + 'scp-106' }] },
  { nom: 'Moon Walk', objectif: 'Toucher tous les joueurs du serveur avec une seule Low Gravity Grenade.', liens: [{ texte: 'Low Gravity Grenade', to: I + 'low-gravity-grenade' }] },
  { nom: 'Nahh I quit', objectif: 'Prendre des Divine Pills en étant le dernier humain en vie et en mourir.', liens: [{ texte: 'Divine Pills', to: I + 'divine-pills' }] },
  { nom: 'scanning', objectif: 'Détecter tous les autres joueurs du serveur avec un seul M-Scan.', liens: [{ texte: 'M-Scan', to: I + 'm-scan' }] },
  { nom: 'The Red Cross', objectif: 'Réanimer un SCP avec le Défibrillateur.', liens: [{ texte: 'Defibrilator', to: I + 'defibrilator' }] },
  { nom: 'That\'s a warcrime', objectif: 'Réanimer un zombie de SCP-049 avec le Défibrillateur, puis le tuer dans les 5 secondes.', liens: [{ texte: 'Defibrilator', to: I + 'defibrilator' }] },
  { nom: 'Bring in the reinforcement', objectif: 'En Pacifiste, vous échapper et faire réapparaître quelqu\'un.', liens: [{ texte: 'Pacifiste', to: R + 'Human/Pacifist' }] },
  { nom: 'The most employed of them all', objectif: 'En Zone Manager, ouvrir tous les checkpoints et obtenir votre carte bien méritée.', liens: [{ texte: 'Zone Manager', to: R + 'Scientist/ZoneManager' }] },
  { nom: 'Naked Speed', objectif: 'En DBoyInShape, vous échapper sans avoir rien ramassé (les munitions ne comptent pas).', liens: [{ texte: 'DBoyInShape', to: R + 'Class-D/DBoyInShape' }] },
  { nom: 'Peaceful Win', objectif: 'En Négociateur, être encore en vie à la fin de la partie sans avoir blessé personne ni tiré un seul coup.', liens: [{ texte: 'Négociateur', to: R + 'ChaosInsurgency/Negotiator' }] },
  { nom: 'The Last Hope', objectif: 'En Russe, faire tomber des True Divine Pills d\'une de vos lootbox, puis les utiliser en étant le dernier humain en vie.', liens: [{ texte: 'Russe', to: R + 'ChaosInsurgency/Russe' }, { texte: 'Gamble Lootbox', to: '/docs/kruacent-exiled/custom-ability/Gamble Lootbox' }, { texte: 'True Divine Pills', to: I + 'true-divine-pills' }] },
  { nom: 'Stronger than the casino', objectif: 'En Gamble Addict, lancer 15 pièces sans mourir.', liens: [{ texte: 'Gamble Addict', to: R + 'Scientist/GambleAddict' }, { texte: 'Gambling Coin', to: M + 'gambling-coin' }] },
  { nom: 'BlitzNeck', objectif: 'En tant que SCP-173, tuer 5 personnes en 20 secondes.', liens: [{ texte: 'SCP-173', to: S + 'scp-173' }] },
  { nom: 'Speedrun', objectif: 'En SCP, gagner la partie avant le premier respawn.' },
  { nom: 'Deserved Victory', objectif: 'En SCP-106, gagner alors que tous ceux qui sont entrés dans votre dimension de poche en sont ressortis.', liens: [{ texte: 'SCP-106', to: S + 'scp-106' }] },
  { nom: 'I\'ve avenged you father', objectif: 'Gagner une partie en étant SCP-049-2 et être le seul SCP restant.', liens: [{ texte: 'SCP-049', to: S + 'scp-049' }] },
];
