var WORLD_TOUR = [
  { flag: '🇬🇷', country: 'Greece — Miletus, Athens, Syracuse', discoveries: 'Thales, Democritus, Aristotle, Archimedes, Pythagoras, Hipparchus' },
  { flag: '🌙', country: 'Iraq / Egypt — Islamic Golden Age', discoveries: 'Ibn al-Haytham, Al-Biruni, Al-Kindi, Jabir ibn Hayyan' },
  { flag: '🇵🇱', country: 'Poland', discoveries: 'Copernicus — heliocentric system (1543)' },
  { flag: '🇮🇹', country: 'Italy', discoveries: 'Galileo Galilei, Leonardo da Vinci, Volta (battery), Fermi (nuclear reactor)' },
  { flag: '🇩🇪', country: 'Germany', discoveries: 'Kepler, Gauss, Kirchhoff, Röntgen, Planck, Heisenberg, Hertz' },
  { flag: '🇬🇧', country: 'England', discoveries: 'Newton, Faraday, Maxwell, Thomson, Cavendish, Joule, Dalton, Young' },
  { flag: '🇫🇷', country: 'France', discoveries: 'Lavoisier, Coulomb, Ampère, Carnot, Becquerel, Pierre and Marie Curie' },
  { flag: '🇩🇰', country: 'Denmark', discoveries: 'Niels Bohr (atomic model), Ørsted (electromagnetism)' },
  { flag: '🇦🇹', country: 'Austria', discoveries: 'Schrödinger (wave equation), Boltzmann (thermodynamics), Mach, Pauli' },
  { flag: '🇳🇿', country: 'New Zealand / England', discoveries: 'Rutherford (nuclear atom, proton, neutron)' },
  { flag: '🇨🇭', country: 'Switzerland / CERN (International)', discoveries: 'Einstein (Bern 1905), Higgs boson (2012), W & Z bosons, WWW' },
  { flag: '🇺🇸', country: 'USA', discoveries: 'Michelson-Morley, Millikan, Compton, Feynman, Gell-Mann, LIGO collaboration' }
];

const RIVALRY_DATA = {
  title: 'Newton vs Leibniz: The Calculus Wars',
  sci1: { name: 'Isaac Newton', dates: '1643–1727' },
  sci2: { name: 'Gottfried Leibniz', dates: '1646–1716' },
  description: 'The most bitter scientific priority dispute in history — two of the greatest minds of the 17th century both claiming to have invented calculus.',
  chapters: [
    {
      num: 'Chapter I', title: 'The Discovery',
      text: 'Newton invents calculus between 1665 and 1666 during the plague years at Woolsthorpe. He calls it "the method of fluxions." He tells almost nobody. His results circulate in private manuscripts but he does not publish.'
    },
    {
      num: 'Chapter II', title: 'Leibniz Enters',
      text: 'In 1675, Leibniz independently invents calculus — developing a superior notation (the dx/dy notation we use today). He publishes in 1684, nine years before Newton publishes his own account.'
    },
    {
      num: 'Chapter III', title: 'The Accusation',
      text: 'In 1711, the Royal Society (of which Newton is President) begins an investigation. Newton secretly authors much of the investigation\'s final report declaring himself the inventor. This is later widely condemned as a conflict of interest.'
    },
    {
      num: 'Chapter IV', title: 'The Consequences',
      text: 'Leibniz dies in 1716, isolated, his reputation damaged. British mathematicians used Newton\'s inferior notation for 100 years, falling behind the European continent. Modern historians credit both men with independent invention — but Leibniz\'s notation won.'
    }
  ]
};

const WHATIF_DATA = [
  {
    title: 'What if Newton never discovered gravity?',
    text: 'Without the inverse square law of gravitation, Kepler\'s orbital laws would have remained empirical rules with no explanation. The unification of terrestrial and celestial mechanics might have been delayed by 50–100 years. The Industrial Revolution\'s precision engineering would have been impossible. We might not have reached the Moon until the late 21st century — if ever.'
  },
  {
    title: 'What if the Church had suppressed Copernicus permanently?',
    text: 'Without heliocentrism, Kepler could not have found elliptical orbits, Newton could not have formulated universal gravitation, and the Scientific Revolution might never have happened at the speed it did. China and the Islamic world both had more advanced astronomy at the time — perhaps physics would have developed there first.'
  },
  {
    title: 'What if Einstein failed his patent clerk exams in 1902?',
    text: 'Without a stable income, Einstein could not have spent his evenings pursuing physics. His 1905 miracle year might never have happened. Special relativity was not discovered by any established physicist at the time — Maxwell\'s equations had been sitting there for 40 years with the implied constant speed of light. Without Einstein, perhaps Poincaré (who came very close) would have developed it. General relativity, however, required Einstein\'s specific insight about the equivalence principle — it might have taken decades longer.'
  },
  {
    title: 'What if quantum mechanics had been rejected?',
    text: 'Without quantum mechanics: no transistors (1947), no silicon chips, no computers, no internet. No lasers (1960), no fiber optics, no barcode scanners, no laser surgery. No MRI machines. No LED lighting. No solar panels. The entire digital world vanishes. We would be living — at best — in a world of electromechanical computers and vacuum tubes, with no understanding of chemical bonding.'
  },
  {
    title: 'What if the Michelson-Morley experiment had detected the aether?',
    text: 'If the aether had been detected, physics would have continued with a preferred reference frame. Special relativity would not have been needed. Without special relativity, E = mc² would not have been derived, and nuclear weapons and nuclear power might never have been developed. The 20th century would have been profoundly different.'
  }
];

