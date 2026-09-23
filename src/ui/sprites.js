// Shared art makes the checklist a faithful visual reference for each target.
const drawings = {
  key: '<circle cx="24" cy="40" r="14" fill="none" stroke="#b88b42" stroke-width="9"/><path d="M37 40H87M70 40V55M82 40V52" fill="none" stroke="#b88b42" stroke-width="8" stroke-linejoin="round"/><path d="M14 34Q19 25 28 29" fill="none" stroke="#f5dba0" stroke-width="3"/>',
  glasses: '<g fill="#e3d9bd" fill-opacity=".35" stroke="#524e42" stroke-width="5"><rect x="5" y="29" width="34" height="27" rx="12"/><rect x="61" y="29" width="34" height="27" rx="12"/><path d="M39 38Q50 30 61 38M5 34 1 18M95 34 98 18" fill="none"/></g>',
  book: '<path d="M18 9H78L86 17V74H21Q12 74 12 65V17Q12 9 18 9" fill="#ad5e47" stroke="#754435" stroke-width="3"/><path d="M22 13V63M24 66H82V73H23Q16 70 24 66" fill="#efe1bc" stroke="#754435" stroke-width="2"/><path d="M36 26H66M36 32H59" stroke="#e3b87c" stroke-width="3"/><path d="m49 43 7 5-7 5-7-5Z" fill="#e3b87c"/>',
  cup: '<path d="M66 24H79Q97 25 90 45Q85 55 68 51" fill="none" stroke="#b66d4c" stroke-width="9"/><ellipse cx="44" cy="69" rx="37" ry="6" fill="#765839" opacity=".15"/><path d="M15 21H72L66 61Q43 76 22 61Z" fill="#ce8961" stroke="#945b41" stroke-width="2"/><ellipse cx="43" cy="22" rx="28" ry="8" fill="#eed4b0"/><ellipse cx="43" cy="23" rx="22" ry="5" fill="#5d4939"/><path d="M25 35 28 55" stroke="#eab58a" stroke-width="4" stroke-linecap="round"/>',
  clock: '<path d="m25 65-7 10m57-10 7 10" stroke="#5a5445" stroke-width="6"/><path d="M15 18Q14 0 33 7M67 7Q86 0 85 18" fill="#ac7548" stroke="#715a3f" stroke-width="3"/><circle cx="50" cy="40" r="32" fill="#b58b51" stroke="#725d3f" stroke-width="3"/><circle cx="50" cy="40" r="25" fill="#f7e9c9"/><path d="M50 21V40L64 47M50 17V20M50 60V63M27 40H30M70 40H73" fill="none" stroke="#5e5946" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="40" r="3" fill="#5e5946"/>',
  feather: '<path d="M19 65Q10 9 84 8Q80 58 19 65Z" fill="#e8d9b4" stroke="#b6a282" stroke-width="2"/><path d="m12 75 64-52M26 62 27 41M38 52 40 29M50 43 52 23M29 58 53 57M44 46 66 43" stroke="#b6a282" stroke-width="2" fill="none"/>',
  scissors: '<path d="m33 49 34-41-9 47M68 50 34 8 44 55" fill="#b9b7a5" stroke="#6e7569" stroke-width="2"/><g fill="none" stroke="#725849" stroke-width="7"><ellipse cx="30" cy="62" rx="13" ry="12"/><ellipse cx="70" cy="62" rx="13" ry="12"/></g><circle cx="50" cy="43" r="4" fill="#5a6058"/>',
  star: '<path d="m50 5 13 24 27 5-19 20 4 26-25-12-25 12 4-26L10 34l27-5Z" fill="#dbb568" stroke="#aa8348" stroke-width="3" stroke-linejoin="round"/><path d="m50 16 0 37-28-16 22 0Z" fill="#f1d591" opacity=".8"/>',
};

export function sprite(name) {
  if (!drawings[name]) throw new Error(`Unknown sprite: ${name}`);
  return `<svg viewBox="0 0 100 84" aria-hidden="true" focusable="false">${drawings[name]}</svg>`;
}
