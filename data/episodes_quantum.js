var EPISODES_QUANTUM = [
  {
    id: 'e025', era: 'quantum', year: '1926', ys: 1926, month: 'January 26',
    scientist: 'Erwin Schrödinger', sciId: 's019', country: 'Austria', type: 'theory',
    title: "The Schrödinger Equation — The Wave Nature of Matter",
    tagline: 'The most important equation in chemistry and atomic physics',
    idea: 'De Broglie (1924) had proposed that electrons have wave nature, with λ = h/mv. Schrödinger asked: if electrons are waves, there must be a wave equation for them — just as there is a wave equation for light and for sound. He derived it during Christmas 1925 in the Alps.',
    discovery: 'The Schrödinger equation (iħ ∂ψ/∂t = Ĥψ) describes how the quantum wavefunction ψ evolves over time. |ψ|² gives the probability of finding a particle at a given location. Solved for hydrogen: gives exact energy levels matching the Bohr model — and predicts the shapes of atomic orbitals (s, p, d, f).',
    experiment: 'Schrödinger showed his equation reproduced the hydrogen spectrum exactly. He also showed it was mathematically equivalent to Heisenberg\'s matrix mechanics — two different formulations of the same quantum mechanics.',
    solved: 'Gave quantum mechanics its working equation. Explained atomic orbital shapes and all of chemistry from first principles. Made quantum mechanics usable for real calculations.',
    unsolved: [
      { q: 'What does the wavefunction actually mean? Is it real?', by: 'Still debated — the "measurement problem" remains open: Copenhagen interpretation, Many-Worlds, pilot wave theory, etc.' },
      { q: 'Does this work for relativistic particles?', by: 'Dirac, 1928 — the Dirac equation combines quantum mechanics with special relativity' }
    ],
    context: 'The Roaring Twenties were in full swing. Jazz music was revolutionizing American culture. The same year, television was first demonstrated by John Logie Baird.',
    connections: [
      { type: 'parallel', label: 'Heisenberg\'s matrix mechanics', year: '1925', text: 'Heisenberg derives quantum mechanics independently using matrices — Schrödinger proves they are equivalent' },
      { type: 'forward', label: 'Relativistic extension by Dirac', year: '1928', text: 'Dirac\'s equation is the relativistic version of Schrödinger\'s equation' }
    ],
    everyday: 'Transistors, LEDs, lasers, MRI machines, electron microscopes, and all of modern chemistry and materials science are applications of the Schrödinger equation. The entire semiconductor industry — your phone, your computer — is quantum mechanics.',
    rank: 11
  },
  {
    id: 'e026', era: 'quantum', year: '1927', ys: 1927, month: 'February',
    scientist: 'Werner Heisenberg', sciId: 's020', country: 'Germany', type: 'theory',
    title: 'The Uncertainty Principle',
    tagline: 'Not a limitation of measurement — a fundamental property of reality',
    idea: 'Heisenberg was trying to understand the physical meaning of his matrix mechanics. He asked: how would you actually measure the position of an electron? You would need to bounce a photon off it. But the photon\'s momentum would disturb the electron.',
    discovery: 'Δx · Δp ≥ ħ/2. The more precisely you know a particle\'s position (Δx), the less precisely you can know its momentum (Δp), and vice versa. Also: ΔE · Δt ≥ ħ/2. This is not about measurement error — a particle literally does not have a definite position and momentum simultaneously.',
    experiment: 'Heisenberg\'s thought experiment: the "gamma-ray microscope." To see an electron\'s position, you need high-frequency (short wavelength) photons — which kick the electron with high momentum. To minimize the kick, use long wavelength photons — which give poor position resolution. The trade-off is exactly Δx · Δp ≥ ħ/2.',
    solved: 'Explained why the Bohr atom model\'s deterministic orbits were wrong. Established the fundamental probabilistic nature of quantum mechanics. Explained why atoms don\'t collapse.',
    unsolved: [
      { q: 'Does quantum mechanics mean God "plays dice"?', by: 'Einstein said no. Bell\'s theorem (1964) and experiments (Aspect 1982) showed Einstein was wrong; nature is fundamentally probabilistic.' },
      { q: 'Can we interpret quantum mechanics without probability?', by: 'Many-Worlds interpretation (Everett, 1957) — still actively debated' }
    ],
    context: 'Stalin was consolidating power in the Soviet Union. Charles Lindbergh completed the first solo transatlantic flight the same year. The first sound movie (The Jazz Singer) was released.',
    connections: [
      { type: 'parallel', label: 'Simultaneous with Schrödinger', year: '1926', episodeId: 'e025', text: 'Heisenberg and Schrödinger develop equivalent formulations of quantum mechanics' },
      { type: 'conflict', label: 'Einstein disputes it at Solvay', year: '1927', text: 'Einstein designs thought experiments trying to violate uncertainty — Bohr refutes each one' }
    ],
    everyday: 'Heisenberg uncertainty underlies the tunnel effect in transistors, the zero-point energy that prevents liquid helium from freezing, and the spectral line widths used in astrophysics.',
    rank: 18
  }
];