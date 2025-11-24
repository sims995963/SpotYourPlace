export class User {
    constructor(latitude, longitude) {
        this._latitude = null;
        this._longitude = null;
        this._latitude = latitude !== null && latitude !== void 0 ? latitude : null;
        this._longitude = longitude !== null && longitude !== void 0 ? longitude : null;
    }
    get latitude() {
        return this._latitude;
    }
    get longitude() {
        return this._longitude;
    }
    setPosition(lat, lng) {
        this._latitude = lat;
        this._longitude = lng;
    }
    hasPosition() {
        return this._latitude !== null && this._longitude !== null;
    }
}