const TOP50_DATA = [
  { rank: 1,  year: '1905',    title: 'Special Relativity & E = mc²',           scientist: 'Einstein',         episodeId: 'e019' },
  { rank: 2,  year: '1687',    title: 'Universal Gravitation & Laws of Motion', scientist: 'Newton',           episodeId: 'e014' },
  { rank: 3,  year: '1915',    title: 'General Relativity',                     scientist: 'Einstein',         episodeId: 'e022' },
  { rank: 4,  year: '1865',    title: "Maxwell's Equations — Light is EM Wave", scientist: 'Maxwell',          episodeId: 'e016' },
  { rank: 5,  year: '1831',    title: 'Electromagnetic Induction',              scientist: 'Faraday',          episodeId: 'e015' },
  { rank: 6,  year: '1021',    title: 'Book of Optics & Scientific Method',     scientist: 'Ibn al-Haytham',   episodeId: 'e005' },
  { rank: 7,  year: '1900',    title: 'The Quantum — E = hf',                   scientist: 'Planck',           episodeId: 'e024' },
  { rank: 8,  year: '400 BC',  title: 'Atomic Theory',                         scientist: 'Democritus',       episodeId: 'e002' },
  { rank: 9,  year: '1911',    title: 'The Atomic Nucleus',                     scientist: 'Rutherford',       episodeId: 'e020' },
  { rank: 10, year: '1609',    title: "Kepler's Laws of Planetary Motion",      scientist: 'Kepler',           episodeId: 'e007' },
  { rank: 11, year: '1926',    title: "The Schrödinger Equation",               scientist: 'Schrödinger',      episodeId: 'e025' },
  { rank: 12, year: '1897',    title: 'Discovery of the Electron',              scientist: 'J.J. Thomson',     episodeId: 'e018' },
  { rank: 13, year: '1913',    title: 'The Bohr Atom — Quantized Orbits',       scientist: 'Bohr',             episodeId: 'e021' },
  { rank: 14, year: '1610',    title: 'The Telescope Reveals the Universe',     scientist: 'Galileo',          episodeId: 'e009' },
  { rank: 15, year: '250 BC',  title: "Archimedes' Principle of Buoyancy",      scientist: 'Archimedes',       episodeId: 'e004' },
  { rank: 16, year: '2015',    title: 'Gravitational Waves Detected',           scientist: 'LIGO Collaboration',episodeId: 'e030' },
  { rank: 17, year: '1604',    title: 'All Bodies Fall at the Same Rate',       scientist: 'Galileo',          episodeId: 'e008' },
  { rank: 18, year: '1927',    title: 'The Uncertainty Principle',              scientist: 'Heisenberg',       episodeId: 'e026' },
  { rank: 19, year: '1543',    title: 'Heliocentric Solar System',              scientist: 'Copernicus',       episodeId: 'e006' },
  { rank: 20, year: '1887',    title: 'Speed of Light Is Constant — No Aether', scientist: 'Michelson & Morley',episodeId: 'e017' }
];

const BADGES_DATA = [
  { id: 'b1', icon: '⚡', name: 'Ancient World',    era: 'ancient' },
  { id: 'b2', icon: '🌙', name: 'Golden Age',        era: 'islamic' },
  { id: 'b3', icon: '🔭', name: 'Revolutionary',     era: 'renaissance' },
  { id: 'b4', icon: '⚙️', name: 'Classical',         era: 'classical' },
  { id: 'b5', icon: '🔋', name: 'Electrified',        era: 'electromagnetic' },
  { id: 'b6', icon: '☢️', name: 'Modern Mind',        era: 'modern' },
  { id: 'b7', icon: '🌌', name: 'Quantum',            era: 'quantum' },
  { id: 'b8', icon: '🚀', name: 'Contemporary',       era: 'contemporary' },
  { id: 'b9', icon: '🏆', name: 'Completionist',      era: 'all' }
];

const TODAY_EVENTS = [
  { title: 'Einstein publishes Special Relativity',       year: '1905', episodeId: 'e019', scientist: 'Albert Einstein' },
  { title: "Newton's Principia Mathematica published",    year: '1687', episodeId: 'e014', scientist: 'Isaac Newton' },
  { title: 'Faraday demonstrates electromagnetic induction', year: '1831', episodeId: 'e015', scientist: 'Michael Faraday' },
  { title: 'LIGO detects gravitational waves',            year: '2015', episodeId: 'e030', scientist: 'LIGO Collaboration' },
  { title: "Kepler publishes Astronomia Nova",            year: '1609', episodeId: 'e007', scientist: 'Johannes Kepler' },
  { title: 'Planck presents quantum hypothesis',          year: '1900', episodeId: 'e024', scientist: 'Max Planck' },
  { title: 'Eddington confirms General Relativity',       year: '1919', episodeId: 'e023', scientist: 'Arthur Eddington' }
];

const LEADERBOARD_DATA = [
  { rank: 1, name: 'Priya S. 🇮🇳',  episodes: 142, initials: 'PS' },
  { rank: 2, name: 'Marco R. 🇮🇹',  episodes: 138, initials: 'MR' },
  { rank: 3, name: 'Yuki T. 🇯🇵',   episodes: 131, initials: 'YT' },
  { rank: 4, name: 'Amelia C. 🇬🇧', episodes: 127, initials: 'AC' },
  { rank: 5, name: 'Felix B. 🇩🇪',  episodes: 119, initials: 'FB' }
];