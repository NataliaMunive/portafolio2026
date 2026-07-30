import React, { useEffect, useRef } from 'react';

export default function MandalaBackground({ animationPhase }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Clear previous paths
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    const densidad = 0.2;
    const grosor = "0.15px";
    const colors = ['#e6e0d4', '#d4caba', '#b8ab97', '#a39171', '#8a7b5d', '#6e624b'];
    const maxRadius = (220 / 2) * 1.5;
    const layers = [];

    function createSVGElement(tag, attrs, color) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (let k in attrs) el.setAttribute(k, attrs[k]);
      el.classList.add('mandala-path');
      el.style.stroke = color;
      el.style.strokeWidth = grosor;
      return el;
    }

    // 1. Núcleo
    const cCore = Math.floor(360 * densidad);
    let coreMesh = [];
    for (let i = 0; i < cCore; i++) {
      coreMesh.push(createSVGElement('path', {
        d: `M 0 0 Q 20 15 55 0 Q 20 -15 0 0`,
        transform: `rotate(${(360/cCore) * i})`
      }, colors[5]));
    }
    layers.push(coreMesh);

    // 2. Vórtice
    const cVortex = Math.floor(240 * densidad);
    let vortex = [];
    for (let i = 0; i < cVortex; i++) {
      vortex.push(createSVGElement('path', {
        d: `M 15 0 Q ${maxRadius/2} ${maxRadius/2} ${maxRadius} 0`,
        transform: `rotate(${(360/cVortex) * i})`
      }, colors[4]));
    }
    layers.push(vortex);

    // 3. Anillos hacia afuera
    for (let rBase = 65; rBase < maxRadius; rBase += 45) {
      const mult = Math.min(rBase / 65, 3);
      
      const cSpiro = Math.floor(180 * densidad * mult);
      let spirograph = [];
      for (let i = 0; i < cSpiro; i++) {
        spirograph.push(createSVGElement('circle', {
          cx: rBase, cy: 0, r: 35,
          transform: `rotate(${(360/cSpiro) * i})`
        }, colors[3]));
      }
      layers.push(spirograph);

      const cWaves = Math.floor(120 * densidad * mult);
      let transitionWaves = [];
      for (let i = 0; i < cWaves; i++) {
        transitionWaves.push(createSVGElement('path', {
          d: `M ${rBase-25} 0 C ${rBase+5} 30, ${rBase+25} -30, ${rBase+55} 0`,
          transform: `rotate(${(360/cWaves) * i})`
        }, colors[2]));
      }
      layers.push(transitionWaves);

      const cRim = Math.floor(360 * densidad * mult);
      let microRim = [];
      for (let i = 0; i < cRim; i++) {
        microRim.push(createSVGElement('circle', {
          cx: rBase + 40, cy: 0, r: 8,
          transform: `rotate(${(360/cRim) * i})`
        }, colors[1]));
      }
      layers.push(microRim);
    }

    // Append elements to SVG
    layers.forEach(layer => layer.forEach(el => svg.appendChild(el)));

    // Prepare stroke dashoffset
    const allPaths = svg.querySelectorAll('.mandala-path');
    allPaths.forEach(el => {
      let length = (el.tagName === 'circle' && !el.getAttribute('d')) 
        ? el.getAttribute('r') * 2 * Math.PI 
        : el.getTotalLength();

      el.style.strokeDasharray = length;
      el.style.strokeDashoffset = length;
    });

    // Animate trace in
    const timer1 = setTimeout(() => {
      allPaths.forEach(el => {
        el.style.transition = `stroke-dashoffset 3800ms cubic-bezier(0.25, 1, 0.5, 1)`;
        el.style.strokeDashoffset = '0';
      });
    }, 100);

    // Un-draw when animationPhase moves to final inverted step
    let timer2;
    if (animationPhase === 'inverted') {
      timer2 = setTimeout(() => {
        allPaths.forEach(el => {
          const length = el.style.strokeDasharray;
          el.style.transition = `stroke-dashoffset 3800ms ease-in-out`;
          el.style.strokeDashoffset = length;
        });
      }, 500);
    }

    return () => {
      clearTimeout(timer1);
      if (timer2) clearTimeout(timer2);
    };
  }, [animationPhase]);

  return (
    <svg
      ref={svgRef}
      id="mandala"
      className="mandala-svg"
      viewBox="-110 -110 220 220"
      preserveAspectRatio="xMidYMid slice"
    />
  );
}
