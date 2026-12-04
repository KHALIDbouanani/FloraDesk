export function rechercherPlantes(plants, input = false) {
    if (input == false) return plants
    const texte = input.toLowerCase()
    return plants.filter(plante => { return plante.name.toLowerCase().includes(texte) || plante.scientificName.toLowerCase().includes(texte)})
}

export function filtrerParCategorie(plants, categorie = false) {
    if (categorie == false) return plants
    return plants.filter(plante => { return plante.category === categorie})
}

export function trierPlantes(plants, tri) {
    const copie = [...plants]
    if (tri == "name-asc") copie.sort((a, b) => a.name.localeCompare(b.name));
    if (tri == "name-desc") copie.sort((a, b) => b.name.localeCompare(a.name));
    if (tri == "price-asc") copie.sort((a, b) => a.price - b.price);
    if (tri == "price-desc") copie.sort((a, b) => b.price - a.price);
    if (tri == "qty-asc") copie.sort((a, b) => a.quantity - b.quantity);
    if (tri == "qty-desc") copie.sort((a, b) => b.quantity - a.quantity);

    return allPlants
}

export function filtres(plants, recherche, categorie, tri) {
    let resultat = rechercherPlantes(plants, recherche)
    resultat = filtrerParCategorie(resultat, categorie)
    resultat = trierPlantes(resultat, tri)
    return resultat
}