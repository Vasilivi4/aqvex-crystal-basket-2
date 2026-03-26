const svg = `<svg width="0" height="0" style="position:absolute" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="wavy">
      <feTurbulence x="0" y="0" baseFrequency="0.15" numOctaves="4" seed="5" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
</svg>`;

document.body.insertAdjacentHTML('afterbegin', svg);