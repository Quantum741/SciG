var EPISODES_MODERN = [
  {
    id: 'e018', era: 'modern', year: '1897', ys: 1897, month: 'April 30',
    scientist: 'J.J. Thomson', sciId: 's013', country: 'England', type: 'experiment',
    title: 'The Electron — Atoms Are Not Indivisible',
    tagline: 'The first subatomic particle',
    idea: 'Physicists knew that electrical current involved tiny charged particles. Crookes tubes (sealed glass tubes with high voltage applied) produced mysterious "cathode rays" that caused glass to glow. Thomson set out to determine what these rays actually were.',
    discovery: 'Cathode rays are made of tiny negatively charged particles — electrons — with a mass nearly 2,000 times smaller than the lightest atom (hydrogen). These electrons come from atoms, meaning atoms have internal structure.',
    experiment: 'Thomson applied both electric and magnetic fields to cathode rays and measured their deflection. By adjusting the fields until deflection balanced, he could measure e/m (charge-to-mass ratio) of the particles: 1.76 × 10¹¹ C/kg — far too high for any known atom. He repeated this with different metals and gases — always the same e/m ratio.',
    solved: 'Proved atoms have internal structure. Discovered the first subatomic particle. Established that electric current is the flow of electrons.',
    unsolved: [
      { q: 'What does the inside of an atom look like?', by: 'Rutherford, 1911 — electrons orbit a tiny dense nucleus' }
    ],
    context: 'The Eiffel Tower had been built 8 years earlier. Marconi was transmitting radio signals. X-rays had been discovered by Röntgen two years earlier.',
    connections: [
      { type: 'forward', label: 'Atom model refined by Rutherford', year: '1911', episodeId: 'e020', text: 'Rutherford\'s gold foil experiment reveals the nuclear atom' }
    ],
    everyday: 'Cathode ray tubes became television screens. Electron beams are used in electron microscopes and particle accelerators. Understanding the electron enabled all of electronics.',
    rank: 12
  },
  {
    id: 'e019', era: 'modern', year: '1905', ys: 1905, month: 'June 30',
    scientist: 'Albert Einstein', sciId: 's014', country: 'Germany / Switzerland', type: 'theory',
    title: 'Special Relativity — Space, Time, and E = mc²',
    tagline: 'The most famous equation in science',
    idea: 'Einstein was 26, working as a patent clerk in Bern. He had been thinking since age 16 about a simple question: what would a light wave look like if you rode alongside it at the speed of light? Maxwell\'s equations said light always travels at c — but if you ran at c alongside it, it should appear stationary. That was impossible. For 10 years this bothered him.',
    discovery: 'The speed of light is the same for all observers, regardless of their motion. To make this true, space and time must be relative: moving clocks run slow (time dilation), moving objects shrink in the direction of motion (length contraction). And from a follow-up paper: E = mc² — energy and mass are equivalent.',
    experiment: 'Einstein\'s thought experiments: the light-clock (a photon bouncing between mirrors shows why moving clocks must run slow), and the train-lightning thought experiment (demonstrates relativity of simultaneity). Empirically supported by Michelson-Morley\'s null result.',
    solved: 'Resolved the contradiction between Newtonian mechanics and Maxwell\'s electromagnetism. Explained Michelson-Morley\'s null result. Showed mass is a form of energy.',
    unsolved: [
      { q: 'What about gravity? Special relativity does not include gravity.', by: 'Einstein himself, 1915 — general relativity extends special relativity to include gravity' },
      { q: 'How does quantum mechanics fit with relativity?', by: 'Dirac, 1928 — relativistic quantum mechanics; fully resolved only in quantum field theory (1940s–50s)' }
    ],
    context: 'Einstein published five extraordinary papers in 1905 — his annus mirabilis (miracle year). He was completely unknown. The paper on special relativity changed everything.',
    connections: [
      { type: 'forward', label: 'Extended to gravity', year: '1915', episodeId: 'e022', text: 'General relativity generalizes special relativity to curved spacetime' },
      { type: 'backward', label: 'Motivated by Maxwell', year: '1865', episodeId: 'e016', text: 'Maxwell\'s constant speed of light was the puzzle Einstein resolved' },
      { type: 'proof', label: 'E=mc² confirmed by nuclear reactions', year: '1938', text: 'Nuclear fission releases exactly the energy predicted by E = mc²' }
    ],
    everyday: 'PET scans, nuclear medicine, GPS satellite corrections, particle accelerators, and nuclear power plants all depend on E = mc².',
    rank: 1
  },
  {
    id: 'e020', era: 'modern', year: '1911', ys: 1911, month: 'April',
    scientist: 'Ernest Rutherford', sciId: 's015', country: 'New Zealand / England', type: 'experiment',
    title: "The Gold Foil Experiment — The Atomic Nucleus",
    tagline: '"Like artillery shells bouncing off tissue paper"',
    idea: 'Rutherford had been working on radioactivity and knew that alpha particles (helium nuclei) were positively charged and fast-moving. He set his assistants Geiger and Marsden to fire alpha particles at a thin gold foil. He expected them all to pass through — Thomson\'s plum pudding model had no dense core to deflect them.',
    discovery: 'The atomic nucleus. Most alpha particles passed straight through the gold foil — but 1 in 8,000 bounced nearly straight back. This meant almost all of an atom\'s mass is concentrated in a tiny, dense, positively charged nucleus, around which electrons orbit in mostly empty space.',
    experiment: 'Alpha particles from radium were fired at gold foil (1,000 atoms thick). A zinc sulfide screen surrounding the foil detected where particles arrived — by the tiny flashes of light. Rutherford: "It was almost as incredible as if you fired 15-inch shells at tissue paper and they came back and hit you."',
    solved: 'Demolished the plum pudding model. Revealed that atoms are mostly empty space. Established the nuclear model of the atom. Opened nuclear physics.',
    unsolved: [
      { q: 'What holds the nucleus together? Like charges repel — why doesn\'t the nucleus explode?', by: 'Yukawa, 1935 — the strong nuclear force, carried by pions' },
      { q: 'What are the rules governing electrons in orbit?', by: 'Bohr, 1913 — quantized orbits' }
    ],
    context: 'The Titanic would sink the following year. The Wright Brothers had flown 8 years earlier. Marie Curie had just won her second Nobel Prize.',
    connections: [
      { type: 'forward', label: 'Electron orbits quantized by Bohr', year: '1913', episodeId: 'e021', text: 'Bohr adds quantum rules to Rutherford\'s nuclear atom' },
      { type: 'backward', label: 'Electrons discovered by Thomson', year: '1897', episodeId: 'e018', text: 'Thomson\'s electron discovery made a nuclear atom necessary' }
    ],
    everyday: 'Medical imaging (X-ray, CT scan, MRI) all depend on understanding atomic structure. Nuclear power plants and nuclear medicine grew directly from understanding the nucleus.',
    rank: 9
  },
  {
    id: 'e021', era: 'modern', year: '1913', ys: 1913, month: 'July',
    scientist: 'Niels Bohr', sciId: 's016', country: 'Denmark', type: 'theory',
    title: 'The Quantum Atom — Electrons Have Fixed Orbits',
    tagline: 'Why atoms are stable, and why they glow in specific colors',
    idea: 'Rutherford\'s nuclear atom had a fatal flaw: classical physics predicted that electrons orbiting a nucleus should continuously radiate energy, spiral inward, and collapse into the nucleus in about 10⁻¹¹ seconds. Yet atoms are stable. Bohr realized the answer must involve Planck\'s and Einstein\'s quantum ideas.',
    discovery: 'Electrons orbit the nucleus only in specific, allowed energy levels. They cannot spiral inward — they are forbidden from occupying any orbit between the allowed ones. When an electron jumps from a high energy level to a lower one, it emits a photon with energy E = hf. The hydrogen spectrum corresponds exactly to these energy level transitions.',
    experiment: 'The hydrogen emission spectrum had been measured precisely — a series of specific wavelengths (the Balmer series: 656 nm, 486 nm, 434 nm, 410 nm). Bohr derived each of these wavelengths exactly from his model by quantizing electron angular momentum: L = nħ. The agreement was exact to five decimal places.',
    solved: 'Explained atomic stability. Explained the hydrogen emission spectrum exactly. First successful application of quantum ideas to atoms.',
    unsolved: [
      { q: 'Why are only certain orbits allowed? What is the deeper reason?', by: 'De Broglie, 1924 — electrons are waves; only orbits fitting a whole number of wavelengths are stable' },
      { q: 'Does this model work for atoms larger than hydrogen?', by: 'Schrödinger and Heisenberg, 1925–26 — full quantum mechanics replaces Bohr\'s model' }
    ],
    context: 'World War I was one year away. Ford was mass-producing cars. Einstein was working on general relativity.',
    connections: [
      { type: 'forward', label: 'Replaced by wave mechanics', year: '1926', episodeId: 'e025', text: 'Schrödinger\'s equation gives the full quantum mechanical atom' },
      { type: 'backward', label: 'Built on Rutherford\'s nucleus', year: '1911', episodeId: 'e020', text: 'Bohr adds quantum rules to Rutherford\'s nuclear model' }
    ],
    everyday: 'Lasers work because of stimulated emission between atomic energy levels. Neon signs, atomic clocks, MRI machines — all exploit quantized atomic energy levels first explained by Bohr.',
    rank: 13
  },
  {
    id: 'e022', era: 'modern', year: '1915', ys: 1915, month: 'November 25',
    scientist: 'Albert Einstein', sciId: 's014', country: 'Germany / Switzerland', type: 'theory',
    title: 'General Relativity — Gravity Is the Curvature of Spacetime',
    tagline: 'The most beautiful theory in physics',
    idea: 'Special relativity left out gravity. Einstein spent 10 years — the hardest intellectual work in the history of physics — trying to include it. The key insight (his "happiest thought"): a person in free fall feels no gravity. Gravity and acceleration are equivalent. Therefore gravity is not a force but a property of spacetime itself.',
    discovery: 'Mass and energy curve the fabric of spacetime. Objects follow the straightest possible paths (geodesics) through this curved spacetime — what we perceive as gravitational attraction. Einstein\'s field equations: Gμν = 8πG/c⁴ × Tμν. Consequences: light bends around massive objects, time runs slower in stronger gravity, the universe must be expanding, and extreme curvature creates black holes.',
    experiment: 'Einstein\'s thought experiments: the equivalence principle (free fall = no gravity), the rotating disk (leads to non-Euclidean geometry). Key prediction: light from a distant star should bend by 1.75 arcseconds when passing near the Sun. Tested by Eddington\'s 1919 solar eclipse expedition — observed 1.61 to 1.98 arcseconds.',
    solved: 'Replaced Newton\'s gravity with a geometrical theory that works at all speeds and field strengths. Explained the precession of Mercury\'s orbit (43 arcseconds per century — unexplained by Newton). Predicted gravitational waves, black holes, and an expanding universe.',
    unsolved: [
      { q: 'How does general relativity merge with quantum mechanics?', by: 'Not yet solved — the greatest open problem in physics' },
      { q: 'Do black holes really exist?', by: 'LIGO 2015 (gravitational waves from black hole merger), EHT 2019 (first image of black hole M87*)' }
    ],
    context: 'World War I was raging across Europe. Einstein published the final field equations on November 25, 1915 — beating David Hilbert by 5 days in what became a famous priority dispute.',
    connections: [
      { type: 'backward', label: 'Extends special relativity', year: '1905', episodeId: 'e019', text: 'Special relativity is a local limit of general relativity (no gravity)' },
      { type: 'proof', label: 'Light bending confirmed', year: '1919', episodeId: 'e023', text: 'Eddington\'s eclipse expedition measures 1.75" light deflection' },
      { type: 'forward', label: 'Gravitational waves detected', year: '2015', episodeId: 'e030', text: 'LIGO detects spacetime ripples from a black hole merger 1.3 billion light-years away' }
    ],
    everyday: 'GPS satellites must correct for gravitational time dilation using general relativity — without the correction, GPS would drift by approximately 11 km per day.',
    rank: 3
  },
  {
    id: 'e023', era: 'modern', year: '1919', ys: 1919, month: 'May 29',
    scientist: 'Arthur Eddington & Frank Dyson', sciId: 's017', country: 'England', type: 'experiment',
    title: 'Solar Eclipse — Einstein Is Right',
    tagline: 'A telegram from the jungle that changed everything',
    idea: 'Einstein\'s general relativity predicted that light would bend near massive objects. The Sun is the nearest massive object, but normally its glare makes it impossible to see stars near it. A total solar eclipse provides a brief window to photograph stars near the solar limb.',
    discovery: 'Starlight passing near the Sun is deflected by 1.75 arcseconds — exactly Einstein\'s prediction from general relativity. Newton\'s gravity predicts only 0.875 arcseconds (half as much). Eddington\'s observations showed 1.61 to 1.98 arcseconds — consistent with Einstein, inconsistent with Newton.',
    experiment: 'Two expeditions: Eddington to Príncipe Island (West Africa), Crommelin to Sobral (Brazil). During the eclipse (6 minutes 51 seconds of totality), they photographed the star field near the Sun, then compared positions to night-sky photographs taken months earlier.',
    solved: 'First experimental confirmation of general relativity. Proved that gravity bends light. Made Einstein a worldwide celebrity — New York Times headline: "Lights All Askew in the Heavens."',
    unsolved: [
      { q: 'Does Einstein\'s gravity work in all regimes — including extreme ones like black holes?', by: 'Gradually confirmed through precise tests, culminating in LIGO 2015 and EHT 2019' }
    ],
    context: 'World War I had ended 6 months earlier. The world was shattered and hungry for good news — a universal theory transcending national borders was welcomed.',
    connections: [
      { type: 'backward', label: 'Tests Einstein\'s GR', year: '1915', episodeId: 'e022', text: 'Eddington\'s result is the first confirmation of general relativity' }
    ],
    everyday: 'Eddington, a pacifist Quaker, confirming the theory of a German physicist during post-war tensions — became a symbol of science\'s universality.',
    rank: 27
  },
  {
    id: 'e024', era: 'modern', year: '1900', ys: 1900, month: 'December 14',
    scientist: 'Max Planck', sciId: 's018', country: 'Germany', type: 'theory',
    title: 'The Quantum — Energy Comes in Lumps',
    tagline: 'A desperate mathematical trick that changed everything',
    idea: 'The "ultraviolet catastrophe": classical physics predicted that a hot glowing object should emit infinite energy at high frequencies — an obvious absurdity. Experimentally, hot objects emit a specific spectrum that classical physics completely failed to explain. Planck was determined to derive the correct formula.',
    discovery: 'Energy is not continuous — it comes in discrete packets called quanta. The energy of each quantum is E = hf, where f is the frequency and h = 6.626 × 10⁻³⁴ J·s (Planck\'s constant). This single assumption, applied to the emission of radiation, gave a formula matching the observed blackbody spectrum exactly. Planck called it a "desperate act."',
    experiment: 'Planck fit the blackbody radiation curve by assuming oscillators could only emit or absorb energy in multiples of hf. He then worked backward to find a theoretical justification — and found none that satisfied him. But the formula was perfect, and h was constant across all frequencies.',
    solved: 'Solved the ultraviolet catastrophe. Gave the correct formula for blackbody radiation. Introduced quantization of energy — the foundation of all quantum theory.',
    unsolved: [
      { q: 'Is energy quantization a mathematical trick, or does it reflect something real about nature?', by: 'Einstein, 1905 — photons are real; light genuinely consists of quantized packets of energy' },
      { q: 'If energy is quantized, what else is quantized?', by: 'Bohr (atomic orbits), de Broglie (matter waves), Schrödinger and Heisenberg (full quantum mechanics)' }
    ],
    context: 'Queen Victoria died in January 1901. Freud published The Interpretation of Dreams the same year. The Wright Brothers were 3 years from flight.',
    connections: [
      { type: 'forward', label: 'Extended to light by Einstein', year: '1905', episodeId: 'e028', text: 'Einstein shows light itself is quantized into photons' },
      { type: 'forward', label: 'Applied to atoms by Bohr', year: '1913', episodeId: 'e021', text: 'Bohr applies E=hf to atomic transitions' }
    ],
    everyday: 'LED lights, solar panels, lasers, digital cameras (CCD sensors), and MRI machines all work on quantum mechanical principles that start with Planck\'s constant.',
    rank: 7
  },
  {
    id: 'e028', era: 'modern', year: '1905', ys: 1905, month: 'March',
    scientist: 'Albert Einstein', sciId: 's014', country: 'Germany / Switzerland', type: 'theory',
    title: 'The Photoelectric Effect — Light Is Made of Photons',
    tagline: 'Why Einstein won the Nobel Prize — not for relativity',
    idea: 'When light hits a metal surface, electrons are ejected — but only if the light\'s frequency exceeds a threshold. Bright red light ejects nothing; dim blue light ejects electrons immediately. Classical wave theory could not explain this frequency threshold.',
    discovery: 'Light consists of discrete packets of energy — photons — with energy E = hf. An electron can only be ejected if a single photon has enough energy. Intensity does not matter — frequency does. This proved that light is quantized.',
    experiment: 'Controlled experiments measuring the kinetic energy of ejected electrons versus light frequency. Kinetic energy = hf − φ (where φ is the work function). The graph is a straight line with slope h — Planck\'s constant. No threshold for intensity — only for frequency.',
    solved: 'Proved photons are real. Established wave-particle duality for light. Extended Planck\'s quantum hypothesis from emission to all light.',
    unsolved: [
      { q: 'If light is photons, how do we explain interference and diffraction which require waves?', by: 'Quantum electrodynamics (QED), 1940s–50s — light is both wave and particle simultaneously' }
    ],
    context: 'Einstein published this as one of his five miracle year papers in March 1905. He was a 26-year-old patent clerk.',
    connections: [
      { type: 'backward', label: 'Built on Planck\'s quantum', year: '1900', episodeId: 'e024', text: 'Einstein extends Planck\'s quantization from emission to all light' }
    ],
    everyday: 'Solar panels, photomultiplier tubes, digital cameras, and photovoltaics — all operate on the photoelectric effect. This is what won Einstein his Nobel Prize in 1921.',
    rank: 22
  }
];