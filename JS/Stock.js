import { chargeDonnees } from './api.js';
import { initPagination } from './pagination.js';
import { appliquerFiltres } from './filtrage.js'

const container = document.getElementById("stock-container");
const paginationContainer = document.getElementById('pagination-container');
const searchInput = document.getElementById("search-input");
const filterCategory = document.getElementById('filter-category');
const sortBy = document.getElementById("sort-by");

let allPlants = []

function refresh() {
    let resultat = appliquerFiltres(allPlants,searchInput.value,filterCategory.value,sortBy.value)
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

    if (data.plants.length > 0) {
        allPlants = data.plants
        searchInput.addEventListener("input", refresh)
        filterCategory.addEventListener("change", refresh)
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