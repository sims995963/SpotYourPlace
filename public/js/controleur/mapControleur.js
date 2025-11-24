var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export class MapController {
    constructor(mapboxToken, parkingCtrl, userCtrl) {
        this.mapboxToken = mapboxToken;
        this.parkingCtrl = parkingCtrl;
        this.userCtrl = userCtrl;
        this.userMarker = null;
        this.routingControl = null;
        this.watchId = null;
        this.guiding = false;
        this.radarCircle = null;
    }
    initMap(elementId = "mapid", centerLat = 49.11942, centerLng = 6.17389, zoom = 14) {
        this.map = L.map(elementId).setView([centerLat, centerLng], zoom);
        L.tileLayer(`https://api.mapbox.com/styles/v1/mapbox/streets-v11/tiles/{z}/{x}/{y}?access_token=${this.mapboxToken}`, { tileSize: 512, zoomOffset: -1, attribution: "© Mapbox © OpenStreetMap" }).addTo(this.map);
    }
    addMarkersForAllParkings() {
        const parkings = this.parkingCtrl.getAll();
        parkings.forEach((p) => {
            const marker = L.marker([p.latitude, p.longitude]).addTo(this.map);
            marker.bindPopup(`<b>${p.nom}</b><br>` +
                `Places totales: ${p.placesTotales}<br>` +
                `Places libres: ${p.placesLibres}`);
            marker.on("click", () => this.map.setView(marker.getLatLng(), 17, { animate: true }));
        });
    }
    locateUserAndMark() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const user = yield this.userCtrl.locate();
                if (user.latitude === null || user.longitude === null)
                    throw new Error("Position non disponible");
                this.userMarker = L.marker([user.latitude, user.longitude]).addTo(this.map);
                this.userMarker.bindPopup("Vous êtes ici").openPopup();
                this.map.setView([user.latitude, user.longitude], 15);
            }
            catch (err) {
                console.warn("Localisation échouée:", err);
            }
        });
    }
    startGuidage() {
        const btnGuidage = document.getElementById("btnGuidage");
        if (!navigator.geolocation) {
            alert("Géolocalisation non disponible");
            return;
        }
        // Arrêter le guidage si déjà actif
        if (this.watchId !== null) {
            navigator.geolocation.clearWatch(this.watchId);
            this.watchId = null;
            this.guiding = false;
            // Réactiver le contrôle manuel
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
            if (btnGuidage)
                btnGuidage.textContent = "Lancer le guidage";
            alert("Guidage arrêté");
            return;
        }
        this.guiding = true;
        if (btnGuidage)
            btnGuidage.textContent = "Arrêter le guidage";
        alert("Guidage activé !");
        // Bloquer le contrôle manuel
        this.map.dragging.disable();
        this.map.touchZoom.disable();
        this.map.scrollWheelZoom.disable();
        this.map.doubleClickZoom.disable();
        this.map.boxZoom.disable();
        this.map.keyboard.disable();
        // Vérifie que le marker existe
        if (!this.userMarker) {
            alert("Position utilisateur non détectée !");
            return;
        }
        // Trouver le parking le plus proche
        const parking = this.parkingCtrl.getNearest(this.userMarker.getLatLng().lat, this.userMarker.getLatLng().lng);
        if (parking) {
            this.showRouteTo(parking); // Affiche le chemin rouge
        }
        // Watch la position GPS
        this.watchId = navigator.geolocation.watchPosition((pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            if (!this.userMarker) {
                this.userMarker = L.marker([lat, lng]).addTo(this.map);
                this.userMarker.bindPopup("Vous êtes ici").openPopup();
            }
            else {
                this.userMarker.setLatLng([lat, lng]);
            }
            // Cercle radar optionnel
            if (!this.radarCircle) {
                this.radarCircle = L.circle([lat, lng], {
                    radius: 20,
                    color: "blue",
                    fillColor: "lightblue",
                    fillOpacity: 0.5
                }).addTo(this.map);
            }
            else {
                this.radarCircle.setLatLng([lat, lng]);
            }
            // Centrer la carte sur l'utilisateur
            this.map.setView([lat, lng], this.map.getZoom(), { animate: true });
        }, (err) => {
            console.error("Erreur GPS :", err);
            alert("Impossible de récupérer la position");
        }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
    }
    startGuidageVers(parking) {
        if (!navigator.geolocation) {
            alert("Géolocalisation non disponible");
            return;
        }
        if (!this.userMarker) {
            alert("Position utilisateur non détectée !");
            return;
        }
        // Affiche le trajet
        this.showRouteTo(parking);
        // Centre et suit l'utilisateur
        if (this.watchId !== null) {
            navigator.geolocation.clearWatch(this.watchId);
        }
        this.watchId = navigator.geolocation.watchPosition((pos) => {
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
            }
            else {
                this.radarCircle.setLatLng([lat, lng]);
            }
            this.map.setView([lat, lng], this.map.getZoom(), { animate: true });
        }, (err) => {
            console.error("Erreur GPS :", err);
            alert("Impossible de récupérer la position");
        }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
    }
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
    showRouteTo(parking) {
        if (!this.userMarker)
            return;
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
