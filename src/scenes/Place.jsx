export default function PlaceScene({ sp }) {
  return (
    <section {...sp(6)} aria-label="Where I am">
      <div className="scene-inner place-scene">
        <div className="place-sky" aria-hidden="true">
          {/* Full-bleed Ahmedabad: sky gradient, sun, mosque + Atal Bridge
              silhouettes anchored to the bottom edge at any aspect ratio. */}
          <svg className="place-bg-far" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="place-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2a6272" />
                <stop offset="0.55" stopColor="#1a4653" />
                <stop offset="1" stopColor="#14343b" />
              </linearGradient>
            </defs>
            <rect width="1440" height="900" fill="url(#place-sky)" />
            <circle cx="1130" cy="210" r="95" fill="#e8c978" opacity="0.12" />
            <circle cx="1130" cy="210" r="54" fill="#e8c978" opacity="0.9" />
            <path d="M0 718 Q260 642 540 700 T1080 692 T1440 712 L1440 900 L0 900 Z" fill="#0d2f38" />
            <g fill="#071a20">
              {/* Jama Masjid-style mosque, left */}
              <rect x="36" y="682" width="360" height="218" />
              <path d="M128 682 Q216 566 304 682 Z" />
              <rect x="210" y="610" width="11" height="28" />
              <circle cx="215" cy="602" r="10" />
              <path d="M48 682 Q82 618 116 682 Z" />
              <path d="M316 682 Q350 618 384 682 Z" />
              <rect x="56" y="504" width="28" height="396" />
              <polygon points="46,504 94,504 70,446" />
              <rect x="42" y="572" width="56" height="15" />
              <circle cx="70" cy="440" r="9" />
              <rect x="348" y="504" width="28" height="396" />
              <polygon points="338,504 386,504 362,446" />
              <rect x="334" y="572" width="56" height="15" />
              <circle cx="362" cy="440" r="9" />
              {/* Atal Bridge: long deck, single mast, fan cables */}
              <rect x="540" y="740" width="900" height="18" />
              <rect x="1002" y="470" width="30" height="288" />
              <rect x="986" y="456" width="62" height="16" />
            </g>
            <path d="M1017 494 L574 738 M1017 522 L694 738 M1017 550 L814 738 M1017 578 L934 738 M1027 494 L1432 738 M1027 522 L1324 738 M1027 550 L1206 738 M1027 578 L1110 738" stroke="#071a20" strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* Palm framing the right edge */}
            <path d="M1408 900 C1400 780 1376 680 1340 600" stroke="#071a20" strokeWidth="16" fill="none" strokeLinecap="round" />
            <path d="M1340 600 Q1240 540 1150 565 M1340 600 Q1270 505 1180 495 M1340 600 Q1320 500 1240 460 M1340 600 Q1365 495 1310 440 M1340 600 Q1405 510 1385 445 M1340 600 Q1440 530 1465 490 M1340 600 Q1420 575 1470 570" stroke="#071a20" strokeWidth="9" fill="none" strokeLinecap="round" />
          </svg>
          {/* Near bank + road the car drives on; top edge sits ~10% above
              the stage bottom, where the wheels land. */}
          <svg className="place-ground" viewBox="0 0 1200 160" preserveAspectRatio="none">
            <path d="M0 64 Q150 40 300 58 T600 54 T900 60 T1200 52 L1200 160 L0 160 Z" fill="#041114" />
            <path d="M0 70 Q150 46 300 64 T600 60 T900 66 T1200 58" stroke="rgba(232,201,120,0.4)" strokeWidth="3" fill="none" />
            <g fill="rgba(238,243,236,0.3)">
              <rect x="70" y="92" width="92" height="9" rx="4.5" />
              <rect x="330" y="92" width="92" height="9" rx="4.5" />
              <rect x="590" y="92" width="92" height="9" rx="4.5" />
              <rect x="850" y="92" width="92" height="9" rx="4.5" />
              <rect x="1070" y="92" width="92" height="9" rx="4.5" />
            </g>
          </svg>
          <svg className="place-vehicle" viewBox="0 0 512 220" aria-hidden="true">
            <g className="place-wheel place-wheel-rear">
              <circle cx="68.291" cy="163.868" r="48.827" fill="#17120f" />
              <circle cx="68.291" cy="163.868" r="28.733" fill="#f4efe7" />
              <path d="M68.291 140 V188 M45 164 H92 M52 148 L85 180 M85 148 L52 180" stroke="#17120f" strokeWidth="7" strokeLinecap="round" />
            </g>
            <g className="place-wheel place-wheel-front">
              <circle cx="430.586" cy="163.868" r="48.827" fill="#17120f" />
              <circle cx="430.586" cy="163.868" r="28.733" fill="#f4efe7" />
              <path d="M430.586 140 V188 M407 164 H454 M414 148 L447 180 M447 148 L414 180" stroke="#17120f" strokeWidth="7" strokeLinecap="round" />
            </g>
            <path fill="#e8c978" stroke="#17120f" strokeWidth="6" d="M510.592,150.432c-3.598,2.001-21.717,2.666-25.781-6.327 c-4.064-9.061-15.788-39.838-54.226-40.704c-38.438-0.932-56.558,34.44-57.89,56.491c-0.466,7.794-6.528,10.859-17.654,10.859 c-3.73,0-51.961,0.465-101.391,0.932c-2.065,0-4.13,0.067-6.195,0.067c-4.13,0-8.261,0.067-12.391,0.133 c-1.999,0-4.064,0-6.062,0.067c-6.129,0-12.058,0.067-17.92,0.132c-1.932,0-3.864,0.068-5.729,0.068 c-16.188,0.198-30.644,0.398-41.503,0.532c-10.925,0.133-18.186,0.267-19.918,0.333c-9.926,0.467-13.123-6.328-13.59-11.324 c-0.4-4.93-10.392-58.623-57.357-58.69c-39.637-0.067-58.49,31.51-70.214,48.164c-0.067,0-0.067,0.067-0.067,0.067 c-1.532,2.332-3.464,2.399-2.398-2.531c0-0.133,0.067-0.267,0.067-0.4c3.398-14.855,10.126-43.434,12.457-46.698 C32.616,73.425,147.53,57.702,158.389,57.702L196.36,6.008c11.791-5.861,74.611-7.994,144.692-3.863 c5.929,0.332,11.924,1.265,17.92,2.664c3.53,0.865,7.128,1.865,10.659,3.064c1.865,0.6,3.73,1.265,5.596,1.932 c1.798,0.732,3.664,1.465,5.529,2.199c3.664,1.532,7.261,3.198,10.859,5.063c1.799,0.932,3.598,1.865,5.396,2.864 c3.531,1.932,7.061,3.998,10.526,6.128c3.464,2.132,6.862,4.398,10.193,6.728c3.331,2.266,6.595,4.663,9.792,7.128 c1.199,0.865,2.332,1.799,3.464,2.664c0.067,0.067,0.067,0.067,0.067,0.067c5.196,4.064,10.059,8.127,14.722,12.325 c1.466,1.265,2.864,2.532,4.264,3.798c4.597,4.129,8.86,8.327,12.857,12.323c2.132,2.132,4.197,4.264,6.062,6.328 c8.46,8.861,15.188,16.921,19.852,22.984c0,0,0,0.065,0.067,0.065c2.132,2.799,3.797,5.198,4.996,6.997 C507.195,128.05,515.455,147.702,510.592,150.432z" />
            <path fill="#bfe3f2" d="M231.812,15.565c-17.293,0-30.856,3.632-41.324,24.753c-11.313,22.827-5.104,23.278,7.799,23.396 c13.462,0.124,63.652,0.48,76.971,0c10.865-0.391,16.615-2.035,16.954-15.937c0.339-13.902,0.127-17.89,0-22.986 c-0.214-8.575-5.809-9.227-20.006-9.227C256.959,15.565,231.812,15.565,231.812,15.565z" />
            <path fill="#bfe3f2" d="M303.71,28.142c-0.116,7.12-0.308,19.975,0.37,23.705c0.678,3.73,0.339,11.529,12.207,11.868 c11.868,0.339,69.511,0.339,74.258,0c4.747-0.339,12.278-6.757,6.782-16.615c-9.256-16.599-24.628-31.534-85.787-31.534 C305.547,15.565,303.826,21.032,303.71,28.142z" />
          </svg>
        </div>
        <p className="scene-kicker">
          <span className="scene-chapter">07</span>
          <span>~/place</span>
        </p>
        <h2 className="place-line">
          {['Based', 'in', 'Ahmedabad', '—', 'working', 'with', 'people', 'anywhere.'].map(word => (
            <span className={word === 'Ahmedabad' ? 'place-word place-city' : 'place-word'} key={word}>{word}</span>
          ))}
        </h2>
        <p className="place-caption scene-caption">IST evenings, UTC mornings. The door is open for good projects.</p>
      </div>
    </section>
  )
}

