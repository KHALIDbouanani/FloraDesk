import { chargeDonnees } from './api.js';
import { initPagination } from './pagination.js';

const container = document.getElementById("stock-container");

try {
    const data = await chargeDonnees("./Data/plants.json");
    console.log(data)

    if (data.plants.length > 0) {
        initPagination(data.plants);
    } else {
        container.innerHTML = `<div class="col-span-full text-center py-10 bg-white border border-slate-200 rounded-xl">
            <p class="text-slate-500 font-semibold">L'inventaire est vide.</p>
        </div>`;
    }
} catch (error) {
    console.error(error);
    container.innerHTML = `<div class="text-center py-3 bg-red-50 border rounded-xl">
        <p class="text-red-600 font-bold">Erreur de chargement de l'inventaire.</p>
    </div>`;
}