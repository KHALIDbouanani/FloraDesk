import { render_stock } from './affichage.js';

let allPlants = [];
let currentPage = 1;
const itemsPerPage = 12;

export function initPagination(plants) {
    allPlants = plants;
    renderPage(1);
}

export function renderPage(page) {
    const container = document.getElementById("stock-container");
    const paginationContainer = document.getElementById("pagination-container");
    
    container.innerHTML = "";
    currentPage = page;

    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const plantsToRender = allPlants.slice(startIndex, endIndex);

    plantsToRender.forEach(plant => {
        container.innerHTML += render_stock(plant);
    });

    renderButtonsPagination(allPlants.length, currentPage, itemsPerPage);
}

function renderButtonsPagination(totalElements, currentPage, pageSize) {
    const paginationHTML = document.getElementById("pagination-container");
    paginationHTML.innerHTML = "";

    let totalPages = Math.ceil(totalElements / pageSize);

    if (totalPages <= 1) return;

    const btnClass = "px-4 py-2 rounded-lg font-bold transition-colors cursor-pointer border";

    if (currentPage > 1) {
        const prevBtn = document.createElement("button");
        prevBtn.innerHTML = "Précédent";
        prevBtn.className = `${btnClass} bg-white text-slate-700 hover:bg-slate-100 border-slate-300`;
        prevBtn.addEventListener("click", () => {
            renderPage(currentPage - 1);
            window.scrollTo({top: 0});
        });
        paginationHTML.appendChild(prevBtn);
    }

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;

        if (i === currentPage) {
            btn.className = `${btnClass} bg-emerald-600 text-white border-emerald-600`;
        } else {
            btn.className = `${btnClass} bg-white text-slate-700 hover:bg-slate-100 border-slate-300`;
        }

        btn.addEventListener("click", () => {
            renderPage(i);
            window.scrollTo({top: 0});
        });
        paginationHTML.appendChild(btn);
    }

    if (currentPage < totalPages) {
        const BtnNext = document.createElement("button");
        BtnNext.innerHTML = "Suivant";
        BtnNext.className = `${btnClass} bg-white text-slate-700 hover:bg-slate-100 border-slate-300`;
        BtnNext.addEventListener("click", () => {
            renderPage(currentPage + 1);
            window.scrollTo({top: 0});
        });
        paginationHTML.appendChild(BtnNext);
    }
}