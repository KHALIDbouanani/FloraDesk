const key = "floradesk_plants"

export function sauvegarder(plants) {
    localStorage.setItem(key, JSON.stringify(plants))
}

export function charger() {
    const data = localStorage.getItem(key)
    if (!data) return null
    return JSON.parse(data)
}