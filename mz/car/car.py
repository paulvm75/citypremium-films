# Top-down luxury saloon for the world road (nose +x). viewBox -60 -26 120 52, overflow visible.
# Trails and beams read the CSS custom property --sp (0..1, speed) set on #car0, which inherits into the <use> tree.
CAR = '''<symbol id="carT" viewBox="-60 -26 120 52" overflow="visible">
  <defs>
    <radialGradient id="kSh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(0,0,0,.55)"/><stop offset=".65" stop-color="rgba(0,0,0,.2)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
    <linearGradient id="kBd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E6786"/><stop offset=".14" stop-color="#AEB5CB"/><stop offset=".32" stop-color="#E9ECF4"/><stop offset=".5" stop-color="#FFFFFF"/><stop offset=".68" stop-color="#E2E6EF"/><stop offset=".86" stop-color="#A5ACC3"/><stop offset="1" stop-color="#596281"/></linearGradient>
    <linearGradient id="kHd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(255,255,255,0)"/><stop offset=".6" stop-color="rgba(255,255,255,.35)"/><stop offset="1" stop-color="rgba(255,255,255,0)"/></linearGradient>
    <linearGradient id="kGl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#070A18"/><stop offset=".55" stop-color="#161D3A"/><stop offset="1" stop-color="#34406E"/></linearGradient>
    <linearGradient id="kRf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B0F22"/><stop offset=".5" stop-color="#1E2648"/><stop offset="1" stop-color="#0B0F22"/></linearGradient>
    <linearGradient id="kRr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#070A18"/><stop offset="1" stop-color="#28325A"/></linearGradient>
    <linearGradient id="kBm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(244,242,237,.4)"/><stop offset="1" stop-color="rgba(244,242,237,0)"/></linearGradient>
    <linearGradient id="kTrW" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="rgba(244,242,237,.55)"/><stop offset="1" stop-color="rgba(244,242,237,0)"/></linearGradient>
    <linearGradient id="kTrR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="rgba(214,40,58,.85)"/><stop offset="1" stop-color="rgba(214,40,58,0)"/></linearGradient>
    <radialGradient id="kTl"><stop offset="0" stop-color="rgba(230,40,60,.7)"/><stop offset="1" stop-color="rgba(230,40,60,0)"/></radialGradient>
  </defs>
  <g class="ktr" style="opacity:var(--sp,0)">
    <path d="M-58 -16 H-160 V-14.4 H-58 Z M-58 14.4 H-160 V16 H-58 Z" fill="url(#kTrR)"/>
    <path d="M-40 -27 H-210 V-26 H-40 Z M-40 26 H-210 V27 H-40 Z" fill="url(#kTrW)" opacity=".7"/>
  </g>
  <ellipse cx="1" cy="4" rx="68" ry="30" fill="url(#kSh)"/>
  <path d="M59 -15 L120 -34 L120 -2 Z M59 15 L120 2 L120 34 Z" fill="url(#kBm)" style="opacity:calc(.2 + var(--sp,0) * .8)"/>
  <!-- body: long bonnet, cabin set back -->
  <path d="M-58 -16 C-58 -21.5 -55 -23.2 -48 -23.4 L44 -23.4 C54 -23.2 59.6 -19.5 60 -12 L60 12 C59.6 19.5 54 23.2 44 23.4 L-48 23.4 C-55 23.2 -58 21.5 -58 16 Z" fill="url(#kBd)"/>
  <path d="M-56.5 -19.5 C-55 -22 -52 -22.6 -48 -22.6 L44 -22.6 C51 -22.5 56 -20.5 58.2 -15.5" fill="none" stroke="rgba(255,255,255,.85)" stroke-width=".8"/>
  <!-- bonnet creases and grille -->
  <path d="M26 -10 L58.6 -7.4 M26 10 L58.6 7.4" fill="none" stroke="rgba(70,80,110,.28)" stroke-width=".8"/>
  <path d="M30 -2.2 H59 V2.2 H30 Z" fill="url(#kHd)" opacity=".8"/>
  <rect x="58.4" y="-5.2" width="2" height="10.4" rx=".8" fill="#2A3150"/><path d="M59.4 -4.4 V4.4" stroke="#DDE1EA" stroke-width=".7"/>
  <!-- side glass strips -->
  <path d="M-34 -15.6 L20 -15.6 L23 -17.6 L-32 -18.2 Z M-34 15.6 L20 15.6 L23 17.6 L-32 18.2 Z" fill="#0E1328"/>
  <!-- windscreen -->
  <path d="M7 -15 L22.5 -17.4 C26 -9 26 9 22.5 17.4 L7 15 C8.4 5 8.4 -5 7 -15 Z" fill="url(#kGl)"/>
  <path d="M11 -12 C15.5 -11.4 19.6 -9 21.6 -5" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.1" stroke-linecap="round"/>
  <!-- roof with glass panel -->
  <path d="M-25 -15.2 L7 -15 C8.4 -5 8.4 5 7 15 L-25 15.2 C-26.2 5 -26.2 -5 -25 -15.2 Z" fill="url(#kBd)"/>
  <rect x="-17" y="-10.5" width="20" height="21" rx="3" fill="url(#kRf)"/>
  <path d="M-14.5 -7.6 H0" stroke="rgba(185,194,240,.3)" stroke-width="1.2" stroke-linecap="round"/>
  <!-- rear window -->
  <path d="M-25 -15.2 L-35 -14.2 C-37 -5 -37 5 -35 14.2 L-25 15.2 C-26.2 5 -26.2 -5 -25 -15.2 Z" fill="url(#kRr)"/>
  <!-- boot line -->
  <path d="M-50 -12 C-51.2 -4 -51.2 4 -50 12" fill="none" stroke="rgba(70,80,110,.3)" stroke-width=".8"/>
  <!-- mirrors -->
  <path d="M17 -18 L19.5 -22.6 C20.4 -23.6 22.6 -23.2 22.4 -21.8 L20.6 -18 Z M17 18 L19.5 22.6 C20.4 23.6 22.6 23.2 22.4 21.8 L20.6 18 Z" fill="#B7BED2" stroke="#5E6786" stroke-width=".4"/>
  <!-- headlamps -->
  <path d="M51.5 -22 C55.8 -20.6 58.6 -17.6 59.6 -13.6 L57 -13.4 C56 -16.6 54 -19 50.6 -20.6 Z M51.5 22 C55.8 20.6 58.6 17.6 59.6 13.6 L57 13.4 C56 16.6 54 19 50.6 20.6 Z" fill="#FFFFFF"/>
  <path d="M50 -21.2 C54 -19.6 56.6 -17 57.6 -13.6 M50 21.2 C54 19.6 56.6 17 57.6 13.6" fill="none" stroke="rgba(185,214,255,.9)" stroke-width=".6"/>
  <circle cx="58" cy="-15" r="4" fill="rgba(255,255,255,.22)"/><circle cx="58" cy="15" r="4" fill="rgba(255,255,255,.22)"/>
  <!-- tail lamps -->
  <ellipse cx="-58" cy="0" rx="4" ry="24" fill="url(#kTl)" style="opacity:calc(.35 + var(--sp,0) * .65)"/>
  <path d="M-57.3 -19.5 C-57.9 -16 -58 -13 -58 -11 M-57.3 19.5 C-57.9 16 -58 13 -58 11" fill="none" stroke="#D8283A" stroke-width="2" stroke-linecap="round"/>
  <path d="M-58 -11 V11" stroke="#9A1C2A" stroke-width="1"/>
</symbol>'''
if __name__ == '__main__':
    for sp, nm in ((0, 'a'), (1, 'b')):
        open(f'prev_{nm}.html', 'w').write(f'<html><body style="margin:0;background:#1B2140"><svg width="1200" height="520" viewBox="-130 -60 260 120" style="--sp:{sp}"><defs>{CAR}</defs><use href="#carT" x="-60" y="-26" width="120" height="52"/></svg>'
            f'<svg width="1200" height="300" viewBox="-130 -60 260 120" style="--sp:{sp};background:#F4F2ED"><use href="#carT" x="-60" y="-26" width="120" height="52"/></svg></body></html>')
