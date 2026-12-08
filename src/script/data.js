const jeux = [
    { nom: "Slay the Spire 2", prix: 19.99 },
    { nom: "Yakuza 0", prix: 9.99 },
    { nom: "Baldur's Gate 3", prix: 49.99 }
];

// Exercice A — Afficher le premier jeu
console.log(jeux[0].nom);

// Exercice B — Afficher tous les noms
jeux.forEach(function(jeu) {
    console.log(jeu.nom);
});

// Exercice C — Afficher les noms et les prix
jeux.forEach(function(jeu) {
    console.log(jeu.nom + " : " + jeu.prix + " €");
});

// Exercice D — Filtrer les jeux
const jeuxPasChers = jeux.filter(function(jeu) {
    return jeu.prix < 20;
});
console.log(jeuxPasChers);