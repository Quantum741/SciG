var EPISODES_ELECTROMAGNETIC = [
  {
    id: 'e016', era: 'electromagnetic', year: '1865', ys: 1865, month: 'January',
    scientist: 'James Clerk Maxwell', sciId: 's011', country: 'Scotland', type: 'theory',
    title: "Maxwell's Equations — Light Is an Electromagnetic Wave",
    tagline: 'Four equations that predicted radio, proved the speed of light, and launched relativity',
    idea: 'Maxwell set himself the task of turning Faraday\'s experimental discoveries into mathematics. Faraday described his "field lines" in physical terms. Maxwell translated them into equations, added one crucial theoretical correction, and made one of the greatest discoveries in physics.',
    discovery: 'Electricity, magnetism, and light are all manifestations of one phenomenon — the electromagnetic field. Four equations describe all of classical electromagnetism. From these, electromagnetic waves travel at c = 1/√(ε₀μ₀) = 2.998 × 10⁸ m/s — exactly the measured speed of light.',
    experiment: 'Maxwell added a "displacement current" term to Ampère\'s law to fix a mathematical inconsistency. This was purely theoretical. But the corrected equations predicted electromagnetic waves traveling at exactly the speed of light. Maxwell wrote: "Light itself is an electromagnetic disturbance propagated through the field."',
    solved: 'Proved light is an electromagnetic wave. Unified electricity, magnetism, and optics into one theory. Predicted radio waves 22 years before Hertz discovered them. Set the stage for Einstein\'s special relativity.',
    unsolved: [
      { q: 'What carries electromagnetic waves? What is the luminiferous aether?', by: 'Michelson-Morley 1887 + Einstein 1905 — there is no aether; light needs no medium' },
      { q: 'Can charges move at any speed?', by: 'Einstein, 1905 — no, nothing moves faster than light' }
    ],
    context: 'The American Civil War had just ended. Lincoln was assassinated the same year Maxwell published. Transatlantic telegraph cable had just been laid.',
    connections: [
      { type: 'backward', label: 'Built on Faraday', year: '1831', episodeId: 'e015', text: 'Faraday\'s experimental discoveries are the raw material Maxwell mathematized' },
      { type: 'forward', label: 'Confirmed by Hertz', year: '1887', text: 'Hertz generates and detects radio waves, confirming Maxwell\'s prediction' },
      { type: 'forward', label: 'Inspires Einstein\'s relativity', year: '1905', episodeId: 'e019', text: 'The constant speed of light in Maxwell\'s equations leads Einstein to special relativity' }
    ],
    everyday: 'Every wireless device — radio, WiFi, Bluetooth, mobile phones, GPS, radar — operates on Maxwell\'s equations. He is the most underrated physicist in history.',
    rank: 4
  },
  {
    id: 'e017', era: 'electromagnetic', year: '1887', ys: 1887, month: 'November',
    scientist: 'Michelson & Morley', sciId: 's012', country: 'USA', type: 'experiment',
    title: 'No Aether — Speed of Light Is Constant',
    tagline: 'The most famous failed experiment in history',
    idea: 'Maxwell\'s waves needed a medium to travel through. Physicists called this the "luminiferous aether." Since Earth moves around the Sun, it should be moving through the aether. Michelson built the most sensitive interferometer ever made to detect this aether wind.',
    discovery: 'There is no aether wind. The speed of light is the same in all directions, regardless of Earth\'s motion. This was called the "null result" — the experiment found exactly nothing of what it was looking for.',
    experiment: 'The Michelson interferometer split a light beam into two perpendicular paths (~11 meters each after multiple reflections), then recombined them. Any difference in speed would cause interference fringes to shift. The device was sensitive enough to detect 1/40th of the expected shift. Observed shift: zero.',
    solved: 'Proved the luminiferous aether does not exist. Showed the speed of light is truly constant and independent of the observer\'s motion.',
    unsolved: [
      { q: 'If there is no aether and light speed is constant for all observers, what happens to time and space?', by: 'Einstein, 1905 — time and space are relative; they stretch and compress to keep light speed constant' }
    ],
    context: 'The same year, Hertz was discovering radio waves. The Industrial Revolution was in full swing. The automobile was just being invented by Benz.',
    connections: [
      { type: 'forward', label: 'Explained by Einstein', year: '1905', episodeId: 'e019', text: 'Einstein\'s special relativity explains why the null result was the only possible outcome' }
    ],
    everyday: 'GPS works only because the constant speed of light allows precise timing. Every laser and optical fiber depends on the constant behavior of light that Michelson and Morley proved.',
    rank: 20
  }
];