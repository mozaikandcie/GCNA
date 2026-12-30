/* Configuration modifiable sans toucher au reste du code. */
window.GCNA_CONFIG = {
  // Date de début / fin de l'événement (heure de Lormont, UTC+1 en décembre ; indépendant du fuseau du visiteur)
  start: new Date('2027-12-18T11:00:00+01:00'),
  end: new Date('2027-12-19T01:00:00+01:00'),

  // Mode du site :
  //  'avant' = édition en préparation, inscriptions ouvertes (blocs .only-avant : inscription, jeux, plats, grille horaire…)
  //  'apres' = entre deux éditions (blocs .only-apres : bilan, « Je note la date », être prévenu·e par e-mail)
  // Penser à mettre à jour les liens HelloAsso de l'édition avant de repasser en 'avant'.
  mode: 'apres',

  // Preloader : durée minimale d'affichage (ms). Calée sur l'animation du titre (fin à ~2,0 s dans css/styles.css)
  // + ~1 s de lecture. Il reste plus longtemps si le chargement n'est pas terminé (max = durée + 2 s, au moins 6 s).
  preloaderMin: 3000,

  // Rappel par e-mail (pop-up « Je note la date »).
  // Tant que cette URL est vide, le bloc « Rappel par e-mail » reste masqué.
  // reminder.php (hébergement PHP, ex. Hostinger) envoie l'adresse à contact@gcna.fr ; il ne fonctionne pas sur Vercel.
  // Désactivé le 30/12/2026 : remplacé par le formulaire Google « Je veux être informé·e » (liens dans index.html),
  // pour n'avoir qu'une seule liste de contacts. Remettre 'reminder.php' pour réactiver.
  reminderEndpoint: '',

  // Page de l'événement partagée via le bouton « Partager »
  shareUrl: '',   // vide = adresse de la page courante
};