// Place segment: the car is already crossing when the scene rests
// (START+HANDOFF+0.12), so it is mid-frame and clearly visible there — not
// still waiting off-screen. Wheels spin clockwise, matching rightward travel.
export function registerPlace({ tl, reveal, START, BEATS, sceneEls }) {
  // Words + caption finish before the settle rest (START+HANDOFF+0.12), so a
  // visitor who stops scrolling sees the complete scene, car mid-crossing.
  reveal('.place-word', { opacity: 0, xPercent: 70 },
    { opacity: 1, xPercent: 0, stagger: 0.04, duration: 0.5, ease: 'power3.out' }, START[6])
  tl.fromTo('.place-vehicle', { x: () => -window.innerWidth * 0.38 },
    { x: () => window.innerWidth * 1.08, duration: 2.3, ease: 'none' }, START[6] + 0.15)
    .fromTo('.place-wheel-rear', { rotation: 0, svgOrigin: '68.291 163.868' },
      { rotation: 1080, svgOrigin: '68.291 163.868', duration: 2.3, ease: 'none' }, START[6] + 0.15)
    .fromTo('.place-wheel-front', { rotation: 0, svgOrigin: '430.586 163.868' },
      { rotation: 1080, svgOrigin: '430.586 163.868', duration: 2.3, ease: 'none' }, START[6] + 0.15)
  reveal('.place-caption', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[6] + 0.35)
  tl.fromTo('.place-bg-far', { xPercent: -1.5 }, { xPercent: 1.5, duration: BEATS[6][1], ease: 'none' }, START[6])
  tl.fromTo('.place-ground', { xPercent: 2 }, { xPercent: -2, duration: BEATS[6][1], ease: 'none' }, START[6])
  tl.to('.place-word', { xPercent: -70, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: 'power2.in' }, START[7] - 0.95)
    .to('.place-caption', { autoAlpha: 0, duration: 0.3, ease: 'none' }, START[7] - 0.6)
    .set(sceneEls[6], { autoAlpha: 0 }, START[7])
}
