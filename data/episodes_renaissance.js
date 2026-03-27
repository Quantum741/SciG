var EPISODES_RENAISSANCE = [
  {
    id: 'e006', era: 'renaissance', year: '1543', ys: 1543, month: 'May',
    scientist: 'Nicolaus Copernicus', sciId: 's006', country: 'Poland', type: 'theory',
    title: 'Earth Moves — The Heliocentric Revolution',
    tagline: 'The most world-changing idea in the history of science',
    idea: 'Copernicus was a mathematician and Catholic canon who spent decades trying to simplify the Ptolemaic system of epicycles. He realized something shocking: the mathematics became vastly simpler if the Sun, not the Earth, was at the center.',
    discovery: 'The Sun is at the center of the solar system. Earth rotates on its axis once a day. Earth orbits the Sun once a year. Published in De Revolutionibus Orbium Coelestium — legend says Copernicus saw the first printed copy on his deathbed.',
    experiment: 'Mathematical analysis of existing astronomical observations. Copernicus showed that retrograde planetary motion was a natural consequence of Earth and other planets orbiting the Sun at different speeds — not an elaborate epicycle system.',
    solved: 'Simplified planetary prediction enormously. Displaced Earth — and humanity — from the center of the universe. Began the Scientific Revolution.',
    unsolved: [
      { q: 'Are planetary orbits circular or something else?', by: 'Kepler, 1609 — ellipses, not circles' },
      { q: 'What force keeps planets in orbit?', by: 'Newton, 1687 — universal gravitation' }
    ],
    context: 'Michelangelo had just finished the Sistine Chapel. Magellan\'s crew had completed the first circumnavigation of Earth. The printing press was 90 years old.',
    connections: [
      { type: 'forward', label: 'Confirmed by Galileo', year: '1610', episodeId: 'e009', text: 'Galileo\'s telescope provides direct evidence for heliocentrism' },
      { type: 'forward', label: 'Mathematized by Kepler', year: '1609', episodeId: 'e007', text: 'Kepler derives the exact mathematical laws of planetary motion' }
    ],
    everyday: 'Every time you look at a star at night, you are seeing it from a moving platform — Earth orbiting the Sun at 30 km/s.',
    rank: 3
  },
  {
    id: 'e007', era: 'renaissance', year: '1609', ys: 1609, month: 'March',
    scientist: 'Johannes Kepler', sciId: 's007', country: 'Germany', type: 'theory',
    title: 'Planetary Orbits Are Ellipses',
    tagline: 'The first precise mathematical laws of nature',
    idea: 'Kepler had access to the most precise astronomical measurements in history — Tycho Brahe\'s 20 years of naked-eye planetary observations. Kepler spent 8 years trying to fit the orbit of Mars to a circle. It never fit. One day he tried an ellipse.',
    discovery: 'First Law: Planets orbit the Sun in ellipses with the Sun at one focus. Second Law: A planet sweeps equal areas in equal times. Third Law (1619): T² ∝ R³ — the square of a planet\'s orbital period equals the cube of its average distance from the Sun.',
    experiment: 'Mathematical curve-fitting of Tycho Brahe\'s Mars observations. Kepler tried 40 different circular orbit models before accepting that the orbit was an ellipse. He called it a "cartload of dung" because it seemed inelegant — but the data forced it.',
    solved: 'First precise, quantitative, predictive laws of planetary motion. Killed the last epicycles. Showed that a single formula connects all planets.',
    unsolved: [
      { q: 'Why do planets follow these laws? What force causes this?', by: 'Newton, 1687 — derived all three Kepler laws from F = GMm/r²' }
    ],
    context: 'Galileo was building his first telescope. Shakespeare had just written Hamlet. The Thirty Years\' War would begin 9 years later.',
    connections: [
      { type: 'forward', label: 'Explained by Newton', year: '1687', episodeId: 'e014', text: 'Newton derives all three Kepler laws from F = GMm/r²' },
      { type: 'backward', label: 'Built on Copernicus', year: '1543', episodeId: 'e006', text: 'Without heliocentrism, elliptical orbits make no sense' }
    ],
    everyday: 'NASA uses Kepler\'s Third Law to calculate every space mission trajectory. The Kepler Space Telescope (2009) was named in his honor.',
    rank: 10
  },
  {
    id: 'e008', era: 'renaissance', year: '1604', ys: 1604, month: 'Unknown',
    scientist: 'Galileo Galilei', sciId: 's008', country: 'Italy', type: 'experiment',
    title: 'All Bodies Fall at the Same Rate',
    tagline: 'Aristotle was wrong. Experiment proves it.',
    idea: 'Galileo was skeptical of Aristotle\'s claim that heavier objects fall faster. Objects fell too fast to time directly, so he invented a brilliant trick: he slowed gravity by rolling balls down inclined planes.',
    discovery: 'All objects fall at the same rate in vacuum, regardless of mass. The distance fallen increases as the square of time: d = ½at². This constant acceleration g ≈ 9.8 m/s² is the same for all objects.',
    experiment: 'Galileo used a long wooden board with a groove, tilted at various angles. He timed the balls with water flowing into a container. He repeated hundreds of measurements and found d = ½at² regardless of the ball\'s weight.',
    solved: 'Demolished 2,000 years of Aristotelian physics. Proved experimental measurement could override authority. Established that mathematics describes physical motion. Founded kinematics.',
    unsolved: [
      { q: 'What causes the gravitational acceleration? Why exactly 9.8 m/s²?', by: 'Newton, 1687 — gravity is a force proportional to mass, inversely proportional to distance squared' }
    ],
    context: 'The telescope had not yet been invented. Shakespeare was writing Hamlet and Othello. The Mughal Empire was at its height under Akbar.',
    connections: [
      { type: 'forward', label: 'Unified by Newton', year: '1687', episodeId: 'e014', text: 'Newton shows Galileo\'s g is just universal gravitation at Earth\'s surface' },
      { type: 'conflict', label: 'Contradicts Aristotle', year: '350 BC', episodeId: 'e003', text: 'Aristotle taught that heavier objects fall faster' }
    ],
    everyday: 'The equivalence of gravitational and inertial mass that Galileo observed becomes, in Einstein\'s hands, the entire basis of general relativity.',
    rank: 17
  },
  {
    id: 'e009', era: 'renaissance', year: '1610', ys: 1610, month: 'January',
    scientist: 'Galileo Galilei', sciId: 's008', country: 'Italy', type: 'experiment',
    title: 'The Telescope Reveals the Universe',
    tagline: 'Four moons, craters on the Moon, and the end of ancient cosmology',
    idea: 'Galileo heard that a Dutch spectacle-maker had built a device that made distant objects appear closer. Within one day of hearing the description, Galileo built his own, improved it, and pointed it at the sky.',
    discovery: 'The Moon has mountains and craters — it is not a perfect sphere. The Milky Way is made of innumerable individual stars. Jupiter has four moons orbiting it — proof that not everything orbits Earth. Venus shows phases like the Moon — proof it orbits the Sun.',
    experiment: 'Galileo ground lenses to 30× magnification and made systematic observations, recording everything with detailed sketches in Sidereus Nuncius (Starry Messenger), published March 1610. He tracked Jupiter\'s four moons every night for months.',
    solved: 'Provided direct observational evidence for heliocentrism. Destroyed the idea of celestial perfection. Showed that moons could orbit bodies other than Earth.',
    unsolved: [
      { q: 'What exactly are those rings around Saturn?', by: 'Huygens, 1655 — a flat ring of material' },
      { q: 'What lies beyond what we can see?', by: 'Hubble, 1924 — galaxies beyond our own Milky Way' }
    ],
    context: 'Galileo would be put under house arrest in 1633 for defending Copernicus. He died in 1642 — the same year Newton was born.',
    connections: [
      { type: 'forward', label: 'Confirmed by Newton', year: '1687', episodeId: 'e014', text: 'Newton\'s gravitation explains Jupiter\'s moons mathematically' }
    ],
    everyday: 'Galileo\'s improvements to telescope-making technique launched optical instruments — microscopes, surveying equipment, binoculars — that transformed science and exploration.',
    rank: 14
  },
  {
    id: 'e014', era: 'renaissance', year: '1687', ys: 1687, month: 'July 5',
    scientist: 'Isaac Newton', sciId: 's009', country: 'England', type: 'both',
    title: 'Principia Mathematica — The Grand Unified Theory of Motion',
    tagline: 'F = ma and gravity connects the heavens to Earth',
    idea: 'During the Great Plague of 1665–66, Cambridge closed and Newton retreated to his farm at Woolsthorpe. In 18 months, he invented calculus, discovered the composition of white light, and conceived universal gravitation. Legend has it an apple fell and he wondered: could the same force that pulls the apple also hold the Moon in orbit?',
    discovery: 'Three Laws of Motion: (1) Objects stay at rest or in uniform motion unless acted on by a force. (2) F = ma. (3) Every action has an equal and opposite reaction. Universal Gravitation: F = GMm/r². This single equation explains falling apples, the Moon\'s orbit, tides, and the motion of every planet.',
    experiment: 'Newton calculated that if the Moon were falling toward Earth under gravity (reduced by the square of its distance), the rate would exactly match the Moon\'s observed orbital acceleration. The Moon is, in fact, continuously falling — it just moves forward fast enough to keep missing the Earth.',
    solved: 'Unified terrestrial and celestial mechanics for the first time. Derived all three of Kepler\'s laws as mathematical consequences. Explained tides. Made physics a precise, predictive science. Invented calculus to do it.',
    unsolved: [
      { q: 'What is gravity? What carries gravitational force across empty space?', by: 'Einstein, 1915 — gravity is spacetime curvature, not a force' },
      { q: 'Does gravity work the same at all scales and speeds?', by: 'Einstein, 1905 and 1915 — at very high speeds and very strong gravity, Newton\'s laws need correction' },
      { q: 'What about very small particles?', by: 'Quantum mechanics, 1920s — at atomic scales, Newton\'s laws completely break down' }
    ],
    context: 'Louis XIV\'s France was the dominant European power. Newton\'s friend Halley paid for the printing of Principia out of his own pocket. Halley\'s Comet\'s return was predicted using these laws.',
    connections: [
      { type: 'forward', label: 'Completed by Einstein', year: '1915', episodeId: 'e022', text: 'Einstein shows Newton\'s gravity is an approximation of spacetime curvature' },
      { type: 'backward', label: 'Built on Galileo', year: '1604', episodeId: 'e008', text: 'Newton\'s first law formalizes Galileo\'s inertia principle' },
      { type: 'backward', label: 'Built on Kepler', year: '1609', episodeId: 'e007', text: 'Newton derives all three Kepler laws from F = GMm/r²' },
      { type: 'proof', label: 'Confirmed by Eddington', year: '1919', episodeId: 'e023', text: 'Light bending during eclipse confirms gravity acts on light too' }
    ],
    everyday: 'GPS satellites, spacecraft trajectories, every bridge and building ever calculated, ocean tide prediction — all use Newton\'s laws. The limits of his theory were not found for 200 years.',
    rank: 2
  }
];