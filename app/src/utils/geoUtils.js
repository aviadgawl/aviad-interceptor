//no of logos for each country for iteration
export const filesByCountry = {
  AU: 3,
  BR: 5,
  CA: 4,
  CN: 3,
  DE: 1,
  GB: 5,
  IN: 6,
  JP: 6,
  RU: 6,
  TR: 2,
  US: 6,
};

/** Local-only: never call Cloudflare geo endpoints. */
export const getUserGeoDetails = async () => {
  return { loc: "US", ip: "127.0.0.1" };
};
