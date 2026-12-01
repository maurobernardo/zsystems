import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'Z-Systems: software que trabalha pelo seu negócio. Beira, Moçambique.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const asset = (f: string) => readFile(join(process.cwd(), 'app/_og', f))
const dataUrl = (buf: Buffer, mime: string) => `data:${mime};base64,${buf.toString('base64')}`

export default async function OgImage() {
  const [extraBold, medium, photo, logo] = await Promise.all([
    asset('PlusJakartaSans-ExtraBold.ttf'), asset('PlusJakartaSans-Medium.ttf'), asset('photo.jpg'), asset('logo.png'),
  ])

  const big = { fontSize: 100, fontWeight: 800, letterSpacing: -3, lineHeight: 0.9, whiteSpace: 'nowrap' } as const

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#000', color: '#fff', fontFamily: 'Jakarta', position: 'relative' }}>
        {/* Photo, right side, fading into black */}
        <img src={dataUrl(photo, 'image/jpeg')} width={620} height={630} style={{ position: 'absolute', right: 0, top: 0, objectFit: 'cover' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, width: 620, height: 630, display: 'flex', background: 'linear-gradient(90deg, #000 0%, rgba(0,0,0,.55) 35%, rgba(0,0,0,0) 70%, rgba(0,0,0,.35) 100%)' }} />

        {/* Ghost word behind everything */}
        <div style={{ position: 'absolute', right: -30, bottom: -70, fontSize: 300, fontWeight: 800, letterSpacing: -18, color: 'rgba(255,255,255,.07)', lineHeight: 1 }}>ZS</div>

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 64px', width: '100%' }}>
          {/* Top bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img src={dataUrl(logo, 'image/png')} width={58} height={41} />
              <div style={{ marginLeft: 16, fontSize: 30, fontWeight: 800, letterSpacing: -1 }}>Z-Systems</div>
            </div>
            <div style={{ display: 'flex', fontSize: 20, fontWeight: 500, letterSpacing: 4, color: 'rgba(255,255,255,.7)', border: '1.5px solid rgba(255,255,255,.35)', borderRadius: 999, padding: '10px 22px' }}>BEIRA · MOÇAMBIQUE</div>
          </div>

          {/* Headline */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={big}>SOFTWARE</div>
            <div style={{ ...big, marginTop: 10 }}>QUE TRABALHA</div>
            <div style={{ display: 'flex', marginTop: 18 }}>
              <div style={{ ...big, background: '#fff', color: '#000', padding: '8px 20px 14px', borderRadius: 14 }}>PELO SEU NEGÓCIO.</div>
            </div>
          </div>

          {/* Footer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', fontSize: 24, fontWeight: 500, color: 'rgba(255,255,255,.75)' }}>Websites · Sistemas · Apps · UI/UX</div>
            <div style={{ display: 'flex', alignItems: 'center', background: '#fff', color: '#000', borderRadius: 999, padding: '12px 14px 12px 28px', fontSize: 24, fontWeight: 800 }}>
              zsystems.online
              <div style={{ display: 'flex', marginLeft: 14, width: 40, height: 40, borderRadius: 999, background: '#000', color: '#fff', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>↗</div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Jakarta', data: extraBold, weight: 800, style: 'normal' },
        { name: 'Jakarta', data: medium, weight: 500, style: 'normal' },
      ],
    },
  )
}
