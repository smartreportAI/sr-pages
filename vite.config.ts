import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A small custom plugin to intercept invalid Figma and missing SVG imports
function mockAssetsPlugin() {
    return {
        name: 'mock-assets',
        enforce: 'pre' as const,
        resolveId(id: string) {
            if (id.startsWith('figma:asset/')) return '\0figma-mock'
            if (id.includes('Tabloid69')) return '\0react-mock'
            if (id.includes('imports/svg-') || id.includes('imports/')) return '\0svg-mock'
            return null
        },
        load(id: string) {
            if (id === '\0figma-mock') {
                // Return a data URL of a 1x1 transparent pixel so img src won't break
                return `export default "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";`
            }
            if (id === '\0react-mock') {
                return `import React from 'react'; export default function MockComponent() { return React.createElement('div', { style: { width:'100%', height:'100%', background:'#f1f5f9', display:'flex', alignItems:'center', justifyContent:'center', color:'#94a3b8', fontSize:'12px', border:'2px dashed #cbd5e1', borderRadius:'8px', zIndex: -1 } }, '[Mocked Background Component]'); }`
            }
            if (id === '\0svg-mock') {
                // Return dummy SVG string or empty strings to satisfy imports cleanly
                return `
          const dummy = "M0 0h1v1H0z";
          export default new Proxy({}, { get: () => dummy });
          export const imgGroup = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
          export const imgGroup1 = imgGroup;
          export const imgGroup2 = imgGroup;
          export const imgGroup3 = imgGroup;
          export const imgGroup4 = imgGroup;
          export const imgGroup5 = imgGroup;
          export const imgGroup6 = imgGroup;
          export const imgGroup7 = imgGroup;
          export const imgGroup8 = imgGroup;
          export const imgGroup9 = imgGroup;
          export const imgGroup10 = imgGroup;
          export const imgGroup11 = imgGroup;
          export const imgGroup12 = imgGroup;
          export const imgGroup13 = imgGroup;
          export const imgGroup14 = imgGroup;
        `
            }
            return null
        }
    }
}

export default defineConfig({
    plugins: [react(), mockAssetsPlugin()],
})
