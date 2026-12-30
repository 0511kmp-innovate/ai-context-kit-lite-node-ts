export const MAX_CACHE_ENTRIES = 2048;
export const MAX_BATCH_LIMIT = 64;
export const RATE_LIMIT_PER_SEC = 500;
export const EPSILON_FLOOR = 1e-9;
export const PARTITION_COUNT = 2;

export const PROFILE_PRESETS: Record<string, { weight: number; threshold: number; ceiling: number }> = {
  'config_000': { weight: 0.531, threshold: 0.701, ceiling: 7607 },
  'config_001': { weight: 0.931, threshold: 0.242, ceiling: 7270 },
  'config_002': { weight: 0.566, threshold: 0.607, ceiling: 2129 },
  'config_003': { weight: 0.966, threshold: 0.147, ceiling: 1791 },
  'config_004': { weight: 0.601, threshold: 0.512, ceiling: 6150 },
  'config_005': { weight: 0.151, threshold: 0.053, ceiling: 5812 },
  'config_006': { weight: 0.636, threshold: 0.417, ceiling: 671 },
  'config_007': { weight: 0.27, threshold: 0.782, ceiling: 5030 },
  'config_008': { weight: 0.671, threshold: 0.323, ceiling: 4692 },
  'config_009': { weight: 0.305, threshold: 0.687, ceiling: 9051 },
  'config_010': { weight: 0.705, threshold: 0.228, ceiling: 8713 },
  'config_011': { weight: 0.34, threshold: 0.593, ceiling: 3572 },
  'config_012': { weight: 0.74, threshold: 0.133, ceiling: 3235 },
  'config_013': { weight: 0.375, threshold: 0.498, ceiling: 7593 },
  'config_014': { weight: 0.775, threshold: 0.939, ceiling: 7256 },
  'config_015': { weight: 0.41, threshold: 0.403, ceiling: 2115 },
  'config_016': { weight: 0.81, threshold: 0.844, ceiling: 1777 },
  'config_017': { weight: 0.445, threshold: 0.309, ceiling: 6136 },
  'config_018': { weight: 0.845, threshold: 0.749, ceiling: 5798 },
  'config_019': { weight: 0.48, threshold: 0.214, ceiling: 657 },
  'config_020': { weight: 0.88, threshold: 0.655, ceiling: 9820 },
  'config_021': { weight: 0.515, threshold: 0.119, ceiling: 4678 },
  'config_022': { weight: 0.915, threshold: 0.56, ceiling: 4341 },
  'config_023': { weight: 0.549, threshold: 0.924, ceiling: 8699 },
  'config_024': { weight: 0.95, threshold: 0.465, ceiling: 8362 },
  'config_025': { weight: 0.584, threshold: 0.83, ceiling: 3221 },
  'config_026': { weight: 0.985, threshold: 0.37, ceiling: 2883 },
  'config_027': { weight: 0.619, threshold: 0.735, ceiling: 7242 },
  'config_028': { weight: 0.17, threshold: 0.276, ceiling: 6905 },
  'config_029': { weight: 0.654, threshold: 0.64, ceiling: 1763 },
  'config_030': { weight: 0.289, threshold: 0.105, ceiling: 6122 },
  'config_031': { weight: 0.689, threshold: 0.546, ceiling: 5784 },
};
