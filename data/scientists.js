var SCIENTISTS = [
  {
    id: 's001', name: 'Thales of Miletus', initials: 'TM',
    born: '~624 BC', died: '~546 BC', country: 'Greece', era: 'ancient',
    education: 'Studied in Egypt and Babylon; learned geometry and astronomy from Egyptian priests.',
    studentLife: 'Described by contemporaries as brilliant but eccentric — once fell into a well while looking at the stars.',
    personal: 'Unmarried by choice. One of the Seven Sages of Greece.',
    discoveries: [
      '~624 BC: Predicted the solar eclipse of May 28, 585 BC',
      '~600 BC: Proposed water as the fundamental substance',
      '~580 BC: First observations of static electricity (amber attracting objects)'
    ],
    hardships: 'No written works survive — everything we know comes from later writers like Aristotle and Diogenes Laërtius.',
    death: '~546 BC, Miletus. Cause unknown. His ideas lived on in the philosophical tradition he founded.',
    legacy: 'Called "the father of science" for replacing mythology with rational inquiry. The Western scientific tradition begins with him.',
    quotes: ['The most difficult thing in life is to know yourself.'],
    rivalries: []
  },
  {
    id: 's004', name: 'Archimedes', initials: 'AR',
    born: '~287 BC', died: '212 BC', country: 'Syracuse (Sicily)', era: 'ancient',
    education: 'Studied in Alexandria, Egypt — the greatest centre of learning in the ancient world. Learned from students of Euclid.',
    studentLife: 'Exceptionally gifted — reportedly worked on mathematics continuously, forgetting to eat.',
    personal: 'Lived in Syracuse under King Hiero II. Deeply absorbed in his work — would draw geometric figures in ashes of his fire or in oil on his own skin.',
    discoveries: [
      '~250 BC: Archimedes\' Principle of buoyancy',
      '~250 BC: Law of the lever',
      '~250 BC: Calculation of π (between 223/71 and 22/7)',
      '~250 BC: Method of exhaustion (precursor to integral calculus)',
      '~215 BC: War machines for defense of Syracuse'
    ],
    hardships: 'Spent the last years of his life defending Syracuse against Roman siege. Was killed by a Roman soldier in 212 BC despite orders from General Marcellus to spare him.',
    death: '212 BC, during the Roman Siege of Syracuse. His last words: "Do not disturb my circles."',
    legacy: 'Greatest mathematician and engineer of antiquity. His method of exhaustion anticipates integral calculus by 1,800 years.',
    quotes: [
      'Give me a place to stand, and I will move the Earth.',
      'Do not disturb my circles! (last words)'
    ],
    rivalries: []
  },
  {
    id: 's009', name: 'Isaac Newton', initials: 'IN',
    born: 'January 4, 1643', died: 'March 31, 1727', country: 'England', era: 'renaissance',
    education: 'Trinity College, Cambridge (1661–1665). Left during the plague (1665–66) and invented calculus, discovered gravity, and decomposed white light — in 18 months at his mother\'s farm at Woolsthorpe.',
    studentLife: 'Introverted and solitary as a student. Built mechanical toys, made sundials, kept notebooks obsessively. Nearly failed his entrance to Cambridge initially.',
    personal: 'Never married. Had few close friendships. Suffered what appears to have been a nervous breakdown in 1693. Deeply religious — wrote more about theology than physics. Was also Master of the Royal Mint and had the counterfeiter William Chaloner executed.',
    discoveries: [
      '1665–66: Calculus (independently of Leibniz)',
      '1666: Decomposition of white light by prism',
      '1666: Inverse square law of gravity (conceived at Woolsthorpe)',
      '1687: Three Laws of Motion and Universal Gravitation (Principia)',
      '1704: Theory of light and color (Opticks)'
    ],
    hardships: 'Bitter priority dispute with Leibniz over calculus that consumed the last decades of his life. Also a bitter feud with Robert Hooke over credit for the inverse square law.',
    death: 'March 31, 1727. In his sleep, peacefully, aged 84. First scientist buried in Westminster Abbey with state honors.',
    legacy: 'Alongside Einstein, one of the two greatest physicists in history. His framework governed all of science for 200 years. Einstein kept a portrait of Newton in his study.',
    quotes: [
      'If I have seen further, it is by standing on the shoulders of giants.',
      'I can calculate the motion of heavenly bodies, but not the madness of people.'
    ],
    rivalries: [
      {
        name: 'Gottfried Wilhelm Leibniz',
        desc: 'The calculus priority dispute. Newton invented calculus in 1666 but published it only in 1693. Leibniz independently invented it in 1675 and published in 1684. Newton accused Leibniz of plagiarism — a claim now rejected by historians. The dispute poisoned British mathematics for a century.'
      },
      {
        name: 'Robert Hooke',
        desc: 'Newton and Hooke clashed repeatedly — over the theory of gravity, over optics, and over personality. After Hooke died in 1703, Newton became President of the Royal Society. Suspiciously, the only known portrait of Hooke disappeared from the Royal Society shortly after.'
      }
    ]
  },
  {
    id: 's014', name: 'Albert Einstein', initials: 'AE',
    born: 'March 14, 1879', died: 'April 18, 1955', country: 'Germany / Switzerland / USA', era: 'modern',
    education: 'Polytechnic School (ETH Zurich), graduated 1900. Failed the entrance exam on his first attempt. His physics teacher wrote that he "would never amount to anything."',
    studentLife: 'Rebellious, skipped classes he found boring, challenged teachers. Excelled in mathematics and physics. Failed to get an academic job after graduation — a professor refused to recommend him because he "never listened."',
    personal: 'Married Mileva Marić in 1903 (divorced 1919). Had an illegitimate daughter (Lieserl) before marriage — her fate is unknown. Married his cousin Elsa in 1919. His son Eduard suffered from schizophrenia and spent much of his life in an institution — a source of profound grief.',
    discoveries: [
      '1905: Photoelectric effect (Nobel Prize, 1921)',
      '1905: Special relativity',
      '1905: E = mc²',
      '1905: Brownian motion (confirmed atoms)',
      '1915: General relativity',
      '1916: Prediction of gravitational waves',
      '1917: Stimulated emission (basis of lasers)',
      '1924: Bose-Einstein statistics'
    ],
    hardships: 'Fled Nazi Germany in 1933 — had been targeted by the "Deutsche Physik" movement that called relativity "Jewish physics." His Berlin apartment was ransacked. Arrived at Princeton and never returned to Europe. His signature on the letter to Roosevelt urging atomic bomb development haunted him for the rest of his life.',
    death: 'April 18, 1955, Princeton, NJ. Aortic aneurysm. He refused surgery: "It is tasteless to prolong life artificially. I have done my share; it is time to go." His brain was removed without permission by the pathologist and kept for decades.',
    legacy: 'The most famous scientist who ever lived. Time Magazine\'s Person of the Century (20th century). His face is the global symbol of genius.',
    quotes: [
      'Imagination is more important than knowledge.',
      'God does not play dice with the universe.',
      'The most beautiful thing we can experience is the mysterious.',
      'Two things are infinite: the universe and human stupidity; and I\'m not sure about the universe.'
    ],
    rivalries: [
      {
        name: 'Niels Bohr',
        desc: 'The greatest intellectual debate in the history of physics. Einstein believed quantum mechanics was incomplete ("God does not play dice"). At the Solvay Conferences (1927, 1930), Einstein devised increasingly ingenious thought experiments to violate the uncertainty principle — Bohr refuted each one. Bell\'s theorem (1964) and experimental tests (Aspect, 1982) proved Bohr right: nature is fundamentally probabilistic.'
      },
      {
        name: 'David Hilbert',
        desc: 'In November 1915, both Einstein and mathematician David Hilbert were racing to complete the field equations of general relativity. Hilbert submitted his paper 5 days before Einstein. Whether Hilbert had access to Einstein\'s unpublished notes remains disputed, but Einstein is universally credited as the originator of the theory.'
      }
    ]
  },
  {
    id: 's011', name: 'James Clerk Maxwell', initials: 'JM',
    born: 'June 13, 1831', died: 'November 5, 1879', country: 'Scotland', era: 'electromagnetic',
    education: 'Edinburgh Academy, University of Edinburgh, Trinity College Cambridge (graduated 1854). Published his first scientific paper at age 14 (on oval curves).',
    studentLife: 'Called "Dafty" by schoolmates at Edinburgh until his brilliance became obvious. Described by classmates as odd and deeply religious.',
    personal: 'Married Katherine Mary Dewar in 1858. No children. Deeply and genuinely religious. A gentle, humble, and good-humored man.',
    discoveries: [
      '1856: Saturn\'s rings are made of small particles (Adams Prize essay)',
      '1859: Maxwell distribution of molecular speeds (kinetic theory of gases)',
      '1861: First color photograph',
      '1865: Maxwell\'s equations — electromagnetic theory of light',
      '1871: Founded the Cavendish Laboratory, Cambridge'
    ],
    hardships: 'Died at age 48 of abdominal cancer — the same cancer that killed his mother when he was 8. He never lived to see Hertz confirm his electromagnetic wave predictions.',
    death: 'November 5, 1879, Cambridge. Abdominal cancer, aged 48. He faced death with characteristic equanimity.',
    legacy: 'Einstein said Maxwell\'s was "the most profound and the most fruitful that physics has experienced since the time of Newton." Feynman predicted that "Maxwell\'s discovery of the laws of electrodynamics" would be judged the most significant event of the 19th century.',
    quotes: [
      'The special theory of relativity owes its origins to Maxwell\'s equations of the electromagnetic field. — Albert Einstein on Maxwell'
    ],
    rivalries: []
  }
];