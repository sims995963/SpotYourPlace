import {User} from "../modele/user.js";

export class UserController {
  public user = new User();

  //localise l'utilisateur et r'envoie un message d'erreur si on ne trouve pas la localisation.
  async locate(): Promise<User> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation not available"));
      return;
    }

    navigator.geolocation.watchPosition(
      pos => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        this.user.setPosition(lat, lng);
        resolve(this.user);
      },
      err => reject(err),
      { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
    );
  });
}

}
