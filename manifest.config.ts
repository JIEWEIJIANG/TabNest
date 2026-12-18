import { defineManifest } from '@crxjs/vite-plugin'

export default defineManifest({
  manifest_version: 3,
  name: 'TabNest',
  version: '1.0.0',
  description: 'A smart browser workspace manager.',
  permissions: ['storage', 'tabs'],
  action: {
    default_popup: 'index.html',
    default_title: 'TabNest',
  },
})