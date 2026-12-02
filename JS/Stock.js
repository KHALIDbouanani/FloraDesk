import { chargeDonnees } from './api.js';

const data = await chargeDonnees("./Data/plants.json");
console.log(data)