var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { ParkingController } from "./controleur/parkingControleur.js";
import { UserController } from "./controleur/userControleur.js";
import { MapController } from "./controleur/mapControleur.js";
const MAPBOX_TOKEN = "pk.eyJ1IjoiaWZhZC0iLCJhIjoiY21oeXBtZW9oMDU5ejJxc2g4ZDRnMmNjayJ9.oFPWbjnkcKQwS9R_9EiBqw";
// instantiate controllers
const parkingCtrl = new ParkingController();
const userCtrl = new UserController();
const mapCtrl = new MapController(MAPBOX_TOKEN, parkingCtrl, userCtrl);
window.addEventListener("load", () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        mapCtrl.initMap("mapid");
        yield parkingCtrl.loadAll("../data/parking.json");
        mapCtrl.addMarkersForAllParkings();
        mapCtrl.locateUserAndMark();
        const btn = document.getElementById("btnProche");
        btn === null || btn === void 0 ? void 0 : btn.addEventListener("click", () => mapCtrl.findNearestAndRoute());
        const btnGuidage = document.getElementById("btnGuidage");
        console.log("btnGuidage:", btnGuidage);
        btnGuidage === null || btnGuidage === void 0 ? void 0 : btnGuidage.addEventListener("click", () => mapCtrl.startGuidage());
        //
        const parkingInput = document.getElementById("parkingSearch");
        const parkingDatalist = document.getElementById("parkingList");
        parkingCtrl.getAll().forEach(p => {
            const option = document.createElement("option");
            option.value = p.nom;
            parkingDatalist.appendChild(option);
        });
        parkingInput === null || parkingInput === void 0 ? void 0 : parkingInput.addEventListener("change", () => {
            const selectedName = parkingInput.value;
            const parking = parkingCtrl.getAll().find(p => p.nom === selectedName);
            if (parking) {
                mapCtrl.startGuidageVers(parking);
            }
        });
        //
    }
    catch (err) {
        console.error("Erreur init:", err);
    }
}));
