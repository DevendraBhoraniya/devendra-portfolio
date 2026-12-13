export default function PlaceScene({ sp }) {
  return (
    <section {...sp(6)} aria-label="Where I am">
      <div className="scene-inner place-scene">
        <div className="place-sky" aria-hidden="true">
          {/* Ahmedabad skyline in outline: Jama Masjid, a chhatri, the Sidi
              Saiyyed Jali window, a stepwell profile, Teen Darwaza — all
              rooted on the road line. Icons drawn here, no copied assets. */}
          <svg className="place-art" viewBox="0 0 1440 360" preserveAspectRatio="xMaxYMax meet">
            <g stroke="rgba(238,243,236,0.6)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Jama Masjid: minarets, central + side domes, doorway */}
              <path d="M114 330 V172 M138 172 V330 M104 208 H148 M106 172 L126 138 L146 172 M126 138 V124" />
              <circle cx="126" cy="118" r="4" />
              <path d="M352 330 V172 M376 172 V330 M342 208 H386 M344 172 L364 138 L384 172 M364 138 V124" />
              <circle cx="364" cy="118" r="4" />
              <path d="M146 330 V252 H342 V330" />
              <path d="M196 252 C196 205 218 178 244 172 C270 178 292 205 292 252 M244 172 V152" />
              <circle cx="244" cy="146" r="5" />
              <path d="M160 252 C160 230 172 218 184 216 C196 218 208 230 208 252 M280 252 C280 230 292 218 304 216 C316 218 328 230 328 252" />
              <path d="M232 330 V292 Q244 278 256 292 V330" strokeWidth="2" opacity="0.7" />
              {/* Chhatri between mosque and jali */}
              <path d="M455 330 V285 M505 330 V285 M445 285 H515 M445 285 Q480 238 515 285 M480 238 V222" />
              <circle cx="480" cy="216" r="4" />
              {/* Sidi Saiyyed Jali: arched lattice window, tree of life */}
              <path d="M575 330 V190 Q575 150 615 150 H705 Q745 150 745 190 V330" />
              <path d="M660 330 C658 280 662 250 660 215 M660 250 Q620 230 600 200 M660 240 Q700 218 722 192 M660 215 Q640 185 618 178 M660 200 Q685 178 706 176" />
              {/* Stepwell profile between jali and Teen Darwaza */}
              <path d="M800 330 V305 H830 V285 H855 V268 H880 V285 H905 V305 H935 V330" />
              {/* Teen Darwaza: block, parapet, triple arch */}
              <path d="M990 330 V195 H1290 V330 M990 212 H1290" />
              <path d="M1027 330 V268 Q1055 232 1083 268 V330 M1112 330 V268 Q1140 232 1168 268 V330 M1197 330 V268 Q1225 232 1253 268 V330" />
            </g>
            <g stroke="rgba(238,243,236,0.35)" strokeWidth="2" fill="none" strokeLinecap="round">
              {/* Jali inner frame + lattice diagonals */}
              <path d="M589 330 V196 Q589 164 621 164 H699 Q731 164 731 196 V330 M589 262 H731 M589 330 L731 262 M731 330 L589 262" />
            </g>
          </svg>
          {/* Road line: separate full-width element (the meet-scaled SVG
              above keeps landmarks undistorted but cannot stretch). */}
          <span className="place-road" />
          <div className="place-vehicle">
          <svg className="place-car" viewBox="0 0 512 220" aria-hidden="true">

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

// Place segment, all scroll-scrubbed: the landmark outlines draw
// themselves in (dash-offset) as the scene enters, the road line sweeps
// out from the left, and the car (mirror-flipped, nose right) drives
// left-to-right with spinning wheels. The CSS mirror flips the wheel spin
// on screen, so a counter-clockwise rotation reads as clockwise — correct
// for rightward travel. Drawing finishes before the settle rest
// (START+HANDOFF+0.12), and the car is mid-frame there.
export function registerPlace({ tl, reveal, pick, START, BEATS, sceneEls }) {
  // Words + caption finish before the settle rest (START+HANDOFF+0.12), so a
  // visitor who stops scrolling sees the complete scene, car mid-crossing.
  reveal('.place-word', { opacity: 0, xPercent: 70 },
    { opacity: 1, xPercent: 0, stagger: 0.04, duration: 0.5, ease: 'power3.out' }, START[6])
  // Draw-on: dash every landmark stroke by its own length, then scrub the
  // offset to zero in sequence as the scene enters.
  const drawn = pick('.place-art path, .place-art circle')
  drawn.forEach(el => {
    const len = el.getTotalLength?.()
    if (len) el.style.strokeDasharray = len
  })
  tl.fromTo(drawn,
    { strokeDashoffset: (_i, el) => el.getTotalLength() },
    { strokeDashoffset: 0, duration: 0.35, ease: 'none', stagger: 0.02 },
    START[6] + 0.05)
    .fromTo('.place-road', { scaleX: 0, transformOrigin: '0% 50%' },
      { scaleX: 1, transformOrigin: '0% 50%', duration: 0.6, ease: 'none' }, START[6] + 0.05)
  tl.fromTo('.place-vehicle', { x: () => -window.innerWidth * 0.36 },
    { x: () => window.innerWidth * 1.02, duration: 2.3, ease: 'none' }, START[6] + 0.15)
    .fromTo('.place-wheel-rear', { rotation: 0, svgOrigin: '68.291 163.868' },
      { rotation: -1080, svgOrigin: '68.291 163.868', duration: 2.3, ease: 'none' }, START[6] + 0.15)
    .fromTo('.place-wheel-front', { rotation: 0, svgOrigin: '430.586 163.868' },
      { rotation: -1080, svgOrigin: '430.586 163.868', duration: 2.3, ease: 'none' }, START[6] + 0.15)
  reveal('.place-caption', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[6] + 0.35)
  tl.fromTo('.place-art', { xPercent: 1.5 }, { xPercent: -1.5, duration: BEATS[6][1], ease: 'none' }, START[6])
  tl.to('.place-word', { xPercent: -70, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: 'power2.in' }, START[7] - 0.95)
    .to('.place-caption', { autoAlpha: 0, duration: 0.3, ease: 'none' }, START[7] - 0.6)
    .set(sceneEls[6], { autoAlpha: 0 }, START[7])
}
