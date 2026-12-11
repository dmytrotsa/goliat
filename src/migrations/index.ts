import * as migration_20261211_151010_initial from './20261211_151010_initial';
import * as migration_20261211_151011_contact_rate from './20261211_151011_contact_rate';
import * as migration_20261211_152216_media_storage from './20261211_152216_media_storage';

export const migrations = [
  {
    up: migration_20261211_151010_initial.up,
    down: migration_20261211_151010_initial.down,
    name: '20261211_151010_initial',
  },
  {
    up: migration_20261211_151011_contact_rate.up,
    down: migration_20261211_151011_contact_rate.down,
    name: '20261211_151011_contact_rate',
  },
  {
    up: migration_20261211_152216_media_storage.up,
    down: migration_20261211_152216_media_storage.down,
    name: '20261211_152216_media_storage'
  },
];
