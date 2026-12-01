import { ImageResponse } from 'next/og'

export const alt = 'Z-Systems, desenvolvimento de software em Beira, Moçambique'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#000', color: '#fff', padding: 80 }}>
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>Z-Systems</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>Software que trabalha</div>
          <div style={{ display: 'flex', marginTop: 12 }}>
            <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -4, lineHeight: 1, background: '#fff', color: '#000', padding: '4px 18px', borderRadius: 12 }}>pelo seu negócio.</div>
          </div>
        </div>
        <div style={{ fontSize: 28, color: 'rgba(255,255,255,.6)' }}>Websites · Sistemas · Apps · Beira, Moçambique · zsystems.online</div>
      </div>
    ),
    size,
  )
}
