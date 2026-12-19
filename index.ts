import type { Pack } from '@ra2remake/engine/packages/content/index.js'
export const official: Pack = {
  id: 'ww:official-maps',
  version: '1.0.0',
  requires: {
    'ww:ra2': '2.0.0',
  },
}

export const mapSource = { owner: official.id, folder: 'official-maps', optional: true } as const
