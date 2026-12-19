// Great-circle helpers. Bearings and distances shown on the site are
// computed from Santiago de Chile, so they stay consistent with the data.

const EARTH_RADIUS_KM = 6371;
const toRad = (deg) => (deg * Math.PI) / 180;
const toDeg = (rad) => (rad * 180) / Math.PI;

export const ORIGIN = { name: 'Santiago', lat: -33.4489, lon: -70.6693 };

/** Initial bearing in degrees (0 = north, clockwise) from origin to target. */
export function bearing(target, origin = ORIGIN) {
  const p1 = toRad(origin.lat);
  const p2 = toRad(target.lat);
  const dl = toRad(target.lon - origin.lon);
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

/** Great-circle distance in kilometres. */
export function distanceKm(target, origin = ORIGIN) {
  const p1 = toRad(origin.lat);
  const p2 = toRad(target.lat);
  const dp = p2 - p1;
  const dl = toRad(target.lon - origin.lon);
  const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

const POINTS_ES = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];

/** 16-point compass abbreviation in Spanish (O = oeste). */
export const compassPoint = (deg) => POINTS_ES[Math.round(deg / 22.5) % 16];
