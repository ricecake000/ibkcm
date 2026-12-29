// Static artwork from the approved handoff. No dynamic markup.
const artwork = `
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute;overflow:hidden" aria-hidden="true" focusable="false">
<defs>
  <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3EBFC"/><stop offset="1" stop-color="#F4FAFF"/></linearGradient>
  <linearGradient id="g-podium" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E6F4FE"/><stop offset=".45" stop-color="#C4E2F7"/><stop offset="1" stop-color="#69A9D8"/></linearGradient>
  <linearGradient id="g-globe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6CC1F4"/><stop offset="1" stop-color="#1E88D8"/></linearGradient>
  <linearGradient id="g-navy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A6FC7"/><stop offset="1" stop-color="#00407F"/></linearGradient>
  <linearGradient id="g-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0F7"/><stop offset="1" stop-color="#DDF1FD"/></linearGradient>
  <clipPath id="c-h1"><circle cx="292" cy="196" r="172"/></clipPath>
  <clipPath id="c-globe"><circle cx="160" cy="200" r="130"/></clipPath>
  <clipPath id="c-window"><rect x="212" y="26" width="146" height="116" rx="8"/></clipPath>
</defs>

<!-- ===== Brand (Official IBK CI Mark) ===== -->
<symbol id="ibk-emblem" viewBox="0 0 40 40">
  <g transform="translate(0 0.65) scale(0.185)">
    <path fill="#FFFFFF" d="M52.542,2.606c-5.832,2.912-10.177,7.922-12.231,14.108L1.265,134.066c-2.069,6.167-1.587,12.802,1.351,18.659c2.916,5.793,7.932,10.148,14.096,12.209l128.052,42.993c6.209,2.06,12.837,1.591,18.661-1.333c5.832-2.945,10.186-7.93,12.214-14.132l39.063-117.318c4.278-12.779-2.678-26.645-15.456-30.902L71.206,1.263C64.985-0.788,58.4-0.341,52.542,2.606"/>
    <path fill="#0099DA" d="M115.135,115.311c-6.955,7.759-15.627,14.021-25.68,17.904l-5.778,2.238V81.081l5.708,2.213c10.067,3.843,18.761,10.105,25.75,17.83c4.975-8.007,8.066-17.295,8.698-27.398c1.582-26.067-14.743-49.985-37.169-58.31L68.166,9.261c-8.349-2.782-17.235,1.824-19.99,10.148L9.017,136.827c-2.78,8.358,1.903,17.426,10.262,20.173l88.867,29.671c9.06-9.633,14.938-22.399,15.795-36.637C124.727,137.328,121.415,125.348,115.135,115.311 M63.768,138.802h-8.823V77.841h8.823V138.802z"/>
    <path fill="#F15C21" d="M110.009,108.218c-4.962-5.817-10.96-10.705-17.885-14.284v28.654C99.049,119,105.08,114.054,110.009,108.218"/>
    <path fill="#0055A2" d="M196.406,52.077l-81.554-27.256c10.954,11.992,17.656,27.923,17.688,45.37c0.017,13.793-4.283,26.985-11.766,38.027c7.511,11.009,11.836,24.192,11.874,37.983c0.005,16.475-5.915,31.653-15.772,43.404l30.626,10.222c8.376,2.785,17.218-1.82,20.003-10.169l39.179-117.407C209.457,63.907,204.769,54.849,196.406,52.077 M174.8,138.607l-11.017,0.03l-22.663-30.485l23.02-30.477l11.112-0.044l-23.073,30.565L174.8,138.607z"/>
  </g>
</symbol>
<symbol id="ibk-logo" viewBox="0 0 248 40">
  <use href="#ibk-emblem" width="40" height="40"/>
  <text x="46" y="29" font-size="25" font-weight="800" fill="#0055A2" letter-spacing="-0.4">IBK</text>
  <text x="93" y="29" font-size="20" font-weight="700" fill="#0055A2" letter-spacing="-0.3">Capital</text>
  <text x="167" y="29" font-size="16" font-weight="500" fill="#0055A2" letter-spacing="-0.2">Myanmar</text>
</symbol>

<!-- ===== UI controls (inherit currentColor) ===== -->
<symbol id="ui-prev" viewBox="0 0 22 22"><path d="M13 6.500 8.500 11l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ui-next" viewBox="0 0 22 22"><path d="M9 6.500 13.500 11 9 15.500" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ui-pause" viewBox="0 0 22 22"><path d="M9 7.500v7M13 7.500v7" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></symbol>
<symbol id="ui-play" viewBox="0 0 22 22"><path d="M9 7v8l6-4z" fill="currentColor"/></symbol>
<symbol id="ui-chevron" viewBox="0 0 12 20"><path d="m2 2 8 8-8 8" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ui-caret" viewBox="0 0 10 6"><path d="M0 0h10L5 6z" fill="currentColor"/></symbol>
<symbol id="ui-close" viewBox="0 0 20 20"><path d="m4 4 12 12M16 4 4 16" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/></symbol>
<symbol id="ui-search" viewBox="0 0 20 20"><g fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><circle cx="8.500" cy="8.500" r="5.500"/><path d="m13 13 4.500 4.500"/></g></symbol>
<symbol id="ui-plus" viewBox="0 0 10 10"><path d="M5 1v8M1 5h8" fill="none" stroke="currentColor" stroke-width="1.300" stroke-linecap="round"/></symbol>
<symbol id="ui-menu" viewBox="0 0 28 28"><path d="M4 7h20M4 14h20M4 21h20" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></symbol>

<!-- ===== Loan product line icons: 40 grid, 2px stroke, slate + accent ===== -->
<symbol id="ico-agriculture" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><path d="M20 35V14M8 35h24M20 23c-7 0-10-4-10-10 7 0 10 4 10 10ZM20 30c7 0 10-4 10-10-7 0-10 4-10 10Z"/><path stroke="#0082C1" d="M20 14c-3.500-3-3.500-7 0-10 3.500 3 3.500 7 0 10Z"/></g></symbol>
<symbol id="ico-enterprise" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><path d="M6 16 9 6h22l3 10M9 23v12h22V23M17 35v-8h6v8"/><path stroke="#0082C1" d="M6 16a4.670 4.670 0 0 0 9.330 0 4.670 4.670 0 0 0 9.330 0 4.670 4.670 0 0 0 9.340 0Z"/></g></symbol>
<symbol id="ico-staff" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><rect x="7" y="9" width="26" height="26" rx="4"/><path d="M16 9V5h8v4"/><g stroke="#0082C1"><circle cx="20" cy="18" r="3.500"/><path d="M13 30c0-4 3-5.500 7-5.500s7 1.500 7 5.500"/></g></g></symbol>
<symbol id="ico-grocery" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><path d="M5 20h30l-3 15H8L5 20ZM12 27.500h16"/><path stroke="#0082C1" d="M12 20c0-6 3-9 8-9s8 3 8 9M20 11V6M20 8c3 0 5-1 6-3"/></g></symbol>
<symbol id="ico-fishery" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><path d="M5 18c5-8 17-10 24-1l6-5v12l-6-5c-7 9-19 7-24-1Z"/><circle cx="12" cy="16.500" r=".6"/><g stroke="#0082C1"><path d="M18 13c2 3 2 7 0 10M8 33c3-2 5-2 8 0s5 2 8 0 5-2 8 0"/></g></g></symbol>
<symbol id="ico-foreign" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><rect x="4" y="12" width="32" height="23" rx="4"/><path d="M14 12V7h12v5"/><g stroke="#0082C1"><circle cx="20" cy="23.500" r="7"/><path d="M13 23.500h14M20 16.500c3.500 4 3.500 10 0 14-3.500-4-3.500-10 0-14Z"/></g></g></symbol>
<symbol id="ico-housing" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><path d="M4 20 20 6l16 14M9 16v19h22V16"/><path stroke="#0082C1" d="M16 35V25h8v10"/></g></symbol>
<symbol id="ico-group" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><circle cx="8" cy="17" r="3.500"/><circle cx="32" cy="17" r="3.500"/><path d="M3 31c0-4.500 1.500-6.500 5-6.500M37 31c0-4.500-1.500-6.500-5-6.500"/><g stroke="#0082C1"><circle cx="20" cy="12" r="5"/><path d="M11 33c0-7.500 3.500-11 9-11s9 3.500 9 11Z"/></g></g></symbol>
<symbol id="ico-health" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><path d="M20 12c-4-3-9-4-15-4v22c6 0 11 1 15 4 4-3 9-4 15-4V8c-6 0-11 1-15 4ZM20 12v22M10 16h5M10 22h5"/><path stroke="#0082C1" d="M27.500 16v8M23.500 20h8"/></g></symbol>
<symbol id="ico-university" viewBox="0 0 40 40"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#35506E"><path d="M20 8 3 16l17 8 17-8-17-8Z"/><g stroke="#0082C1"><path d="M10 20v8c4 5 16 5 20 0v-8M36 17v11"/></g></g></symbol>

<!-- ===== Alert icons (dark line + yellow fill, as on ibk.co.kr) ===== -->
<symbol id="ico-fraud" viewBox="0 0 40 40"><g fill="none" stroke="#333" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M18 4 6 8v10c0 9 5 14 12 17 7-3 12-8 12-17V8L18 4Z"/><path d="M12.500 24c1.500-1.500 1.500-3 1.500-6a4 4 0 0 1 8 0c0 3 0 4.500 1.500 6ZM16.500 27h3"/><circle cx="31" cy="10" r="6.500" fill="#FFDD33"/><path d="M31 6.800v3.700M31 13.200v.1"/></g></symbol>
<symbol id="ico-compliance" viewBox="0 0 40 40"><g fill="none" stroke="#333" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7v26M12 34h16M7 12h26"/><path fill="#FFDD33" d="M2.500 24 8 12l5.500 12a5.500 5 0 0 1-11 0ZM26.500 24 32 12l5.500 12a5.500 5 0 0 1-11 0Z"/><circle cx="20" cy="6" r="2.300" fill="#fff"/></g></symbol>

<!-- ===== Channel squircles, 72 grid ===== -->
<symbol id="ch-individual" viewBox="0 0 72 72"><path d="M36 1c25 0 35 10 35 35S61 71 36 71 1 61 1 36 11 1 36 1Z" fill="#fff" stroke="#DCE4EA" stroke-width="1.500"/><circle cx="36" cy="26" r="9" fill="#0095DA"/><path d="M18 54c0-12 7-17 18-17s18 5 18 17Z" fill="#004F9D"/><circle cx="51" cy="48" r="8" fill="#FFC83D" stroke="#fff" stroke-width="2.500"/></symbol>
<symbol id="ch-group" viewBox="0 0 72 72"><path d="M36 1c25 0 35 10 35 35S61 71 36 71 1 61 1 36 11 1 36 1Z" fill="#0F5BD0"/><g fill="#9CCBF7"><circle cx="19" cy="30" r="6"/><circle cx="53" cy="30" r="6"/><path d="M8 51c0-9 4-12.500 11-12.500S30 42 30 51ZM42 51c0-9 4-12.500 11-12.500S64 42 64 51Z"/></g><circle cx="36" cy="25" r="8" fill="#fff"/><path d="M21 54c0-12 5.500-17 15-17s15 5 15 17Z" fill="#fff" stroke="#0F5BD0" stroke-width="2"/></symbol>
<symbol id="ch-calculator" viewBox="0 0 72 72"><path d="M36 1c25 0 35 10 35 35S61 71 36 71 1 61 1 36 11 1 36 1Z" fill="#fff" stroke="#DCE4EA" stroke-width="1.500"/><rect x="20" y="15" width="32" height="42" rx="6" fill="#004F9D"/><rect x="25" y="20" width="22" height="9" rx="2.500" fill="#CFE8FA"/><g fill="#fff"><circle cx="28" cy="36" r="2.600"/><circle cx="36" cy="36" r="2.600"/><circle cx="28" cy="43.500" r="2.600"/><circle cx="36" cy="43.500" r="2.600"/><circle cx="28" cy="51" r="2.600"/><circle cx="36" cy="51" r="2.600"/></g><rect x="41.500" y="33.500" width="5.200" height="20" rx="2.600" fill="#FFC83D"/></symbol>
<symbol id="ch-branch" viewBox="0 0 72 72"><path d="M36 1c25 0 35 10 35 35S61 71 36 71 1 61 1 36 11 1 36 1Z" fill="#E4F3FD"/><ellipse cx="36" cy="55" rx="15" ry="4" fill="#A9D7F5"/><path d="M36 54C25 42 20 36 20 29a16 16 0 0 1 32 0c0 7-5 13-16 25Z" fill="#0082C1"/><path d="M36 13a16 16 0 0 1 16 16c0 7-5 13-16 25Z" fill="#004F9D"/><circle cx="36" cy="29" r="7" fill="#fff"/></symbol>

<!-- ===== Illustration parts =====
     People: color = top, fill = longyi. Arms are drawn by each scene, or use p-arms. -->
<symbol id="p-woman" viewBox="0 0 80 160">
  <g fill="#DB9F73"><ellipse cx="32" cy="150" rx="7" ry="4"/><ellipse cx="48" cy="150" rx="7" ry="4"/></g>
  <path d="M23 88h34l5 56q-22 7-44 0z"/><path d="M20.700 118h38.600l1.200 11H19.500z" fill="#fff" opacity=".22"/>
  <path d="M20 62q0-13 13-14h14q13 1 13 14l-2 30H22z" fill="currentColor"/>
  <path d="M34 38h12v10q-6 8-12 0z" fill="#DB9F73"/>
  <circle cx="40" cy="10" r="7" fill="#2C3340"/><circle cx="40" cy="27" r="15" fill="#2C3340"/>
  <ellipse cx="40" cy="30" rx="12" ry="13" fill="#F2C29B"/>
  <path d="M27 29q1-14 14-14 11 0 12 13-9-1-13-8-4 7-13 9z" fill="#2C3340"/>
  <g fill="#FBE7B2"><circle cx="32.500" cy="35.500" r="2.600"/><circle cx="47.500" cy="35.500" r="2.600"/></g>
  <g fill="#2C3340"><circle cx="35.500" cy="31" r="1.300"/><circle cx="44.500" cy="31" r="1.300"/></g>
  <path d="M37 36.500q3 2.800 6 0" fill="none" stroke="#A85B3C" stroke-width="1.300" stroke-linecap="round"/>
  <circle cx="51" cy="14" r="3.600" fill="#F26B3A"/><circle cx="51" cy="14" r="1.300" fill="#FFE08A"/>
</symbol>
<symbol id="p-man" viewBox="0 0 80 160">
  <g fill="#C98C60"><ellipse cx="32" cy="150" rx="7" ry="4"/><ellipse cx="48" cy="150" rx="7" ry="4"/></g>
  <path d="M22 88h36l4 56q-22 7-44 0z"/><path d="M36 90h8l1 57q-5 .6-10 0z" fill="#fff" opacity=".2"/>
  <path d="M18 62q0-13 14-14h16q14 1 14 14l-2 30H20z" fill="currentColor"/>
  <path d="M34 38h12v10q-6 8-12 0z" fill="#C98C60"/><path d="m33 48 7 7 7-7" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="40" cy="25" r="14.500" fill="#2C3340"/><ellipse cx="40" cy="29" rx="12.500" ry="13.500" fill="#E2A97E"/>
  <path d="M27 28q-1-15 14-15 13 0 12 15-3-6-8-7-9 1-15 1-2 2-3 6z" fill="#2C3340"/>
  <g fill="#2C3340"><circle cx="35.500" cy="30" r="1.300"/><circle cx="44.500" cy="30" r="1.300"/></g>
  <path d="M36.500 35.500q3.500 3.200 7 0" fill="none" stroke="#8F4A2E" stroke-width="1.300" stroke-linecap="round"/>
</symbol>
<symbol id="p-arms" viewBox="0 0 80 160"><g fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"><path d="M23 61q-9 16-5 32M57 61q9 16 5 32"/></g><g fill="#E8B188"><circle cx="18" cy="98" r="5"/><circle cx="62" cy="98" r="5"/></g></symbol>
<symbol id="p-cloud" viewBox="0 -6 80 42"><path d="M14 34a13 13 0 0 1 2-26 18 18 0 0 1 33-2 14 14 0 0 1 19 10 9 9 0 0 1 0 18Z" fill="currentColor"/></symbol>
<symbol id="p-spark" viewBox="0 0 24 24"><path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12C8 11 11 8 12 0Z" fill="currentColor"/></symbol>
<symbol id="p-burst" viewBox="0 0 40 40"><path d="M20 2v12M20 26v12M2 20h12M26 20h12M8 8l7 7M25 25l7 7M32 8l-7 7M15 25l-7 7" stroke="#DDE5F8" stroke-width="2.500" stroke-linecap="round"/></symbol>
<symbol id="p-ring" viewBox="0 0 40 40"><g fill="none" stroke="#DDE5F8" stroke-width="3.500" stroke-linecap="round"><circle cx="20" cy="20" r="17" stroke-dasharray="0 8.900"/><circle cx="20" cy="20" r="9" stroke-dasharray="0 7.070"/></g></symbol>
<symbol id="p-coin" viewBox="0 0 40 40"><circle cx="20" cy="21.500" r="18" fill="#E89F17"/><circle cx="20" cy="19" r="18" fill="#FFC83D"/><circle cx="20" cy="19" r="13.500" fill="none" stroke="#FFE490" stroke-width="2"/><path d="M16 12v14M24.500 12 16 19.500l8.500 6.500" fill="none" stroke="#B4760B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="p-coins" viewBox="0 0 80 74">
  <g fill="#E89F17"><path d="M8 51v11a32 9 0 0 0 64 0V51Z"/></g><ellipse cx="40" cy="51" rx="32" ry="9" fill="#FFC83D"/>
  <path d="M8 36v11a32 9 0 0 0 64 0V36Z" fill="#E89F17"/><ellipse cx="40" cy="36" rx="32" ry="9" fill="#FFC83D"/>
  <path d="M8 21v11a32 9 0 0 0 64 0V21Z" fill="#E89F17"/><ellipse cx="40" cy="21" rx="32" ry="9" fill="#FFC83D"/>
  <ellipse cx="40" cy="21" rx="24" ry="6" fill="none" stroke="#FFE490" stroke-width="2"/>
</symbol>
<symbol id="p-house" viewBox="0 0 80 70"><path d="M14 36 40 14l26 22v32H14z" fill="#fff"/><path d="M40 14l26 22v32H40z" fill="#E3F0FA"/><path d="M4 35 40 5l36 30-5 5-31-25L9 40z" fill="#004F9D"/><path d="M33 46h14v22H33z" fill="#0095DA"/><path d="M20 44h9v9h-9zM52 44h9v9h-9z" fill="#FFC83D"/></symbol>
<symbol id="p-tree" viewBox="0 0 40 60"><path d="M18 34h4v25h-4z" fill="#9A6B45"/><circle cx="20" cy="22" r="17" fill="#5CC495"/><path d="M20 5a17 17 0 0 1 0 34Z" fill="#3DAE7E"/></symbol>
<symbol id="p-crop" viewBox="0 0 24 36"><path d="M12 36V10M12 28q-9-1-10-10 9 1 10 10ZM12 28q9-1 10-10-9 1-10 10Z" fill="#5CC495" stroke="#3DAE7E" stroke-width="2" stroke-linejoin="round"/><path d="M12 14q-6-6 0-13 6 7 0 13Z" fill="#FFC83D"/></symbol>
<symbol id="p-stupa" viewBox="0 0 100 150">
  <g fill="#FFC83D"><path d="M6 137h88v11H6zM15 126h70v11H15zM24 115h52v11H24z"/><path d="M30 115q2-23 10-33 5-8 6-20h8q1 12 6 20 8 10 10 33zM43 56h14v6H43zM45 49h10v7H45zM46 49l4-36 4 36zM44 25h12l-3-8h-6z"/><circle cx="50" cy="9" r="3.500"/></g>
  <g fill="#E89F17" opacity=".55"><path d="M50 137h44v11H50zM50 126h35v11H50zM50 115h26v11H50zM50 49h5v7h2v6h-3q1 12 6 20 8 10 10 33H50z"/></g>
  <path d="M33 101h34M39 86h22" stroke="#FFF0BF" stroke-width="2.500" stroke-linecap="round"/>
</symbol>
<symbol id="p-shop" viewBox="0 0 200 200">
  <path d="M16 40h168v160H16z" fill="#fff"/><path d="M26 60h148v74H26z" fill="#CFE8FA"/>
  <g fill="#8CC4EC"><path d="M30 98h36v4H30zM140 98h32v4h-32z"/></g><g fill="#0A6FC7"><rect x="34" y="84" width="8" height="14" rx="2"/><rect x="154" y="82" width="9" height="16" rx="2"/></g><g fill="#F26B3A"><rect x="46" y="87" width="8" height="11" rx="2"/><rect x="143" y="86" width="8" height="12" rx="2"/></g>
  <use href="#p-woman" x="62" y="64" width="76" height="152" color="#FFC83D" fill="#004F9D"/>
  <path d="M116 125q16-2 18-20" fill="none" stroke="#FFC83D" stroke-width="10" stroke-linecap="round"/><circle cx="134.500" cy="100" r="5.500" fill="#F2C29B"/>
  <rect x="50" y="6" width="100" height="28" rx="8" fill="#0082C1"/><circle cx="67" cy="20" r="6" fill="#FFC83D"/><rect x="80" y="16" width="56" height="8" rx="4" fill="#fff"/>
  <g fill="#004F9D"><path d="M4 32h24v30a12 12 0 0 1-24 0zM52 32h24v30a12 12 0 0 1-24 0zM100 32h24v30a12 12 0 0 1-24 0zM148 32h24v30a12 12 0 0 1-24 0z"/></g>
  <g fill="#F1F8FE"><path d="M28 32h24v30a12 12 0 0 1-24 0zM76 32h24v30a12 12 0 0 1-24 0zM124 32h24v30a12 12 0 0 1-24 0zM172 32h24v30a12 12 0 0 1-24 0z"/></g>
  <g fill="#F26B3A"><circle cx="30" cy="117" r="7"/><circle cx="56" cy="117" r="7"/><circle cx="160" cy="118" r="6.500"/></g><g fill="#5CC495"><circle cx="43" cy="115" r="8"/><circle cx="173" cy="117" r="7"/></g>
  <path d="M20 118h46l-3 16H23zM150 119h32l-2 15h-28z" fill="#E3A95C"/>
  <path d="M16 140h168v60H16z" fill="#0A6FC7"/><path d="M16 140h168v9H16z" fill="#00407F" opacity=".35"/><rect x="8" y="131" width="184" height="12" rx="4" fill="#FFC83D"/>
  <path d="M34 162h38v26H34zM81 162h38v26H81zM128 162h38v26h-38z" fill="#fff" opacity=".14"/>
</symbol>

<!-- ===== Hero illustrations, 560 x 380, base sits on the quick bar ===== -->
<symbol id="art-hero-community" viewBox="0 0 560 380">
  <circle cx="292" cy="196" r="172" fill="url(#g-sky)"/>
  <g clip-path="url(#c-h1)">
    <circle cx="404" cy="104" r="26" fill="#FFE08A"/>
    <path d="M110 270q70-52 140-20 70-50 140-12 50-16 90 26v116H110z" fill="#BCE0F7"/>
    <path d="M110 300q90-46 180-16 90-36 190 10v86H110z" fill="#94CEF1"/>
    <use href="#p-stupa" x="172" y="104" width="100" height="150"/>
    <g fill="#fff"><path d="M330 190h30v90h-30z"/><path d="M364 212h26v70h-26z" opacity=".85"/></g>
    <g fill="#8CC4EC"><path d="M336 200h7v8h-7zM347 200h7v8h-7zM336 215h7v8h-7zM347 215h7v8h-7zM336 230h7v8h-7zM347 230h7v8h-7zM370 222h6v7h-6zM379 222h6v7h-6zM370 235h6v7h-6zM379 235h6v7h-6z"/></g>
    <use href="#p-tree" x="126" y="236" width="40" height="60"/><use href="#p-house" x="396" y="236" width="70" height="61"/>
  </g>
  <use href="#p-cloud" x="96" y="92" width="84" height="44" color="#fff"/><use href="#p-cloud" x="422" y="128" width="72" height="38" color="#fff"/>
  <path d="M102 322v58h380v-58z" fill="url(#g-podium)"/><path d="M102 322a190 26 0 0 0 380 0z" fill="url(#g-podium)"/>
  <ellipse cx="292" cy="322" rx="190" ry="26" fill="#F4FAFF" stroke="#fff" stroke-width="4"/>
  <ellipse cx="292" cy="326" rx="140" ry="15" fill="#D6EAF8"/>
  <path d="M292 268v-96" stroke="#3DAE7E" stroke-width="6" stroke-linecap="round"/>
  <path d="M292 226c-30 0-44-18-46-38 26 0 44 14 46 38Z" fill="#5CC495"/><path d="M292 208c30 0 46-20 48-42-28 0-47 18-48 42Z" fill="#3DAE7E"/>
  <circle cx="292" cy="140" r="38" fill="#fff"/><circle cx="292" cy="140" r="38" fill="none" stroke="#FFC83D" stroke-width="5"/>
  <use href="#ibk-emblem" x="268" y="116" width="48" height="48"/>
  <use href="#p-coins" x="244" y="250" width="96" height="88.800"/>
  <use href="#p-woman" x="150" y="166" width="85" height="170" color="#FFB92E" fill="#0A6FC7"/>
  <use href="#p-man" x="352" y="164" width="85" height="170" color="#004F9D" fill="#5DB3E8"/>
  <g fill="none" stroke-width="10.500" stroke-linecap="round"><path d="M209 232q12 20 32 8" stroke="#F0A81C"/><path d="M175 232q-16 16-8 32" stroke="#F0A81C"/><path d="M376 230q-12 20-30 6" stroke="#003F80"/><path d="M412 230q22-8 24-34" stroke="#003F80"/></g>
  <g fill="#F2C29B"><circle cx="245" cy="237" r="5.500"/><circle cx="168" cy="268" r="5.500"/></g><g fill="#E2A97E"><circle cx="342" cy="232" r="5.500"/><circle cx="436.500" cy="190" r="5.500"/></g>
  <g fill="#F26B3A"><circle cx="150" cy="264" r="7"/><circle cx="176" cy="265" r="7"/></g><circle cx="163" cy="261" r="8" fill="#5CC495"/><path d="M140 266h47l-6 21h-35z" fill="#E3A95C"/><path d="M143 274h42" stroke="#C4873A" stroke-width="2"/>
  <use href="#p-spark" x="222" y="42" width="30" height="30" color="#FFC83D"/><use href="#p-spark" x="462" y="76" width="20" height="20" color="#FFC83D"/>
  <use href="#p-burst" x="40" y="52" width="48" height="48"/><use href="#p-burst" x="500" y="196" width="36" height="36"/>
  <use href="#p-ring" x="474" y="14" width="40" height="40"/><use href="#p-ring" x="34" y="236" width="50" height="50"/>
</symbol>
<symbol id="art-hero-individual" viewBox="0 0 560 380">
  <path d="M92 380V214a200 190 0 0 1 400 0v166z" fill="url(#g-sky)"/>
  <circle cx="196" cy="96" r="24" fill="#FFE08A"/>
  <path d="M286 338q56-60 116-40 54-26 90-8v90H286z" fill="#A5DCC2"/><path d="M286 352q90-42 206-22v50H286z" fill="#7CCBA6"/>
  <use href="#p-cloud" x="210" y="70" width="76" height="40" color="#fff"/><use href="#p-cloud" x="446" y="168" width="70" height="37" color="#fff"/>
  <use href="#p-tree" x="456" y="232" width="52" height="78"/><use href="#p-house" x="376" y="226" width="112" height="98"/>
  <path d="M322 172c46-6 82-34 114-84" fill="none" stroke="#0082C1" stroke-width="10" stroke-linecap="round"/><path d="m412 94 27-13 7 29" fill="none" stroke="#0082C1" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  <use href="#p-coin" x="346" y="88" width="40" height="40"/><use href="#p-coin" x="470" y="104" width="30" height="30"/>
  <path d="M68 380v-26q0-18 18-18h412q18 0 18 18v26z" fill="url(#g-podium)"/><path d="M80 338q3-2 6-2h412q3 0 6 2v3H80z" fill="#fff"/>
  <use href="#p-shop" x="98" y="138" width="200" height="200"/>
  <use href="#p-man" x="306" y="188" width="75" height="150" color="#fff" fill="#0A6FC7"/>
  <path d="M311 216q32-38 65 0-32 10-65 0Z" fill="#E9C27C"/><path d="M327 206q16-18 33 0" fill="none" stroke="#C99B4C" stroke-width="2"/>
  <g stroke="#3DAE7E" stroke-width="3" stroke-linecap="round"><path d="M343 284l-14-38M343 284l-5-42M343 284l5-42M343 284l14-38"/></g><g fill="#FFC83D"><ellipse cx="327" cy="240" rx="4" ry="8" transform="rotate(-20 327 240)"/><ellipse cx="337" cy="236" rx="4" ry="8"/><ellipse cx="349" cy="236" rx="4" ry="8"/><ellipse cx="359" cy="240" rx="4" ry="8" transform="rotate(20 359 240)"/></g>
  <g fill="none" stroke="#DDEBF6" stroke-width="9.500" stroke-linecap="round"><path d="M326 247q-8 24 11 29M361 247q8 24-11 29"/></g><circle cx="343" cy="277" r="6" fill="#E2A97E"/>
  <use href="#p-crop" x="392" y="308" width="24" height="36"/><use href="#p-crop" x="420" y="308" width="24" height="36"/><use href="#p-crop" x="448" y="308" width="24" height="36"/><use href="#p-crop" x="476" y="308" width="24" height="36"/>
  <use href="#p-spark" x="292" y="34" width="26" height="26" color="#FFC83D"/><use href="#p-burst" x="42" y="82" width="46" height="46"/><use href="#p-ring" x="506" y="40" width="44" height="44"/><use href="#p-burst" x="24" y="260" width="34" height="34"/>
</symbol>
<symbol id="art-hero-group" viewBox="0 0 560 380">
  <circle cx="292" cy="204" r="176" fill="url(#g-sky)"/>
  <path d="M120 132a200 130 0 0 1 344 0" fill="none" stroke="#6CC1F4" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/>
  <g fill="#fff" stroke="#BFE0F6" stroke-width="2"><circle cx="292" cy="68" r="25"/><circle cx="176" cy="93" r="22"/><circle cx="408" cy="93" r="22"/></g>
  <use href="#ico-group" x="276" y="51" width="32" height="32"/><use href="#ico-housing" x="162" y="78" width="28" height="28"/><use href="#ico-agriculture" x="394" y="79" width="28" height="28"/>
  <g>
    <use href="#p-man" x="106" y="152" width="80" height="160" color="#5DB3E8" fill="#004F9D"/><use href="#p-arms" x="106" y="152" width="80" height="160" color="#4AA3DA"/>
    <use href="#p-man" x="398" y="152" width="80" height="160" color="#FFC83D" fill="#0A6FC7"/><use href="#p-arms" x="398" y="152" width="80" height="160" color="#F0A81C"/>
    <use href="#p-woman" x="178" y="132" width="80" height="160" color="#F58A5F" fill="#0A6FC7"/><use href="#p-arms" x="178" y="132" width="80" height="160" color="#EC7646"/>
    <use href="#p-woman" x="326" y="132" width="80" height="160" color="#0A6FC7" fill="#FFC83D"/><use href="#p-arms" x="326" y="132" width="80" height="160" color="#005DB0"/>
    <use href="#p-man" x="252" y="120" width="80" height="160" color="#004F9D" fill="#5DB3E8"/><use href="#p-arms" x="252" y="120" width="80" height="160" color="#003F80"/>
  </g>
  <path d="M102 292v88h380v-88z" fill="url(#g-podium)"/><path d="M102 292a190 38 0 0 0 380 0z" fill="url(#g-podium)"/>
  <ellipse cx="292" cy="292" rx="190" ry="38" fill="#F4FAFF" stroke="#fff" stroke-width="4"/><ellipse cx="292" cy="300" rx="62" ry="13" fill="#CFE6F6"/>
  <use href="#p-coins" x="248" y="226" width="88" height="81.400"/>
  <path d="m158 294 44-13 26 15-46 14z" fill="#fff" stroke="#BFDDF3" stroke-width="2" stroke-linejoin="round"/><path d="m178 295 26-8M188 301l26-8" stroke="#6CC1F4" stroke-width="2.500" stroke-linecap="round"/>
  <path d="m356 296 26-15 44 13-24 16z" fill="#004F9D"/><path d="m361 294 26-15 44 13-24 16z" fill="#1E88D8"/><path d="m386 290 14 4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <use href="#p-spark" x="478" y="60" width="28" height="28" color="#FFC83D"/><use href="#p-spark" x="86" y="70" width="20" height="20" color="#FFC83D"/>
  <use href="#p-burst" x="34" y="120" width="44" height="44"/><use href="#p-ring" x="500" y="150" width="46" height="46"/><use href="#p-ring" x="40" y="286" width="34" height="34"/>
</symbol>

<!-- ===== Featured loan card, 240 x 120 ===== -->
<symbol id="art-feat-agriculture" viewBox="0 0 240 120">
  <circle cx="120" cy="54" r="30" fill="#FFE08A"/><circle cx="120" cy="54" r="21" fill="#FFC83D"/>
  <use href="#p-cloud" x="38" y="20" width="50" height="26" color="#DDEFFB"/><use href="#p-cloud" x="160" y="12" width="44" height="23" color="#DDEFFB"/>
  <path d="M18 112q50-56 102-56t102 56q-102 14-204 0Z" fill="#A5DCC2"/><path d="M52 114q40-30 68-58 28 28 68 58-68 6-136 0Z" fill="#7CCBA6"/><path d="M92 117q18-28 28-61 10 33 28 61-28 2-56 0Z" fill="#5CC495"/>
  <use href="#p-crop" x="34" y="68" width="30" height="45"/><use href="#p-crop" x="66" y="60" width="34" height="51"/><use href="#p-crop" x="140" y="60" width="34" height="51"/><use href="#p-crop" x="176" y="68" width="30" height="45"/><use href="#p-coins" x="92" y="66" width="56" height="51.800"/>
</symbol>
<symbol id="art-feat-enterprise" viewBox="0 0 240 120">
  <ellipse cx="120" cy="113" rx="104" ry="6" fill="#DDEFFB"/><use href="#p-tree" x="26" y="52" width="40" height="60"/><use href="#p-shop" x="62" y="0" width="114" height="114"/><use href="#p-coin" x="182" y="78" width="34" height="34"/><use href="#p-coin" x="196" y="54" width="26" height="26"/><use href="#p-spark" x="38" y="16" width="20" height="20" color="#FFC83D"/><use href="#p-spark" x="196" y="16" width="16" height="16" color="#6CC1F4"/>
</symbol>
<symbol id="art-feat-group" viewBox="0 0 240 120">
  <ellipse cx="120" cy="66" rx="108" ry="50" fill="#E4F3FD"/>
  <svg x="20" y="4" width="200" height="110" viewBox="0 0 200 110">
    <use href="#p-man" x="4" y="24" width="68" height="136" color="#5DB3E8" fill="#004F9D"/><use href="#p-woman" x="128" y="24" width="68" height="136" color="#F58A5F" fill="#0A6FC7"/><use href="#p-woman" x="62" y="6" width="76" height="152" color="#0A6FC7" fill="#004F9D"/>
  </svg>
  <path d="M34 114c-6-16 0-32 14-38 24 22 48 26 72 26s48-4 72-26c14 6 20 22 14 38q-86 8-172 0Z" fill="#004F9D"/>
  <use href="#p-coin" x="98" y="72" width="44" height="44"/><use href="#p-spark" x="16" y="8" width="18" height="18" color="#FFC83D"/><use href="#p-spark" x="206" y="12" width="16" height="16" color="#FFC83D"/>
</symbol>

<!-- ===== Dome: bottom curve for highlight/about cards. Stretches; colour via CSS color ===== -->
<symbol id="art-dome" viewBox="0 0 320 110" preserveAspectRatio="none"><path d="M0 60Q160-45 320 60v50H0Z" fill="currentColor"/></symbol>

<!-- ===== Loan highlight card, 280 x 150 ===== -->
<symbol id="art-hl-amount" viewBox="0 0 280 150">
  <g transform="rotate(-9 130 78)"><rect x="46" y="46" width="156" height="78" rx="9" fill="#004F9D"/><rect x="52" y="34" width="156" height="78" rx="9" fill="#1E88D8"/><rect x="58" y="22" width="156" height="78" rx="9" fill="#F1F9FF" stroke="#BFDDF3" stroke-width="1.500"/><rect x="67" y="31" width="138" height="60" rx="5" fill="none" stroke="#8CC4EC" stroke-width="2"/><circle cx="136" cy="61" r="22" fill="#CFE8FA"/><text x="136" y="69" text-anchor="middle" font-size="22" font-weight="800" fill="#004F9D">15M</text><g fill="#8CC4EC"><circle cx="82" cy="61" r="5"/><circle cx="190" cy="61" r="5"/></g></g>
  <use href="#p-coins" x="186" y="66" width="80" height="74"/><use href="#p-coin" x="16" y="96" width="36" height="36"/><use href="#p-spark" x="232" y="24" width="22" height="22" color="#FFC83D"/>
</symbol>
<symbol id="art-hl-term" viewBox="0 0 280 150">
  <rect x="78" y="26" width="118" height="112" rx="14" fill="#004F9D" opacity=".18"/><rect x="74" y="20" width="118" height="112" rx="14" fill="#fff" stroke="#BFDDF3" stroke-width="1.500"/><path d="M74 48V34a14 14 0 0 1 14-14h90a14 14 0 0 1 14 14v14Z" fill="#004F9D"/>
  <g stroke="#6CC1F4" stroke-width="6" stroke-linecap="round"><path d="M100 12v16M166 12v16"/></g>
  <g fill="#DDEFFB"><rect x="86" y="60" width="18" height="16" rx="4"/><rect x="111" y="60" width="18" height="16" rx="4"/><rect x="136" y="60" width="18" height="16" rx="4"/><rect x="161" y="60" width="18" height="16" rx="4"/><rect x="86" y="83" width="18" height="16" rx="4"/><rect x="136" y="83" width="18" height="16" rx="4"/><rect x="86" y="106" width="18" height="16" rx="4"/><rect x="111" y="106" width="18" height="16" rx="4"/></g><g fill="#0095DA"><rect x="111" y="83" width="18" height="16" rx="4"/></g><rect x="161" y="83" width="18" height="16" rx="4" fill="#FFC83D"/>
  <circle cx="198" cy="110" r="28" fill="#fff"/><circle cx="198" cy="110" r="24" fill="#FFC83D"/><circle cx="198" cy="110" r="17" fill="#fff"/><path d="M198 99v11l8 5" fill="none" stroke="#004F9D" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>
  <use href="#p-coin" x="34" y="96" width="38" height="38"/><use href="#p-spark" x="218" y="44" width="20" height="20" color="#FFC83D"/>
</symbol>
<symbol id="art-hl-saving" viewBox="0 0 280 150">
  <g transform="rotate(7 202 78)"><rect x="162" y="26" width="80" height="102" rx="9" fill="#fff" stroke="#BFDDF3" stroke-width="1.500"/><path d="M174 46h38M174 58h54M174 70h46" stroke="#8CC4EC" stroke-width="5" stroke-linecap="round"/><circle cx="222" cy="104" r="14" fill="#0095DA"/><path d="m215.500 104 5 5 8-9" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g fill="#0A6FC7"><rect x="72" y="114" width="16" height="24" rx="6"/><rect x="122" y="114" width="16" height="24" rx="6"/><path d="M72 62 66 40l24 12z"/></g><ellipse cx="106" cy="90" rx="54" ry="40" fill="#1E88D8"/><path d="M106 50c30 0 54 18 54 40s-24 40-54 40c34-14 34-66 0-80Z" fill="#0A6FC7"/>
  <path d="M159 84q14-2 11-14" fill="none" stroke="#0A6FC7" stroke-width="5" stroke-linecap="round"/><ellipse cx="54" cy="94" rx="12" ry="15" fill="#6CC1F4"/><g fill="#004F9D"><ellipse cx="50" cy="94" rx="2" ry="3.500"/><ellipse cx="57" cy="94" rx="2" ry="3.500"/><circle cx="78" cy="78" r="3.500"/></g><rect x="94" y="52" width="28" height="5" rx="2.500" fill="#00407F"/>
  <use href="#p-coin" x="91" y="6" width="36" height="36"/><use href="#p-spark" x="28" y="34" width="20" height="20" color="#FFC83D"/>
</symbol>

<!-- ===== AML/CFT, About, Careers cards ===== -->
<symbol id="art-aml" viewBox="0 0 320 170">
  <use href="#p-cloud" x="22" y="22" width="56" height="29" color="#D9EDFB"/><use href="#p-cloud" x="250" y="34" width="50" height="26" color="#D9EDFB"/>
  <use href="#p-tree" x="-14" y="-41" width="28" height="42" transform="translate(53 126) rotate(-55)"/><use href="#p-tree" x="-14" y="-41" width="28" height="42" transform="translate(267 126) rotate(55)"/>
  <use href="#p-house" x="-27" y="-46" width="54" height="47" transform="translate(86 93) rotate(-35)"/><use href="#p-house" x="-27" y="-46" width="54" height="47" transform="translate(234 93) rotate(35)"/>
  <circle cx="160" cy="200" r="130" fill="url(#g-globe)"/>
  <g clip-path="url(#c-globe)"><path d="M58 130q22-34 56-38 18 10 4 26-22 6-20 22-26 22-40-10ZM196 92q40 6 62 42-6 24-30 18-10-22-30-22-18-18-2-38ZM132 142q26-10 40 8 4 20-14 30h-30q-14-20 4-38Z" fill="#7CCBA6"/><path d="M30 178q130-40 260 0" fill="none" stroke="#fff" stroke-width="1.500" opacity=".45"/></g>
  <path d="M160 10l42 14v31c0 28-17 46-42 56-25-10-42-28-42-56V24Z" fill="#fff"/><path d="M160 17l35 12v26c0 24-14 39-35 48-21-9-35-24-35-48V29Z" fill="#0082C1"/><path d="M160 17l35 12v26c0 24-14 39-35 48Z" fill="#004F9D"/><path d="m144 59 12 12 21-24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <use href="#p-spark" x="212" y="14" width="18" height="18" color="#FFC83D"/><use href="#p-spark" x="92" y="12" width="14" height="14" color="#FFC83D"/>
</symbol>
<symbol id="art-about" viewBox="0 0 320 170">
  <use href="#p-stupa" x="24" y="16" width="84" height="126"/>
  <g><path d="M222 38l42-16v120h-42z" fill="#004F9D"/><path d="M264 22l22 14v106h-22z" fill="#00407F"/><g fill="#8CD0F7"><path d="M229 48l28-9v8l-28 8zM229 64l28-7v8l-28 7zM229 80l28-5v8l-28 5zM229 96l28-3v8l-28 3zM229 112l28-1v8l-28 1z"/></g></g>
  <path d="M96 122h132" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M100 120q62-72 124 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M122 101v20M142 89v32M162 84v37M182 89v32M202 101v20" stroke="#fff" stroke-width="2.500"/>
  <path d="M66 14q96-26 176 6" fill="none" stroke="#8CC4EC" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="1 7"/><circle cx="162" cy="30" r="22" fill="#fff" stroke="#DCEAF5" stroke-width="1.500"/><use href="#ibk-emblem" x="147" y="15" width="30" height="30"/>
  <use href="#p-woman" x="128" y="84" width="38" height="76" color="#FFC83D" fill="#004F9D"/><use href="#p-arms" x="128" y="84" width="38" height="76" color="#F0A81C"/><use href="#p-man" x="160" y="84" width="38" height="76" color="#fff" fill="#004F9D"/><use href="#p-arms" x="160" y="84" width="38" height="76" color="#E3EEF7"/>
  <use href="#p-tree" x="4" y="104" width="26" height="39"/><use href="#p-tree" x="290" y="104" width="26" height="39"/>
</symbol>
<symbol id="art-careers" viewBox="0 0 320 116">
  <use href="#p-cloud" x="14" y="66" width="84" height="44" color="#fff"/><use href="#p-cloud" x="224" y="22" width="76" height="40" color="#fff"/><use href="#p-cloud" x="190" y="82" width="62" height="33" color="#fff"/>
  <path d="M40 104q34 8 62-26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8"/>
  <path d="M84 46 236 8 142 66z" fill="#F7FBFF"/><path d="M142 66 236 8l-88 94z" fill="#5E95C4"/><path d="m148 102 15-24-6-13z" fill="#3F78AA"/><path d="M157 70 236 8l-36 86z" fill="#D5E6F4"/>
</symbol>
<symbol id="art-careers-branch" viewBox="0 0 320 116">
  <use href="#p-cloud" x="18" y="20" width="76" height="40" color="#fff"/><use href="#p-cloud" x="234" y="44" width="76" height="40" color="#fff"/>
  <g fill="#0A6FC7"><rect x="94" y="80" width="28" height="34" rx="4"/><rect x="130" y="62" width="28" height="52" rx="4"/><rect x="166" y="44" width="28" height="70" rx="4"/><rect x="202" y="26" width="28" height="88" rx="4"/></g><g fill="#fff" opacity=".22"><path d="M108 80h14v34h-14zM144 62h14v52h-14zM180 44h14v70h-14zM216 26h14v88h-14z"/></g>
  <use href="#p-woman" x="122" y="2" width="32" height="64" color="#FFC83D" fill="#004F9D"/><use href="#p-arms" x="122" y="2" width="32" height="64" color="#F0A81C"/>
  <path d="M96 58q50-6 92-40" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8"/>
</symbol>

<!-- ===== Visual highlight cards, 384 x 216 (16:9) ===== -->
<symbol id="art-ceo" viewBox="0 0 384 216">
  <path d="M0 0h384v216H0z" fill="url(#g-navy)"/><path d="M0 216V96Q120 20 200 216Z" fill="#fff" opacity=".06"/>
  <rect x="206" y="20" width="158" height="128" rx="12" fill="#fff" opacity=".2"/>
  <g clip-path="url(#c-window)"><path d="M212 26h146v116H212z" fill="url(#g-day)"/><path d="M212 116q70-26 146-4v30H212z" fill="#7CCBA6"/><g fill="#fff"><path d="M224 82h20v50h-20zM326 74h22v56h-22z"/></g><use href="#p-stupa" x="256" y="38" width="64" height="96"/><use href="#p-cloud" x="218" y="40" width="40" height="21" color="#fff"/></g>
  <path d="M0 176h384v40H0z" fill="#00346A"/><path d="M0 172h384v8H0z" fill="#FFC83D"/>
  <g transform="rotate(-6 120 110)"><rect x="54" y="30" width="132" height="160" rx="8" fill="#002F61" opacity=".3"/><rect x="48" y="24" width="132" height="160" rx="8" fill="#fff"/><use href="#ibk-emblem" x="62" y="36" width="26" height="26"/><path d="M96 50h40M62 78h102M62 92h102M62 106h90M62 120h98M62 134h62" stroke="#C9DFF0" stroke-width="6" stroke-linecap="round"/><path d="M104 164q10-18 14-6t10-2 10 4 18-6" fill="none" stroke="#004F9D" stroke-width="3" stroke-linecap="round"/></g>
  <path d="m196 166 40-52 9 7-40 52-14 7z" fill="#FFC83D"/><path d="m196 166 9 7-14 7z" fill="#fff"/>
</symbol>
<symbol id="art-training" viewBox="0 0 384 216">
  <path d="M0 0h384v216H0z" fill="url(#g-day)"/><path d="M0 180h384v36H0z" fill="#0082C1"/>
  <rect x="96" y="22" width="206" height="124" rx="10" fill="#fff"/><rect x="96" y="22" width="206" height="124" rx="10" fill="none" stroke="#004F9D" stroke-width="5"/><path d="M196 146v34" stroke="#004F9D" stroke-width="6"/>
  <path d="m148 42 28 10v21c0 18-11 30-28 37-17-7-28-19-28-37V52Z" fill="#0095DA"/><path d="m148 42 28 10v21c0 18-11 30-28 37Z" fill="#004F9D"/><path d="m137 76 8 8 15-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M196 56h86M196 74h70M196 92h80" stroke="#C4E0F4" stroke-width="7" stroke-linecap="round"/><path d="M196 114h42" stroke="#FFC83D" stroke-width="7" stroke-linecap="round"/>
  <use href="#p-woman" x="304" y="52" width="68" height="136" color="#fff" fill="#004F9D"/><path d="M324 104 292 84" stroke="#E3EEF7" stroke-width="9" stroke-linecap="round"/><path d="M355 104q8 14 4 28" fill="none" stroke="#E3EEF7" stroke-width="9" stroke-linecap="round"/><circle cx="289" cy="82" r="5" fill="#F2C29B"/>
  <g fill="#2C3340"><circle cx="66" cy="164" r="17"/><circle cx="144" cy="168" r="17"/><circle cx="222" cy="164" r="17"/></g><path d="M36 216c0-24 12-32 30-32s30 8 30 32Z" fill="#FFC83D"/><path d="M114 216c0-20 12-28 30-28s30 8 30 28Z" fill="#004F9D"/><path d="M192 216c0-24 12-32 30-32s30 8 30 32Z" fill="#F58A5F"/>
</symbol>
</svg>`

