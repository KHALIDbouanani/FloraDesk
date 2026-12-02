export async function chargeDonnees(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Fichier introuvable (Erreur " + response.status + ")");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        throw error; 
    }
}