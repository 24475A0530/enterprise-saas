// Geodesic Haversine Distance & Polygonal Geofence Evaluation Engine
export interface GeoCoordinate {
  latitude: number;
  longitude: number;
}

export class GeofenceEvaluator {
  private static EARTH_RADIUS_METERS = 6371000;

  public static calculateHaversineDistance(p1: GeoCoordinate, p2: GeoCoordinate): number {
    const lat1Rad = (p1.latitude * Math.PI) / 180;
    const lat2Rad = (p2.latitude * Math.PI) / 180;
    const deltaLatRad = ((p2.latitude - p1.latitude) * Math.PI) / 180;
    const deltaLonRad = ((p2.longitude - p1.longitude) * Math.PI) / 180;

    const a = Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
              Math.cos(lat1Rad) * Math.cos(lat2Rad) *
              Math.sin(deltaLonRad / 2) * Math.sin(deltaLonRad / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Number((this.EARTH_RADIUS_METERS * c).toFixed(2));
  }

  public static isWithinRadius(target: GeoCoordinate, center: GeoCoordinate, radiusMeters: number): boolean {
    const distance = this.calculateHaversineDistance(target, center);
    return distance <= radiusMeters;
  }

  public static isPointInPolygon(point: GeoCoordinate, polygon: GeoCoordinate[]): boolean {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const xi = polygon[i].longitude, yi = polygon[i].latitude;
      const xj = polygon[j].longitude, yj = polygon[j].latitude;

      const intersect = ((yi > point.latitude) !== (yj > point.latitude)) &&
        (point.longitude < (xj - xi) * (point.latitude - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }
}
