import { chargeDonnees } from './api.js';
import { initPagination } from './pagination.js';
import { filtres } from './filtrage.js'
import { sauvegarder, charger } from './localStorage.js'

const container = document.getElementById("stock-container");
const paginationContainer = document.getElementById('pagination-container');
const searchInput = document.getElementById("search-input");
const filterCategory = document.getElementById('filter-category');
const sortBy = document.getElementById("sort-by")
const form = document.getElementById("plant-form")
const formTitre = document.getElementById("form-title");
const btnSubmit = document.getElementById("btn-submit")

const regexNom = /^[A-Za-zÀ-ÿ\s]+$/
const regexScient = /^[A-Za-zÀ-ÿ-\s]+$/;
const regexNum = /^\d+(\.\d+)?$/
const regexUrl = /^https?:\/\/.+\..+$/i;

let allPlants = []

function refresh() {
    sauvegarder(allPlants)

    let resultat = filtres(allPlants,searchInput.value,filterCategory.value,sortBy.value)
    if (resultat.length == 0) {
        container.innerHTML = `<div class="col-span-full text-center py-10 bg-white border border-slate-200 rounded-xl">
            <p class="text-slate-500 font-semibold">Aucune plante ne correspond à votre recherche.</p>
        </div>`
        paginationContainer.innerHTML = ""
        return
    }
    initPagination(resultat)
}


try {
    const data = await chargeDonnees("./Data/plants.json")
    console.log("plantes chargees :", data.plants.length)
    
    const sauvegarde = charger()

    if (sauvegarde) {
        allPlants = sauvegarde
    } else {
        allPlants = data.plants
    }
    if (data.plants.length > 0) {
        allPlants = data.plants
        searchInput.addEventListener("input", refresh)
        filterCategory.addEventListener("change", refresh);
        sortBy.addEventListener("change", refresh)
        
        refresh()
    } else {
        container.innerHTML = `<div class="col-span-full text-center py-10 bg-white border border-slate-200 rounded-xl">
        <p class="text-slate-500 font-semibold">L'inventaire est vide.</p>
        </div>`;
    }
} catch (error) {
    console.error(error)
    container.innerHTML = `<div class="text-center py-3 bg-red-50 border rounded-xl">
    <p class="text-red-600 font-bold">Erreur de chargement de l'inventaire.</p>
    </div>`
}
function ajouterPlante(plante) {
    const nouvelId = "plt-" + String(allPlants.length + 1)
    plante.id = nouvelId
    allPlants.push(plante)
    refresh()
}

function modifierPlante(id, nouvellesDonnees) {
    const i = allPlants.findIndex(p => p.id === id);
    if (i == -1) return
    for (let key in nouvellesDonnees) {
        allPlants[i][key] = nouvellesDonnees[key]
    }
    refresh()
}

function supprimerPlante(id) {
    const plante = allPlants.find(p => p.id === id)
    if (plante !== undefined) {
        const i = allPlants.indexOf(plante)
        allPlants.splice(i, 1)
    }
    refresh()
}

let idEnCours = null;

form.addEventListener("submit",(e) => {
    e.preventDefault()
    
    const donnees = {
        name: document.getElementById("nom").value.trim(),
        scientificName: document.getElementById("nomScientifique").value.trim(),
        category: document.getElementById("categorie").value,
        exposition: document.getElementById("exposition").value,
        quantity: document.getElementById("quantite").value.trim(),
        price: document.getElementById("prix").value.trim(),
        image: document.getElementById("imageUrl").value.trim()
    }
    
    const erreurs = []
    if (!regexNom.test(donnees.name)) erreurs.push("Le nom doit contenir uniquement des lettres.");
    if (!regexScient.test(donnees.scientificName)) erreurs.push("Le nom scientifique doit contenir uniquement des lettres et des tirets.")
        if (!donnees.category) erreurs.push("Veuillez choisir une catégorie.");
    if (!donnees.exposition) erreurs.push("Veuillez choisir une exposition.");
    if (!regexNum.test(donnees.quantity) || Number(donnees.quantity) < 0) erreurs.push("La quantité doit être un nombre ≥ 0.");
    if (!regexNum.test(donnees.price) || Number(donnees.price) < 0) erreurs.push("Le prix doit être un nombre ≥ 0.");
    if (!regexUrl.test(donnees.image)) erreurs.push("L'URL de l'image est invalide.");
    if (erreurs.length > 0) {
        alert("Erreurs :\n" + erreurs.join("\n"))
        return
    }
    
    const plante = {
        name: donnees.name,
        scientificName: donnees.scientificName,
        category: donnees.category,
        exposition: donnees.exposition,
        quantity: Number(donnees.quantity),
        price: Number(donnees.price),
        image: donnees.image,
        watering: "Modéré"
    }
    
    
    if (idEnCours) {
        modifierPlante(idEnCours, plante)
        idEnCours = null
        formTitre.textContent = "Ajouter une nouvelle plante"
        btnSubmit.textContent = "Ajouter au stock"
    } else {
        ajouterPlante(plante);
    }
    
    form.reset()
})

container.addEventListener("click",(e) => {
    const btnModifier = e.target.closest(".btn-modifier")
    const btnSupprimer = e.target.closest(".btn-supprimer");
    
    if (btnModifier) {
        const id = btnModifier.dataset.id
        const plante = allPlants.find(p => p.id === id)

        document.getElementById("nom").value = plante.name
        document.getElementById("nomScientifique").value = plante.scientificName || ""
        document.getElementById("categorie").value = plante.category
        document.getElementById("exposition").value = plante.exposition || ""
        document.getElementById("quantite").value = plante.quantity
        document.getElementById("prix").value = plante.price;
        document.getElementById("imageUrl").value = plante.image || ""
        
        idEnCours = id
        formTitre.textContent = "Modifier les informations d'une plante"
        btnSubmit.textContent = "Enregistrer les modifications"

        window.scrollTo({ top: document.body.scrollHeight})
    }
    
    if (btnSupprimer) {
        const id = btnSupprimer.dataset.id
        if (confirm("Voulez-vous vraiment supprimer cette plante ?")) {
            supprimerPlante(id)
        }
    }
})