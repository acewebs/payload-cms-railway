import * as migration_20260907_070109_initial from './20260907_070109_initial';
import * as migration_20261219_081345_payload_3_97 from './20261219_081345_payload_3_97';

export const migrations = [
  {
    up: migration_20260907_070109_initial.up,
    down: migration_20260907_070109_initial.down,
    name: '20260907_070109_initial',
  },
  {
    up: migration_20261219_081345_payload_3_97.up,
    down: migration_20261219_081345_payload_3_97.down,
    name: '20261219_081345_payload_3_97'
  },
];
