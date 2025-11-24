export class User {
  private _latitude: number | null = null;
  private _longitude: number | null = null;

  constructor(latitude?:number, longitude?:number){
    this._latitude = latitude ?? null;
    this._longitude = longitude ?? null;
  }

  get latitude(): number | null { 
    return this._latitude; 
  }

  get longitude(): number | null { 
    return this._longitude; 
  }

  
  setPosition(lat: number, lng: number) {
    this._latitude = lat;
    this._longitude = lng;
  }

  hasPosition(): boolean {
    return this._latitude !== null && this._longitude !== null;
  }
}
