// Reserve a clean, non-destructive namespace for the first approved launch.
// TEST keeps its existing keys; the former production keys remain untouched.
export const LEGACY_PROGRESS_KEY='piccola-accademia-v1';
export const LEGACY_TIME_KEY='piccola-accademia-time-v1';
export const PRODUCTION_HOST='piccola-accademia-avventura.vercel.app';
export function storageKeys(hostname=globalThis.location?.hostname||''){
 const production=String(hostname).toLowerCase()===PRODUCTION_HOST;
 return {
  production,
  progress:production?'piccola-accademia-prod-v1':LEGACY_PROGRESS_KEY,
  time:production?'piccola-accademia-prod-time-v1':LEGACY_TIME_KEY,
 };
}
