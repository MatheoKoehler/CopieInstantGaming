const jeux = [
    { nom: "Slay the Spire 2", prix: 19.99, discount: 15, genre: "tour par tour", image:"slay-the-spire-2-pc-mac-steam-cover.jpg" },
    { nom: "Yakuza 0", prix: 9.99, discount: 70, genre: "action", image:"yakuza-0-pc-steam-cover.jpg" },
    { nom: "Baldur's Gate 3", prix: 49.99, discount: 20, genre: "tour par tour", image:"baldur-s-gate-3-pc-jeu-gog-com-cover.jpg" }
];

const listTrendingItems = document.getElementById("list-trending-items");


// ÉTAPE 2 : afficher produits[0].nom dans #resultats avec textContent.
// Puis afficher les 4 produits avec forEach(), createElement() et appendChild().

jeux.forEach(article => {
    const item = document.createElement("article");
    item.classList.add("item");

    item.innerHTML = `
        <a class="item-link" href="#">
            <img class="item-cover-img" src="/src/images/${article.image}" alt="${article.nom}" />
            <div class="item-discount">-${article.discount}%</div>
        </a>
        <div class="information">
            <h3 class="item-title">${article.nom}</h3>
            <p class="item-price">${article.prix}€</p>
        </div>
    `;

    listTrendingItems.appendChild(item);
});

// ÉTAPE 3 : utiliser filter() pour n'afficher que les jeux d'un certain genre
// puis les accessoires, dans #resultats.

const categorieSelect = document.getElementById("categorie");

categorieSelect.addEventListener("change", () => {
    const selectedGenre = categorieSelect.value;
    listTrendingItems.innerHTML = "";
    const filteredJeux = selectedGenre === "all" ? jeux : jeux.filter(article => article.genre === selectedGenre);
    filteredJeux.forEach(article => {
        const item = document.createElement("article");
        item.classList.add("item");
        item.innerHTML = `
            <a class="item-link" href="#">
                <img class="item-cover-img" src="/src/images/${article.image}" alt="${article.nom}" />
                <div class="item-discount">-${article.discount}%</div>
            </a>
            <div class="information">
                <h3 class="item-title">${article.nom}</h3>
                <p class="item-price">${article.prix}€</p>
            </div>
        `;
        listTrendingItems.appendChild(item);
    });
});



// ÉTAPE 4 : écouter "change" sur #categorie et actualiser les cartes.
// Chaque carte a un attribut data-id : retrouve l'objet correspondant,
// puis utilise la propriété hidden pour afficher/masquer la carte.
// Mets également à jour le texte de #compteur.

// BONUS : affiche le total des prix des produits visibles dans la page.