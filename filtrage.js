const produits=[{nom:"Pomme", prix:3},{nom:"Banane",prix:2},{nom:"Kiwi", prix:5},{nom:"Mangue", prix:8}];

function filtrerProduits(tableau, callback) {
    let resultat = [];
    for (let i = 0; i < tableau.length; i++) {
        if (callback(tableau[i])) {
            resultat.push(tableau[i]);
        }
    }
    return resultat;
}

const produitsFiltres = filtrerProduits(produits, function(produit) {
    return produit.prix < 5;
});

produitsFiltres.forEach(produit => console.log(produit.nom, produit.prix));

