import { chargeDonnees } from './api.js';
import { render } from './affichage.js';

const plants_container = document.getElementById("plants-container");
const loader = document.getElementById("loader");
const errorMsg = document.getElementById("error-msg");

loader.classList.remove("hidden");
errorMsg.classList.add("hidden");
plants_container.textContent = "";
try {
    const data = await chargeDonnees("./Data/plants.json");
    console.log(data)
    if (data.plants.length > 0) {
        const plantsToRender = data.plants.slice(0, 6);
        plantsToRender.forEach(plant => {
            plants_container.innerHTML += render(plant);
        })

        const References = data.plants.length
        const Quantite = data.plants.reduce((acc, plant) => acc + plant.quantity, 0)
        const TotalValue = data.plants.reduce((acc, plant) => acc + (plant.quantity * plant.price), 0)
        document.getElementById("kpi-refs").textContent = References
        document.getElementById("kpi-qty").textContent = Quantite
        document.getElementById("kpi-value").textContent = TotalValue 
    } else {
        plants_container.innerHTML = `<div class="col-span-full text-center py-10 bg-white border border-slate-200 rounded-xl">
            <p class="text-slate-500 font-semibold">L'inventaire est vide.</p>
        </div>`;
    }

} catch (error) {
    console.error(error);
    errorMsg.textContent = "Impossible de charger l'inventaire. " + error.message;
    errorMsg.classList.remove("hidden");
} finally {
    loader.classList.add("hidden");
}