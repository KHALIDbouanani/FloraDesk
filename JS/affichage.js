export function render(Arr) {
    const badge = Arr.quantity <= 5 ? `<span class="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">Stock critique</span>` : "";

    return `<article class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-200">
                <img class="w-full h-48 object-cover" src="${Arr.image}" alt="${Arr.name}">
                <div class="p-4">
                    <div class="mb-2">
                         ${badge}
                    </div>
                    <h3 class="font-bold text-lg text-slate-800">${Arr.name}</h3>
                    <p class="text-sm text-slate-500 mb-3">${Arr.category}</p>
                    <div class="flex justify-between items-center bg-slate-50 p-2 rounded border border-slate-100">
                        <div class="text-center">
                            <span class="block text-xs text-slate-400 uppercase">Qté</span>
                            <span class="font-semibold text-slate-700">${Arr.quantity}</span>
                        </div>
                        <div class="h-8 w-px bg-slate-300"></div>
                        <div class="text-center">
                            <span class="block text-xs text-slate-400 uppercase">Prix</span>
                            <span class="font-semibold text-emerald-600">${Arr.price} DH</span>
                        </div>
                    </div>
                </div>
            </article>`;
}

export function render_stock(Arr) {
    const badge = Arr.quantity <= 5 ? `<span class="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">Stock critique</span>` : "";

    return `<article class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-200">
                <img class="w-full h-48 object-cover" src="${Arr.image}" alt="${Arr.name}">
                <div class="p-4">
                    <div class="mb-2">${badge}</div>
                    <h3 class="font-bold text-lg text-slate-800">${Arr.name}</h3>
                    <p class="text-sm underline text-slate-700 mb-3">${Arr.scientificName}</p>
                    <p class="text-sm text-slate-500 mb-3">${Arr.category}</p>
                    <div class="flex justify-between items-center bg-slate-50 p-2 rounded border border-slate-100">
                        <div class="text-center w-1/2">
                            <span class="block text-xs text-slate-400 uppercase">Qté</span>
                            <span class="font-semibold text-slate-700">${Arr.quantity}</span>
                        </div>
                        <div class="text-center w-1/2">
                            <span class="block text-xs text-slate-400 uppercase">Prix</span>
                            <span class="font-semibold text-emerald-600">${Arr.price} DH</span>
                        </div>
                    </div>
                    <div class="flex justify-between mt-1.5 items-center bg-slate-50 rounded overflow-hidden border cursor-pointer border-slate-100">
                        <div class="btn-modifier text-center bg-green-300 p-2 w-1/2 hover:scale-110" data-id="${Arr.id}">
                            <div class="text-xs text-green-700 uppercase">Modifier</div>
                        </div>
                        <div class="btn-supprimer text-center bg-red-300 p-2 w-1/2 hover:scale-110" data-id="${Arr.id}">
                            <div class="block text-xs text-red-700 uppercase">Supprimer</div>
                        </div>
                    </div>
                </div>
            </article>`;
}