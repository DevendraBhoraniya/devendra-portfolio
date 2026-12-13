export default function PlaceScene({ sp }) {
  return (
    <section {...sp(6)} aria-label="Where I am">
      <div className="scene-inner place-scene">
        <div className="place-sky" aria-hidden="true">
          <span className="place-sun" />
          <svg className="place-skyline" viewBox="0 0 1200 300" preserveAspectRatio="none">
            {/* Jama Masjid-style domes + minarets, left */}
            <path d="M30 300 V214 h12 V152 q7-16 14 0 V214 h20 V196 q5-16 12-22 q26-30 52-30 t52 30 q7 6 12 22 V214 h20 V138 q7-16 14 0 V214 h16 v86 Z" fill="#0d242b" />
            {/* Stepwell chevrons, centre-left */}
            <path d="M286 252 L340 196 L394 252 M302 260 L340 214 L378 260 M318 268 L340 232 L362 268" fill="none" stroke="#0d242b" strokeWidth="7" />
            {/* Atal Bridge: deck, pylons, fan cables */}
            <path d="M420 240 H860" stroke="#0d242b" strokeWidth="9" />
            <path d="M566 240 V146 h12 V240 M772 240 V146 h12 V240" fill="#0d242b" />
            <path d="M572 154 L452 238 M572 166 L500 238 M572 178 L540 238 M578 154 L706 238 M578 166 L656 238 M578 178 L618 238 M778 154 L898 238 M778 166 L850 238 M778 178 L810 238 M784 154 L660 238 M784 166 L712 238 M784 178 L752 238" stroke="rgba(238,243,236,0.4)" strokeWidth="2.5" fill="none" />
            {/* Teen Darwaza triple-arch block, right */}
            <path d="M1010 300 V196 h150 V300 Z" fill="#0d242b" />
            <path d="M1030 300 V246 a17 17 0 0 1 34 0 V300 Z M1068 300 V246 a17 17 0 0 1 34 0 V300 Z M1106 300 V246 a17 17 0 0 1 34 0 V300 Z" fill="#14343b" />
            {/* Sabarmati band + reflections */}
            <path d="M0 252 H1200" stroke="rgba(126,200,190,0.35)" strokeWidth="10" />
            <path d="M180 262 h90 M520 266 h120 M880 262 h80" stroke="rgba(126,200,190,0.3)" strokeWidth="3" />
            {/* Flat-top trees on the near bank */}
            <g fill="#0d242b">
              <path d="M228 300 V252 h6 V300 Z" />
              <ellipse cx="231" cy="246" rx="34" ry="12" />
              <path d="M648 300 V258 h6 V300 Z" />
              <ellipse cx="651" cy="252" rx="30" ry="11" />
              <path d="M1068 300 V254 h6 V300 Z" />
              <ellipse cx="1071" cy="248" rx="32" ry="12" />
            </g>
          </svg>
          <svg className="place-hills-back" viewBox="0 0 1200 300" preserveAspectRatio="none">
            <path d="M0 220 Q180 120 380 200 T760 190 T1200 210 L1200 300 L0 300 Z" fill="rgba(238,243,236,0.16)" />
          </svg>
          <svg className="place-hills-front" viewBox="0 0 1200 300" preserveAspectRatio="none">
            <path d="M0 260 Q220 170 460 240 T900 235 T1200 255 L1200 300 L0 300 Z" fill="rgba(23,18,15,0.35)" />
          </svg>
          <svg className="place-vehicle" viewBox="0 0 512 220" aria-hidden="true">
            <g className="place-wheel">
              <circle cx="68.291" cy="163.868" r="48.827" fill="#17120f" />
              <circle cx="68.291" cy="163.868" r="28.733" fill="#f4efe7" />
            </g>
            <g className="place-wheel">
              <circle cx="430.586" cy="163.868" r="48.827" fill="#17120f" />
              <circle cx="430.586" cy="163.868" r="28.733" fill="#f4efe7" />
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
            <span className="place-word" key={word}>{word}</span>
          ))}
        </h2>
        <p className="place-caption scene-caption">IST evenings, UTC mornings. The door is open for good projects.</p>
      </div>
    </section>
  )
}

// Place segment: words land first, then the vehicle crosses scrubbed with
// spinning wheels, hills parallax throughout.
export function registerPlace({ tl, reveal, START, HANDOFF, BEATS, sceneEls }) {
  reveal('.place-word', { opacity: 0, xPercent: 70 },
    { opacity: 1, xPercent: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' }, START[6] + HANDOFF)
  tl.fromTo('.place-vehicle', { x: () => -window.innerWidth * 0.35 },
    { x: () => window.innerWidth * 1.1, duration: 2.0, ease: 'none' }, START[6] + 1.2)
    .fromTo('.place-wheel', { rotation: 0 }, { rotation: -1080, duration: 2.0, ease: 'none' }, START[6] + 1.2)
  reveal('.place-caption', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[6] + 2.1)
  tl.fromTo('.place-hills-back', { xPercent: -4 }, { xPercent: 4, duration: BEATS[6][1], ease: 'none' }, START[6])
  tl.fromTo('.place-skyline', { xPercent: -2 }, { xPercent: 2, duration: BEATS[6][1], ease: 'none' }, START[6])
  tl.fromTo('.place-hills-front', { xPercent: 3 }, { xPercent: -5, duration: BEATS[6][1], ease: 'none' }, START[6])
  tl.to('.place-word', { xPercent: -70, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: 'power2.in' }, START[7] - 0.95)
    .to('.place-caption', { autoAlpha: 0, duration: 0.3, ease: 'none' }, START[7] - 0.6)
    .set(sceneEls[6], { autoAlpha: 0 }, START[7])
}