export function SvgSprite() {
  return <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: artwork }} />
}

const boxes = {
  "ibk-emblem": "0 0 40 40",
  "ibk-logo": "0 0 248 40",
  "ui-prev": "0 0 22 22",
  "ui-next": "0 0 22 22",
  "ui-pause": "0 0 22 22",
  "ui-play": "0 0 22 22",
  "ui-chevron": "0 0 12 20",
  "ui-caret": "0 0 10 6",
  "ui-close": "0 0 20 20",
  "ui-search": "0 0 20 20",
  "ui-plus": "0 0 10 10",
  "ui-menu": "0 0 28 28",
  "ico-agriculture": "0 0 40 40",
  "ico-enterprise": "0 0 40 40",
  "ico-staff": "0 0 40 40",
  "ico-grocery": "0 0 40 40",
  "ico-fishery": "0 0 40 40",
  "ico-foreign": "0 0 40 40",
  "ico-housing": "0 0 40 40",
  "ico-group": "0 0 40 40",
  "ico-health": "0 0 40 40",
  "ico-university": "0 0 40 40",
  "ico-fraud": "0 0 40 40",
  "ico-compliance": "0 0 40 40",
  "ch-individual": "0 0 72 72",
  "ch-group": "0 0 72 72",
  "ch-calculator": "0 0 72 72",
  "ch-branch": "0 0 72 72",
  "p-woman": "0 0 80 160",
  "p-man": "0 0 80 160",
  "p-arms": "0 0 80 160",
  "p-cloud": "0 -6 80 42",
  "p-spark": "0 0 24 24",
  "p-burst": "0 0 40 40",
  "p-ring": "0 0 40 40",
  "p-coin": "0 0 40 40",
  "p-coins": "0 0 80 74",
  "p-house": "0 0 80 70",
  "p-tree": "0 0 40 60",
  "p-crop": "0 0 24 36",
  "p-stupa": "0 0 100 150",
  "p-shop": "0 0 200 200",
  "art-hero-community": "0 0 560 380",
  "art-hero-individual": "0 0 560 380",
  "art-hero-group": "0 0 560 380",
  "art-feat-agriculture": "0 0 240 120",
  "art-feat-enterprise": "0 0 240 120",
  "art-feat-group": "0 0 240 120",
  "art-dome": "0 0 320 110",
  "art-hl-amount": "0 0 280 150",
  "art-hl-term": "0 0 280 150",
  "art-hl-saving": "0 0 280 150",
  "art-aml": "0 0 320 170",
  "art-about": "0 0 320 170",
  "art-careers": "0 0 320 116",
  "art-careers-branch": "0 0 320 116",
  "art-ceo": "0 0 384 216",
  "art-training": "0 0 384 216"
}
export type SymbolId = keyof typeof boxes
export function Icon({ name, className }: { name: SymbolId, className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox={boxes[name]}
    preserveAspectRatio={name === 'art-dome' ? 'none' : undefined}>
    <use href={`#${name}`} />
  </svg>
}
