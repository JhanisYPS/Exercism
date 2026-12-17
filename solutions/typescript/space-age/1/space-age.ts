const yearsByPlanet = new Map ([
  ["mercury" , 0.2408467],
  ["venus" , 0.61519726],
  ["earth" , 1.0],
  ["mars" , 1.8808158],
  ["jupiter" , 11.862615],
  ["saturn" , 29.447498],
  ["uranus" , 84.016846],
  ["neptune" , 164.79132]
] as const);

const EARTH_YEAR_IN_SECONDS = 31557600;

type planet = typeof yearsByPlanet extends Map<infer K, unknown> ? K : never;


export function age(planet: planet, seconds: number): unknown {
  // Anos na terra
  const yearsAgeEarth = seconds/EARTH_YEAR_IN_SECONDS;
  // Anos terrestres no planeta selecionado
  let selectedPlanet = yearsByPlanet.get(planet);
  if (selectedPlanet === undefined) {
    throw new Error(`Unknown planet: ${planet}`);
  }
  return Number((yearsAgeEarth / selectedPlanet).toFixed(2));
}
