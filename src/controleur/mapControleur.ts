import {ParkingController} from "./parkingControleur.js";
import {UserController} from "./userControleur.js";

declare const L: any;

export class MapController {
  private map: any;
  private userMarker: any = null;
  private routingControl: any = null;
  private watchId: number | null = null;
  private guiding: boolean = false;
  private radarCircle: any = null;




  constructor(
    private mapboxToken: string,
    private parkingCtrl: ParkingController,
    private userCtrl: UserController
    
  ) {}



  // Initialise la carte avec Mapbox
  initMap(elementId = "mapid", centerLat = 49.11942, centerLng = 6.17389, zoom = 14) {
    this.map = L.map(elementId).setView([centerLat, centerLng], zoom);
    L.tileLayer(
      `https://api.mapbox.com/styles/v1/mapbox/streets-v11/tiles/{z}/{x}/{y}?access_token=${this.mapboxToken}`,
      { tileSize: 512, zoomOffset: -1, attribution: "© Mapbox © OpenStreetMap" }
    ).addTo(this.map);
  }



  // Ajoute un marker pour tous les parkings
  addMarkersForAllParkings() {
    const parkings = this.parkingCtrl.getAll();
    parkings.forEach((p: any) => {
      const marker = L.marker([p.latitude, p.longitude]).addTo(this.map);
      marker.bindPopup(
        `<b>${p.nom}</b><br>` +
        `Places totales: ${p.placesTotales}<br>` +
        `Places libres: ${p.placesLibres}`
      );
      marker.on("click", () => this.map.setView(marker.getLatLng(), 17, { animate: true }));
    });
  }


  // Localise l'utilisateur et ajoute un marker
  async locateUserAndMark() {
    try {
      const user = await this.userCtrl.locate();
      if (user.latitude === null || user.longitude === null) throw new Error("Position non disponible");
      this.userMarker = L.marker([user.latitude, user.longitude]).addTo(this.map);
      this.userMarker.bindPopup("Vous êtes ici").openPopup();
      this.map.setView([user.latitude, user.longitude], 15);
    } catch (err) {
      console.warn("Localisation échouée:", err);
    }
  }


  // Démarre ou arrête le guidage GPS
  startGuidage() {
    const btnGuidage = document.getElementById("btnGuidage") as HTMLButtonElement;

    if (!navigator.geolocation) {
        alert("Géolocalisation non disponible");
        return;
    }

    if (this.watchId !== null) {
        navigator.geolocation.clearWatch(this.watchId);
        this.watchId = null;
        this.guiding = false;

        this.map.dragging.enable();
        this.map.touchZoom.enable();
        this.map.scrollWheelZoom.enable();
        this.map.doubleClickZoom.enable();
        this.map.boxZoom.enable();
        this.map.keyboard.enable();

        if (this.radarCircle) {
            this.map.removeLayer(this.radarCircle);
            this.radarCircle = null;
        }

        if (btnGuidage) btnGuidage.textContent = "Lancer le guidage";
        alert("Guidage arrêté");
        return;
    }

    this.guiding = true;
    if (btnGuidage) btnGuidage.textContent = "Arrêter le guidage";
    alert("Guidage activé !");

    this.map.dragging.disable();
    this.map.touchZoom.disable();
    this.map.scrollWheelZoom.disable();
    this.map.doubleClickZoom.disable();
    this.map.boxZoom.disable();
    this.map.keyboard.disable();

    if (!this.userMarker) {
        alert("Position utilisateur non détectée !");
        return;
    }

    const parking = this.parkingCtrl.getNearest(
    this.userMarker.getLatLng().lat,
    this.userMarker.getLatLng().lng
    );
    if (parking) {
        this.showRouteTo(parking);
    }

    this.watchId = navigator.geolocation.watchPosition(
        (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
        
            if (!this.userMarker) {
                this.userMarker = L.marker([lat, lng]).addTo(this.map);
                this.userMarker.bindPopup("Vous êtes ici").openPopup();
            } else {
                this.userMarker.setLatLng([lat, lng]);
            }
          
            if (!this.radarCircle) {
                this.radarCircle = L.circle([lat, lng], {
                    radius: 20,
                    color: "blue",
                    fillColor: "lightblue",
                    fillOpacity: 0.5
                }).addTo(this.map);
            } else {
                this.radarCircle.setLatLng([lat, lng]);
            }
          
            this.map.setView([lat, lng], this.map.getZoom(), { animate: true });
        },
        (err) => {
            console.error("Erreur GPS :", err);
            alert("Impossible de récupérer la position");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }


  // Démarre un guidage vers un parking spécifique
  startGuidageVers(parking: any) {
    if (!navigator.geolocation) {
        alert("Géolocalisation non disponible");
        return;
    }

    if (!this.userMarker) {
        alert("Position utilisateur non détectée !");
        return;
    }

    this.showRouteTo(parking);

    if (this.watchId !== null) {
        navigator.geolocation.clearWatch(this.watchId);
    }

    this.watchId = navigator.geolocation.watchPosition(
        (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;

            this.userMarker.setLatLng([lat, lng]);

            if (!this.radarCircle) {
                this.radarCircle = L.circle([lat, lng], {
                    radius: 20,
                    color: "blue",
                    fillColor: "lightblue",
                    fillOpacity: 0.5
                }).addTo(this.map);
            } else {
                this.radarCircle.setLatLng([lat, lng]);
            }

            this.map.setView([lat, lng], this.map.getZoom(), { animate: true });
        },
        (err) => {
            console.error("Erreur GPS :", err);
            alert("Impossible de récupérer la position");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }




  // Trouve le parking le plus proche et affiche l'itinéraire
  findNearestAndRoute() {
    if (!this.userMarker) {
      alert("Position utilisateur non détectée !");
      return;
    }
    const p = this.parkingCtrl.getNearest(this.userMarker.getLatLng().lat, this.userMarker.getLatLng().lng);
    if (!p) {
      alert("Aucun parking trouvé !");
      return;
    }

    this.map.setView([p.latitude, p.longitude], 17, { animate: true });

    L.popup()
      .setLatLng([p.latitude, p.longitude])
      .setContent(`<b>${p.nom}</b><br>Places libres : ${p.placesLibres}`)
      .openOn(this.map);


    this.showRouteTo(p);
  }


  // Affiche la route entre l'utilisateur et le parking
  private showRouteTo(parking: any) {
    if (!this.userMarker) return;
    if (this.routingControl) {
      this.map.removeControl(this.routingControl);
      this.routingControl = null;
    }

    const depart = this.userMarker.getLatLng();
    const arrivee = L.latLng(parking.latitude, parking.longitude);

    this.routingControl = L.Routing.control({
      waypoints: [depart, arrivee],
      lineOptions: { styles: [{ color: "red", opacity: 1, weight: 5 }] },
      router: L.Routing.osrmv1({ serviceUrl: "https://router.project-osrm.org/route/v1" }),
      show: false,
      addWaypoints: false,
      routeWhileDragging: false
    }).addTo(this.map);
  }
}
