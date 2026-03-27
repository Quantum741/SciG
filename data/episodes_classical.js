var EPISODES_CLASSICAL = [
  {
    id: 'e015', era: 'classical', year: '1831', ys: 1831, month: 'August 29',
    scientist: 'Michael Faraday', sciId: 's010', country: 'England', type: 'experiment',
    title: 'Electromagnetic Induction — The Discovery That Powers the World',
    tagline: 'A changing magnetic field creates electricity',
    idea: 'In 1820, Ørsted had shown that electricity creates magnetism. Faraday, a bookbinder\'s apprentice turned scientist with no formal mathematics, asked the reverse question: can magnetism create electricity? He spent 10 years trying to find out.',
    discovery: 'A changing magnetic field induces an electric current in a nearby conductor — Faraday\'s Law. This only works when the magnetic field is changing — a steady field produces nothing. This principle underlies every electric generator and transformer.',
    experiment: 'Faraday wrapped two coils of wire around an iron ring — the first transformer. He connected one coil to a battery (primary) and the other to a galvanometer (secondary). When he switched the battery on or off, the galvanometer jumped — but only at the moment of switching.',
    solved: 'Proved the deep unity between electricity and magnetism. Invented the electric generator, electric motor, and transformer in principle. Gave Maxwell the experimental foundation for his equations.',
    unsolved: [
      { q: 'How does electromagnetic induction work mathematically?', by: 'Maxwell, 1865 — four equations unifying all of electromagnetism' }
    ],
    context: 'The Industrial Revolution was transforming Britain. The first passenger railway (Liverpool to Manchester) had opened one year earlier.',
    connections: [
      { type: 'forward', label: 'Mathematized by Maxwell', year: '1865', episodeId: 'e016', text: 'Maxwell turns Faraday\'s experimental discoveries into four perfect equations' }
    ],
    everyday: 'Every power station on Earth — coal, nuclear, wind, hydro — works by spinning a coil in a magnetic field. Without this discovery, there is no electric grid, no industrial civilization.',
    rank: 5
  }
];