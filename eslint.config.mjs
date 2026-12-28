import next from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

const config = [
  { ignores: ['.next/**', 'node_modules/**', 'dist/**', 'next-env.d.ts'] },
  ...next,
  ...nextTypescript,
  // Regla nueva de eslint-config-next 16 que marca código previo (ui/carousel.tsx): avisa, no bloquea.
  { rules: { 'react-hooks/set-state-in-effect': 'warn' } },
]

export default config
