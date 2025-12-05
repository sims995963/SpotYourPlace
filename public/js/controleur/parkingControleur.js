var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { Parking } from "../modele/parking.js";
import { Distance } from "../modele/distance.js";
export class ParkingController {
    constructor() {
        this.parkings = [];
    }
    // Charge tous les parkings depuis le fichier JSON
    loadAll() {
        return __awaiter(this, arguments, void 0, function* (url = "../data/parking.json") {
            const resp = yield fetch(url);
            if (!resp.ok)
                throw new Error("Impossible de charger les parkings");
            const json = yield resp.json();
            this.parkings = json.map((p) => new Parking(p.id, p.nom, p.latitude, p.longitude, p.places_totales, p.places_libres, p.type));
        });
    }
    // Retourne tous les parkings chargés
    getAll() {
        return this.parkings;
    }
    // Retourne le parking le plus proche d'une position donnée
    getNearest(lat, lng) {
        if (this.parkings.length === 0)
            return null;
        let nearest = this.parkings[0];
        let min = Distance.haversine(lat, lng, nearest.latitude, nearest.longitude);
        for (const p of this.parkings) {
            const d = Distance.haversine(lat, lng, p.latitude, p.longitude);
            if (d < min) {
                min = d;
                nearest = p;
            }
        }
        return nearest;
    }
}
