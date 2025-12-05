import {Parking} from "../modele/parking.js";
import {Distance} from "../modele/distance.js";

export class ParkingController {
  private parkings: Parking[] = [];


  // Charge tous les parkings depuis le fichier JSON
  async loadAll(url = "../data/parking.json"): Promise<void> {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("Impossible de charger les parkings");
    const json = await resp.json();
    this.parkings = json.map((p: any) =>
      new Parking(p.id, p.nom, p.latitude, p.longitude, p.places_totales, p.places_libres, p.type)
    );
  }


  // Retourne tous les parkings chargés
  getAll(): Parking[] {
    return this.parkings;
  }


  // Retourne le parking le plus proche d'une position donnée
  getNearest(lat: number, lng: number) {
    if (this.parkings.length === 0) return null;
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
