import {ParkingController} from "./controleur/parkingControleur.js";
import {UserController} from "./controleur/userControleur.js";
import {MapController} from "./controleur/mapControleur.js";

const MAPBOX_TOKEN = "pk.eyJ1IjoiaWZhZC0iLCJhIjoiY21oeXBtZW9oMDU5ejJxc2g4ZDRnMmNjayJ9.oFPWbjnkcKQwS9R_9EiBqw";

// instantiate controllers
const parkingCtrl = new ParkingController();
const userCtrl = new UserController();
const mapCtrl = new MapController(MAPBOX_TOKEN, parkingCtrl, userCtrl);

window.addEventListener("load", async () => {
  try {
    mapCtrl.initMap("mapid");
    await parkingCtrl.loadAll("../data/parking.json");
    mapCtrl.addMarkersForAllParkings();
    mapCtrl.locateUserAndMark();
    const btn = document.getElementById("btnProche");
    btn?.addEventListener("click", () => mapCtrl.findNearestAndRoute());
    const btnGuidage = document.getElementById("btnGuidage");
    console.log("btnGuidage:", btnGuidage);
    btnGuidage?.addEventListener("click", () => mapCtrl.startGuidage());
    
    //
    const parkingInput = document.getElementById("parkingSearch") as HTMLInputElement;
    const parkingDatalist = document.getElementById("parkingList") as HTMLDataListElement;
    parkingCtrl.getAll().forEach(p => {
      const option = document.createElement("option");
      option.value = p.nom;
      parkingDatalist.appendChild(option);
    });

  parkingInput?.addEventListener("change", () => {
  const selectedName = parkingInput.value;
  const parking = parkingCtrl.getAll().find(p => p.nom === selectedName);
  if (parking) {
    mapCtrl.startGuidageVers(parking);
  }
  });

  //

  } catch (err) {
    console.error("Erreur init:", err);
  }
});
