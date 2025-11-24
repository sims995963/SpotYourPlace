export class Parking {
  private _id: number;
  private _nom: string;
  private _latitude: number;
  private _longitude: number;
  private _placesTotales: number;
  private _placesLibres: number;
  private _type: string;

  constructor(
    id: number,
    nom: string,
    latitude: number,
    longitude: number,
    placesTotales: number,
    placesLibres: number,
    type: string
  ) {
    this._id = id;
    this._nom = nom;
    this._latitude = latitude;
    this._longitude = longitude;
    this._placesTotales = placesTotales;
    this._placesLibres = placesLibres;
    this._type = type;
  }

  set placesLibres(n: number) {
    if (n < 0){
      throw new Error("placesLibres ne peut pas être négatif.");
    }
    this._placesLibres = n;
  }

  get id() { 
    return this._id; 
  }

  get nom() { 
    return this._nom; 
  }

  get latitude() { 
    return this._latitude; 
  }

  get longitude() { 
    return this._longitude; 
  }

  get placesTotales() { 
    return this._placesTotales; 
  }

  get placesLibres() { 
    return this._placesLibres; 
  }

  get type() { 
    return this._type; 
  }

}
