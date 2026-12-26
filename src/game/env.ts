/**
 * ВАРИАНТ А — единственный свет мира «ПОТОК».
 * Утренний туман над холодным хвойным лесом: низкое солнце пробивается сквозь облака,
 * прохладное мягкое небо в тенях, тёплый земляной отражённый свет внизу.
 */
export type EnvId = "mist";
export interface Env {
  id: EnvId; name: string; note: string;
  sun: [number, number, number];
  disc: [number, number, number, number];
  fog: [number, number, number, number]; // ground density, scale height, haze, base y
  fogSun: number; hg: number; tint: [number, number, number];
  wet: number; wind: number; amb: number; key: number;
  sat: number; pow: number; lift: number; sh: [number, number, number]; hi: [number, number, number];
}

// Sun direction is derived from the real sky HDRI cloud break (24 deg elevation) rotated into a
// side-front direction so conifer shadows fall diagonally across the asphalt and moss.
const SUN_ELEV = (23.5 * Math.PI) / 180;
const SUN_AZ = Math.atan2(-0.58, 0.815); // ahead-right of road travel (-Z)
export const SUN_VEC: [number, number, number] = [
  Math.cos(SUN_ELEV) * Math.cos(SUN_AZ),
  Math.sin(SUN_ELEV),
  Math.cos(SUN_ELEV) * Math.sin(SUN_AZ),
];

export const VARIANT_A: Env = {
  id: "mist",
  name: "Туман",
  note: "утро, солнце пробивается сквозь дымку",
  // Direct sunlight irradiance multiplier (crisp ~4800K morning light breaking through clouds)
  sun: [6.8, 5.75, 4.3],
  // Restrained disc glow so the real HDRI cloud-break sun keeps natural definition (no whiteout)
  disc: [1.0, 0.91, 0.76, 0.65],
  // Height fog: pools naturally in valleys/low basins while keeping mid-range forest crisp
  fog: [0.0028, 38, 0.00022, 5.5],
  fogSun: 0.026,
  hg: 0.72,
  tint: [0.89, 0.94, 1.02],
  wet: 0.85,
  wind: 0.68,
  amb: 1.0,
  // Exposure target key calibrated for action-cam dynamic range (crisp shadows, unclipped moody sky)
  key: 0.175,
  // Filmic saturation / contrast exponent / black lift (no milky lift, rich conifer darks)
  sat: 1.06,
  pow: 1.05,
  lift: 0.0,
  // Subtle cool forest shadow tint and warm morning highlight roll
  sh: [-0.0025, -0.001, 0.0035],
  hi: [0.005, 0.0018, -0.004],
};

export const ENVS: Env[] = [VARIANT_A];
export const envById = (_id: string): Env => VARIANT_A;
