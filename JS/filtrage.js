export function rechercherPlantes(plants, terme) {
    if (!terme) return plants
    const texte = terme.toLowerCase()
    return plants.filter(function (plante) {
        const nomOk = plante.name.toLowerCase().includes(texte)
        const scientOk = plante.scientificName ? plante.scientificName.toLowerCase().includes(texte): false
        return nomOk || scientOk
    })
}

export function filtrerParCategorie(plants, categorie) {
    if (!categorie) return plants
    return plants.filter(function (plante) {
        return plante.category === categorie
    })
}

export function trierPlantes(plants, tri) {
    const copie = [...plants]
    if (tri == "name-asc") copie.sort((a, b) => a.name.localeCompare(b.name));
    if (tri == "name-desc") copie.sort((a, b) => b.name.localeCompare(a.name));
    if (tri == "price-asc") copie.sort((a, b) => a.price - b.price);
    if (tri == "price-desc") copie.sort((a, b) => b.price - a.price);
    if (tri == "qty-asc") copie.sort((a, b) => a.quantity - b.quantity);
    if (tri == "qty-desc") copie.sort((a, b) => b.quantity - a.quantity);

    return copie
}

export function appliquerFiltres(plants, recherche, categorie, tri) {
    let resultat = rechercherPlantes(plants, recherche)
    resultat = filtrerParCategorie(resultat, categorie)
    resultat = trierPlantes(resultat, tri)
    return resultat
}