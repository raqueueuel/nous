import { LibraryBook } from '../types/nous';

export const LIBRARY_BOOKS_PART_1: LibraryBook[] = [
  // 1. Western Philosophy (7)
  {
    id: 'plato-republic',
    title: 'The Republic',
    author: 'Plato',
    publicationDate: 'c. 375 BCE',
    category: 'Western Philosophy',
    synopsis:
      'Socratic dialogues examining justice, the ordering of the soul and the city, the theory of Forms, and the Allegory of the Cave.',
    historicalContext:
      'Composed in classical Athens after the Peloponnesian War and Socrates’ execution, establishing foundational questions of political ethics and metaphysics.',
    themes: ['Justice', 'Theory of Forms', 'Philosopher-king', 'Epistemic ascent'],
    suggestedStart: 'Book VII (The Allegory of the Cave)',
    whyReadToday:
      'Challenges passive acceptance of shadow-opinions and asks what constitutes an ordered, examined life.',
    spineTone: 'forest',
  },
  {
    id: 'aristotle-nicomachean-ethics',
    title: 'Nicomachean Ethics',
    author: 'Aristotle',
    publicationDate: 'c. 340 BCE',
    category: 'Western Philosophy',
    synopsis:
      'A systematic inquiry into eudaimonia (human flourishing), moral virtue as the mean between extremes, friendship, and practical wisdom.',
    historicalContext:
      'Compiled from Aristotle’s lecture notes at the Lyceum in Athens, shaping classical, Islamic, and medieval ethical thought.',
    themes: ['Eudaimonia', 'Phronesis', 'Habitual virtue', 'Friendship'],
    suggestedStart: 'Book I: The Human Good',
    whyReadToday:
      'Grounds ethics in daily habits and practical judgment rather than abstract moralizing.',
    spineTone: 'brown',
  },
  {
    id: 'spinoza-ethics',
    title: 'Ethics',
    author: 'Baruch Spinoza',
    publicationDate: '1677',
    category: 'Western Philosophy',
    synopsis:
      'Written in geometric order with definitions and axioms, arguing that God and Nature are one substance and that freedom arises from understanding necessity.',
    historicalContext:
      'Published posthumously in Amsterdam after Spinoza’s excommunication, marking a watershed of radical Enlightenment rationalism.',
    themes: ['Deus sive Natura', 'Conatus', 'Intellectual love of God', 'Freedom from passive affects'],
    suggestedStart: 'Part I: Of God (or Part V: Of Human Freedom)',
    whyReadToday:
      'Offers rare clarity on transforming reactive emotions through lucid understanding.',
    spineTone: 'burgundy',
  },
  {
    id: 'kant-critique-pure-reason',
    title: 'Critique of Pure Reason',
    author: 'Immanuel Kant',
    publicationDate: '1781',
    category: 'Western Philosophy',
    synopsis:
      'An investigation into the scope and limits of human cognition, distinguishing phenomena from noumena and grounding synthetic a priori knowledge.',
    historicalContext:
      'Written in Königsberg after Hume’s skepticism awakened Kant from his "dogmatic slumber," inaugurating German Idealism.',
    themes: ['Transcendental idealism', 'Limits of metaphysics', 'Space and time', 'Autonomy of reason'],
    suggestedStart: 'Preface to the Second Edition (1787)',
    whyReadToday:
      'Cultivates disciplined humility about what reason can prove and what belongs to moral faith.',
    spineTone: 'sage',
  },
  {
    id: 'hegel-phenomenology-spirit',
    title: 'The Phenomenology of Spirit',
    author: 'Georg Wilhelm Friedrich Hegel',
    publicationDate: '1807',
    category: 'Western Philosophy',
    synopsis:
      'Traces the dialectical journey of consciousness from sense-certainty through self-consciousness and struggle to absolute knowing.',
    historicalContext:
      'Completed in Jena as Napoleon’s forces entered the city, transforming modern philosophy of history and subjectivity.',
    themes: ['Dialectics', 'Lordship and bondage', 'Historical consciousness', 'Mutual recognition'],
    suggestedStart: 'Section B.IV.A: Lordship and Bondage',
    whyReadToday:
      'Illuminates how identity develops through conflict, labor, and recognition by another consciousness.',
    spineTone: 'brown',
  },
  {
    id: 'montaigne-essays',
    title: 'The Complete Essays',
    author: 'Michel de Montaigne',
    publicationDate: '1580',
    category: 'Western Philosophy',
    synopsis:
      'Intimate, skeptical, and endlessly humane meditations on mortality, friendship, habit, solitude, and the elusive nature of the self.',
    historicalContext:
      'Written in his tower library during the French Wars of Religion, inventing the modern personal essay.',
    themes: ['Que sais-je?', 'Self-observation', 'Humility', 'Art of dying'],
    suggestedStart: 'Book I, Essay 20: That to Philosophize is to Learn to Die',
    whyReadToday:
      'Models honest, non-dogmatic self-inquiry amidst political polarization and uncertainty.',
    spineTone: 'ochre',
  },
  {
    id: 'schopenhauer-world-will-representation',
    title: 'The World as Will and Representation',
    author: 'Arthur Schopenhauer',
    publicationDate: '1818',
    category: 'Western Philosophy',
    synopsis:
      'Presents reality both as perceptual representation and as blind striving Will, proposing aesthetic contemplation and compassion as release from suffering.',
    historicalContext:
      'Written in Dresden with early dialogue between Kantian philosophy and Upanishadic/Buddhist thought.',
    themes: ['Will and representation', 'Aesthetic contemplation', 'Compassion', 'Suffering and desire'],
    suggestedStart: 'Book III: The Platonic Idea — The Object of Art',
    whyReadToday:
      'Explains why restless appetite rarely satisfies and how art offers temporary contemplative stillness.',
    spineTone: 'burgundy',
  },

  // 2. Stoicism (7)
  {
    id: 'marcus-aurelius-meditations',
    title: 'Meditations',
    author: 'Marcus Aurelius',
    publicationDate: 'c. 170–180 CE',
    category: 'Stoicism',
    synopsis:
      'Private spiritual exercises of a Roman Emperor reminding himself of mortality, civic duty, logos, and equanimity amidst imperial turmoil.',
    historicalContext:
      'Written in Koine Greek during military campaigns on the Danubian frontier, never originally intended for publication.',
    themes: ['Inner citadel', 'Amor fati', 'Transience', 'Duty to the cosmopolis'],
    suggestedStart: 'Book II',
    whyReadToday:
      'An unmatched daily anchor for composure when external circumstances feel turbulent.',
    spineTone: 'forest',
  },
  {
    id: 'epictetus-enchiridion',
    title: 'Enchiridion (The Manual)',
    author: 'Epictetus',
    publicationDate: 'c. 125 CE',
    category: 'Stoicism',
    synopsis:
      'A concise handbook compiled by Arrian distilling Epictetus’ distinction between what lies within our moral choice and what lies outside our control.',
    historicalContext:
      'Born enslaved in Hierapolis, Epictetus taught in Nicopolis after emancipation, influencing emperors and medieval monks alike.',
    themes: ['Dichotomy of control', 'Prohairesis', 'Freedom of mind', 'Practical discipline'],
    suggestedStart: 'Section 1',
    whyReadToday:
      'Strips anxiety down to a single clean question: what here belongs to my own choice?',
    spineTone: 'brown',
  },
  {
    id: 'seneca-letters-from-a-stoic',
    title: 'Letters from a Stoic (Epistulae Morales)',
    author: 'Seneca',
    publicationDate: 'c. 65 CE',
    category: 'Stoicism',
    synopsis:
      'One hundred twenty-four intimate letters to Lucilius reflecting on the shortness of time, friendship, grief, solitude, and inner wealth.',
    historicalContext:
      'Written during Seneca’s retirement from Nero’s court shortly before his forced death.',
    themes: ['Use of time', 'Premeditation of adversity', 'Friendship', 'Moral progress'],
    suggestedStart: 'Letter I: On Saving Time',
    whyReadToday:
      'Combines literary warmth with piercing urgency about how we spend our finite hours.',
    spineTone: 'burgundy',
  },
  {
    id: 'seneca-shortness-of-life',
    title: 'On the Shortness of Life',
    author: 'Seneca',
    publicationDate: 'c. 49 CE',
    category: 'Stoicism',
    synopsis:
      'Argues that life is ample if lived deliberately rather than squandered on status, busyness, and endless postponement.',
    historicalContext:
      'Addressed to Paulinus in Rome during a period of intense political intrigue.',
    themes: ['Presence', 'Leisure of mind', 'Vanity of busyness', 'Mortality'],
    suggestedStart: 'Chapter I',
    whyReadToday:
      'A direct antidote to modern distraction and the illusion that real living begins later.',
    spineTone: 'ochre',
  },
  {
    id: 'musonius-rufus-lectures',
    title: 'Lectures and Sayings',
    author: 'Gaius Musonius Rufus',
    publicationDate: '1st Century CE',
    category: 'Stoicism',
    synopsis:
      'Discourses by the teacher of Epictetus advocating equal philosophical education for women, simple living, and lived ethics over rhetoric.',
    historicalContext:
      'Preserved in Greek fragments by Lucius and Stobaeus from Musonius’ Roman teachings.',
    themes: ['Lived philosophy', 'Equality of reason', 'Simplicity', 'Endurance'],
    suggestedStart: 'Lecture III: That Women Too Should Study Philosophy',
    whyReadToday:
      'Insists that philosophy is measured by daily conduct rather than clever syllogisms.',
    spineTone: 'sage',
  },
  {
    id: 'cicero-on-duties',
    title: 'On Duties (De Officiis)',
    author: 'Marcus Tullius Cicero',
    publicationDate: '44 BCE',
    category: 'Stoicism',
    synopsis:
      'A letter to Cicero’s son adapting Middle Stoic ethics to civic responsibility, weighing the honorable against the seemingly expedient.',
    historicalContext:
      'Written in the turbulent months after Caesar’s assassination as the Roman Republic collapsed.',
    themes: ['Civic virtue', 'Honor vs. expediency', 'Justice', 'Decorum'],
    suggestedStart: 'Book I: The Honorable',
    whyReadToday:
      'Clarifies why public trust erodes whenever short-term advantage overrides integrity.',
    spineTone: 'brown',
  },
  {
    id: 'boethius-consolation-philosophy',
    title: 'The Consolation of Philosophy',
    author: 'Boethius',
    publicationDate: 'c. 524 CE',
    category: 'Stoicism',
    synopsis:
      'Composed while awaiting execution, staging a dialogue with Lady Philosophy on the wheel of Fortune, providence, and the highest good.',
    historicalContext:
      'Written in prison at Pavia under King Theodoric, uniting Stoic endurance with Neoplatonic vision.',
    themes: ['Wheel of Fortune', 'Inner freedom', 'Providence and time', 'Consolation'],
    suggestedStart: 'Book I, Prose 1–4',
    whyReadToday:
      'Demonstrates how philosophical training sustains dignity even when everything external is stripped away.',
    spineTone: 'forest',
  },

  // 3. Existentialism (7)
  {
    id: 'kierkegaard-fear-and-trembling',
    title: 'Fear and Trembling',
    author: 'Søren Kierkegaard',
    publicationDate: '1843',
    category: 'Existentialism',
    synopsis:
      'Under the pseudonym Johannes de silentio, probes Abraham’s trial, the knight of faith, and the tension between universal ethics and singular commitment.',
    historicalContext:
      'Published in Copenhagen during Kierkegaard’s intense creative response to Hegelian rationalism and broken engagement.',
    themes: ['Leap of faith', 'Knight of infinite resignation', 'Inwardness', 'Paradox'],
    suggestedStart: 'Preliminary Expectoration',
    whyReadToday:
      'Confronts the weight of personal conviction where collective rules offer no easy shelter.',
    spineTone: 'burgundy',
  },
  {
    id: 'kierkegaard-sickness-unto-death',
    title: 'The Sickness Unto Death',
    author: 'Søren Kierkegaard',
    publicationDate: '1849',
    category: 'Existentialism',
    synopsis:
      'A psychological anatomy of despair—not merely sadness, but the self’s evasion or defiance of becoming itself.',
    historicalContext:
      'Attributed to Anti-Climacus, bridging existential psychology and Christian existentialism.',
    themes: ['Despair and selfhood', 'Finite and infinite', 'Authentic becoming', 'Freedom'],
    suggestedStart: 'Part One, Section A: Despair Is the Sickness unto Death',
    whyReadToday:
      'Uncovers how quiet forms of distraction and conformity mask existential avoidance.',
    spineTone: 'brown',
  },
  {
    id: 'nietzsche-thus-spoke-zarathustra',
    title: 'Thus Spoke Zarathustra',
    author: 'Friedrich Nietzsche',
    publicationDate: '1883–1885',
    category: 'Existentialism',
    synopsis:
      'A poetic philosophical epic announcing the death of inherited absolutes, eternal recurrence, and the creation of life-affirming values.',
    historicalContext:
      'Conceived during solitary Alpine walks in Sils Maria, marking Nietzsche’s prophetic turn.',
    themes: ['Eternal recurrence', 'Self-overcoming', 'Amor fati', 'Value creation'],
    suggestedStart: 'Zarathustra’s Prologue',
    whyReadToday:
      'Challenges passive nihilism with the demanding question: would you affirm this life eternally?',
    spineTone: 'ochre',
  },
  {
    id: 'nietzsche-gay-science',
    title: 'The Gay Science',
    author: 'Friedrich Nietzsche',
    publicationDate: '1882',
    category: 'Existentialism',
    synopsis:
      'Luminous aphorisms celebrating intellectual courage, artistic style in character, and joyful affirmation amidst uncertainty.',
    historicalContext:
      'Composed between Turin, Genoa, and the Alps as Nietzsche recovered from severe illness.',
    themes: ['Amor fati', 'Artistic self-fashioning', 'Joyful wisdom', 'Free spirit'],
    suggestedStart: 'Book Four: Sanctus Januarius',
    whyReadToday:
      'Shows that clear-eyed skepticism need not end in gloom, but can awaken fierce gratitude for existence.',
    spineTone: 'forest',
  },
  {
    id: 'camus-myth-of-sisyphus',
    title: 'The Myth of Sisyphus',
    author: 'Albert Camus',
    publicationDate: '1942',
    category: 'Existentialism',
    synopsis:
      'Examines the confrontation between human longing for meaning and the silence of the universe, proposing lucid revolt without false consolations.',
    historicalContext:
      'Published in occupied France as the philosophical companion to The Stranger.',
    themes: ['The absurd', 'Lucid revolt', 'Freedom in the present', 'Dignity'],
    suggestedStart: 'An Absurd Reasoning: Absurdity and Suicide',
    whyReadToday:
      'Teaches how to stay alert, compassionate, and creative without demanding cosmic guarantees.',
    spineTone: 'sage',
  },
  {
    id: 'beauvoir-ethics-of-ambiguity',
    title: 'The Ethics of Ambiguity',
    author: 'Simone de Beauvoir',
    publicationDate: '1947',
    category: 'Existentialism',
    synopsis:
      'Constructs an existential ethics grounded in our ambiguous condition—both conscious freedom and situated bodily mortality—linking personal freedom to others’ liberation.',
    historicalContext:
      'Written in postwar Paris as a rigorous ethical response to critics of existentialism.',
    themes: ['Ambiguity', 'Situated freedom', 'Mutual liberation', 'Responsibility'],
    suggestedStart: 'Part I: Ambiguity and Freedom',
    whyReadToday:
      'Demonstrates why individual freedom becomes hollow unless joined to ethical solidarity.',
    spineTone: 'burgundy',
  },
  {
    id: 'sartre-being-and-nothingness',
    title: 'Being and Nothingness',
    author: 'Jean-Paul Sartre',
    publicationDate: '1943',
    category: 'Existentialism',
    synopsis:
      'A phenomenological ontology analyzing consciousness, bad faith, the gaze of the Other, and radical freedom of choice.',
    historicalContext:
      'Drafted during World War II and published in Paris, defining mid-century European philosophy.',
    themes: ['Bad faith', 'Existence precedes essence', 'The Look', 'Responsibility'],
    suggestedStart: 'Part One, Chapter 2: Bad Faith',
    whyReadToday:
      'Exposes the subtle excuses we invent to pretend we have no choice.',
    spineTone: 'brown',
  },

  // 4. Eastern Philosophy (7)
  {
    id: 'lao-tzu-tao-te-ching',
    title: 'Tao Te Ching',
    author: 'Lao Tzu',
    publicationDate: 'c. 4th–6th Century BCE',
    category: 'Eastern Philosophy',
    synopsis:
      'Eighty-one terse poetic chapters on the ineffable Tao, effortless action (wu wei), humility, water-like yielding, and natural harmony.',
    historicalContext:
      'Foundational classic of philosophical Taoism transmitted in early Chinese bamboo manuscripts.',
    themes: ['Wu wei', 'Emptiness and utility', 'Natural simplicity', 'Balance of opposites'],
    suggestedStart: 'Chapter 1',
    whyReadToday:
      'Reveals how forcing outcomes often blocks the quiet efficacy already available.',
    spineTone: 'forest',
  },
  {
    id: 'zhuangzi-inner-chapters',
    title: 'Zhuangzi (The Inner Chapters)',
    author: 'Zhuangzi',
    publicationDate: 'c. 3rd Century BCE',
    category: 'Eastern Philosophy',
    synopsis:
      'Witty parables—including the Butterfly Dream and Cook Ding’s knife—dissolving rigid perspectives into playful alignment with change.',
    historicalContext:
      'Composed during the Warring States period, elevating poetic paradox and perspectivism in Chinese thought.',
    themes: ['Perspectivism', 'Spontaneity', 'Transformation of things', 'Skilled mastery'],
    suggestedStart: 'Chapter 2: Discussion on Making All Things Equal',
    whyReadToday:
      'Loosens solemn ego-fixations through humor, imagination, and mastery of craft.',
    spineTone: 'sage',
  },
  {
    id: 'bhagavad-gita',
    title: 'Bhagavad Gita',
    author: 'Vyasa (Tradition)',
    publicationDate: 'c. 2nd Century BCE – 2nd Century CE',
    category: 'Eastern Philosophy',
    synopsis:
      'A philosophical dialogue on the battlefield of Kurukshetra uniting action (karma), devotion (bhakti), and discriminative knowledge (jnana).',
    historicalContext:
      'Embedded within the Mahabharata, serving as a central text of Vedantic synthesis.',
    themes: ['Detached action', 'Dharma', 'Equanimity', 'Self-knowledge'],
    suggestedStart: 'Chapter 2: Sankhya Yoga',
    whyReadToday:
      'Teaches how to act wholeheartedly without becoming enslaved to anxious outcomes.',
    spineTone: 'ochre',
  },
  {
    id: 'dhammapada',
    title: 'The Dhammapada',
    author: 'Early Buddhist Tradition',
    publicationDate: 'c. 3rd Century BCE',
    category: 'Eastern Philosophy',
    synopsis:
      'Four hundred twenty-three verses attributed to the Buddha on mind-training, vigilance, non-hatred, and inner liberation.',
    historicalContext:
      'Part of the Pali Canon’s Khuddaka Nikaya, cherished across monastic and lay traditions.',
    themes: ['Mindfulness', 'Non-enmity', 'Vigilance', 'Impermanence'],
    suggestedStart: 'Chapter 1: The Twin Verses (Yamaka Vagga)',
    whyReadToday:
      'Reminds us in razor-sharp epigrams that mental habits quietly shape our entire world.',
    spineTone: 'brown',
  },
  {
    id: 'shantideva-bodhisattvacaryavatara',
    title: 'A Guide to the Bodhisattva Way of Life',
    author: 'Shantideva',
    publicationDate: 'c. 8th Century CE',
    category: 'Eastern Philosophy',
    synopsis:
      'A lyrical Mahayana treatise on cultivating bodhicitta, patience amidst provocation, meditative stability, and emptiness.',
    historicalContext:
      'Composed by the scholar-monk Shantideva at Nalanda Monastery in India.',
    themes: ['Compassion', 'Patience', 'Mind-guarding', 'Emptiness'],
    suggestedStart: 'Chapter 6: Patience',
    whyReadToday:
      'Offers remarkably practical psychology for disarming anger before it takes root.',
    spineTone: 'burgundy',
  },
  {
    id: 'nagarjuna-mulamadhyamakakarika',
    title: 'Fundamental Wisdom of the Middle Way',
    author: 'Nagarjuna',
    publicationDate: 'c. 2nd Century CE',
    category: 'Eastern Philosophy',
    synopsis:
      'Rigorous philosophical verses demonstrating dependent origination (pratītyasamutpāda) and emptiness of fixed inherent essence.',
    historicalContext:
      'Cornerstone of Madhyamaka philosophy in classical India and later Tibetan dialectics.',
    themes: ['Emptiness (Sunyata)', 'Dependent origination', 'Two truths', 'Deconstruction of dogma'],
    suggestedStart: 'Chapter 1: Examination of Conditions',
    whyReadToday:
      'Dismantles rigid essentialism while preserving practical ethics and compassionate engagement.',
    spineTone: 'sage',
  },
  {
    id: 'dogen-shobogenzo',
    title: 'Shobogenzo (Treasury of the True Dharma Eye)',
    author: 'Eihei Dogen',
    publicationDate: '1231–1253',
    category: 'Eastern Philosophy',
    synopsis:
      'Profound Zen essays exploring Being-Time (Uji), non-duality of practice and realization, and attentive presence in everyday tasks.',
    historicalContext:
      'Written in Kamakura-period Japan by the founder of Soto Zen.',
    themes: ['Being-Time', 'Genjokoan', 'Practice-realization', 'Present moment'],
    suggestedStart: 'Fascicle 1: Genjokoan (Actualizing the Fundamental Point)',
    whyReadToday:
      'Transforms ordinary daily actions into arenas of awakened attention.',
    spineTone: 'forest',
  },

  // 5. Hermeticism (7)
  {
    id: 'corpus-hermeticum',
    title: 'Corpus Hermeticum',
    author: 'Hermes Trismegistus (Attributed)',
    publicationDate: 'c. 1st–3rd Century CE',
    category: 'Hermeticism',
    synopsis:
      'Greco-Egyptian dialogues—beginning with Poimandres—on cosmic Nous, the descent and ascent of the soul, and divine contemplation of nature.',
    historicalContext:
      'Compiled in Roman Egypt and translated into Latin by Marsilio Ficino in 1463, igniting Renaissance Hermeticism.',
    themes: ['Nous (Divine Mind)', 'Microcosm and macrocosm', 'Regeneration', 'Cosmos as living temple'],
    suggestedStart: 'Book I: Poimandres',
    whyReadToday:
      'Restores reverence for intelligence as both contemplative wonder and harmony with nature.',
    spineTone: 'forest',
  },
  {
    id: 'emerald-tablet',
    title: 'The Emerald Tablet (Tabula Smaragdina)',
    author: 'Hermetic Tradition',
    publicationDate: 'c. 6th–9th Century CE (Arabic recensions)',
    category: 'Hermeticism',
    synopsis:
      'Twelve terse aphorisms encoding the principle of correspondence ("That which is below is like that which is above") and the unity of the One Thing.',
    historicalContext:
      'First attested in Arabic works like the Kitab Sirr al-Khaliqa before becoming the creed of European alchemy.',
    themes: ['Principle of correspondence', 'Unity of the cosmos', 'Ascent and descent', 'Solar-lunar union'],
    suggestedStart: 'Complete Tablet Text & Commentaries',
    whyReadToday:
      'Condenses centuries of contemplative cosmology into a single poetic meditation on interconnectedness.',
    spineTone: 'ochre',
  },
  {
    id: 'giordano-bruno-heroic-frenzies',
    title: 'The Heroic Frenzies (De gli eroici furori)',
    author: 'Giordano Bruno',
    publicationDate: '1585',
    category: 'Hermeticism',
    synopsis:
      'Poetic dialogues using emblems and sonnets to depict the intellect’s passionate pursuit of infinite cosmic beauty and truth.',
    historicalContext:
      'Published in London while Bruno lectured in England, fifteen years before his execution in Rome.',
    themes: ['Infinite cosmos', 'Intellectual eros', 'Actaeon myth', 'Heroic inquiry'],
    suggestedStart: 'First Dialogue, Part One',
    whyReadToday:
      'Celebrates fearless curiosity that refuses small boundaries in the pursuit of knowledge.',
    spineTone: 'burgundy',
  },
  {
    id: 'ficino-three-books-on-life',
    title: 'Three Books on Life (De Vita)',
    author: 'Marsilio Ficino',
    publicationDate: '1489',
    category: 'Hermeticism',
    synopsis:
      'A Renaissance treatise on caring for the scholar’s temperament, melancholy, music, planetary resonance, and harmony of soul and body.',
    historicalContext:
      'Composed by the Florentine Platonist translator of Plato and the Corpus Hermeticum.',
    themes: ['Scholarly melancholy', 'Spiritus mundi', 'Aesthetic therapy', 'Contemplative hygiene'],
    suggestedStart: 'Book I: On Caring for the Health of Men of Letters',
    whyReadToday:
      'Speaks warmly to modern thinkers prone to burnout, pairing intellectual life with sensory balance.',
    spineTone: 'brown',
  },
  {
    id: 'pico-oration-dignity-of-man',
    title: 'Oration on the Dignity of Man',
    author: 'Giovanni Pico della Mirandola',
    publicationDate: '1486',
    category: 'Hermeticism',
    synopsis:
      'A celebrated Renaissance manifesto arguing that human beings possess no fixed essence, but can ascend toward wisdom through free cultivation.',
    historicalContext:
      'Prepared as the opening address for Pico’s 900 theses synthesizing Hermetic, Kabbalistic, and Platonic wisdom.',
    themes: ['Human plasticity', 'Syncretic wisdom', 'Freedom of ascent', 'Philosophy as purification'],
    suggestedStart: 'Opening Invocation on Man as Chameleon',
    whyReadToday:
      'Champions intellectual curiosity across traditions while affirming moral self-determination.',
    spineTone: 'sage',
  },
  {
    id: 'robert-fludd-utriusque-cosmi',
    title: 'Utriusque Cosmi Historia (Macrocosm and Microcosm)',
    author: 'Robert Fludd',
    publicationDate: '1617–1621',
    category: 'Hermeticism',
    synopsis:
      'An encyclopedic Hermetic cosmology illustrated with intricate engravings of the Cosmic Monochord, music of the spheres, and human proportion.',
    historicalContext:
      'Published in Oppenheim by the English physician and Rosicrucian apologist.',
    themes: ['Cosmic monochord', 'Harmonic proportion', 'Sympathy of worlds', 'Sacred geometry'],
    suggestedStart: 'Tractatus I: De Macrocosmi Structura',
    whyReadToday:
      'Reveals the poetic imagination behind early modern natural philosophy and symbolic diagrams.',
    spineTone: 'forest',
  },
  {
    id: 'frances-yates-giordano-bruno',
    title: 'Giordano Bruno and the Hermetic Tradition',
    author: 'Frances A. Yates',
    publicationDate: '1964',
    category: 'Hermeticism',
    synopsis:
      'Landmark historical scholarship tracing how Renaissance Hermetic texts reshaped philosophy, memory arts, and the emergence of modern science.',
    historicalContext:
      'Written at the Warburg Institute in London, transforming modern historiography of Western esotericism.',
    themes: ['Renaissance Hermeticism', 'Historiography', 'Ficino to Bruno', 'Art of memory'],
    suggestedStart: 'Chapter 1: Hermes Trismegistus',
    whyReadToday:
      'Separates rigorous historical scholarship from myth while illuminating forgotten roots of modern thought.',
    spineTone: 'brown',
  },

  // 6. Thelema (7)
  {
    id: 'crowley-book-of-thoth',
    title: 'The Book of Thoth',
    author: 'Aleister Crowley',
    publicationDate: '1944',
    category: 'Thelema',
    synopsis:
      'Crowley’s comprehensive treatise on the 78-card Thoth Tarot designed with Lady Frieda Harris, unifying Qabalah, astrology, and alchemical symbolism.',
    historicalContext:
      'Completed in wartime England in collaboration with painter Frieda Harris across five years of correspondence.',
    themes: ['Atu symbolism', 'Qabalistic attributions', 'Decan astrology', 'Initiatory psychology'],
    suggestedStart: 'Part One: The Theory of the Tarot',
    whyReadToday:
      'The primary source for understanding why the Thoth deck diverges systematically from earlier decks.',
    spineTone: 'burgundy',
  },
  {
    id: 'crowley-book-of-the-law',
    title: 'Liber AL vel Legis (The Book of the Law)',
    author: 'Aleister Crowley',
    publicationDate: '1904 (Published 1909)',
    category: 'Thelema',
    synopsis:
      'The foundational prose-poem of Thelema articulating the principles of True Will, individual uniqueness ("Every man and every woman is a star"), and Nuit/Hadit.',
    historicalContext:
      'Recorded in Cairo in April 1904, later annotated extensively in Crowley’s commentaries.',
    themes: ['True Will', 'Love under will', 'Sovereignty of the individual', 'Aeon of Horus'],
    suggestedStart: 'Chapter I (with historical introduction)',
    whyReadToday:
      'Essential historical document for decoding the cosmological symbolism woven throughout the Thoth Tarot.',
    spineTone: 'forest',
  },
  {
    id: 'crowley-magick-book-four',
    title: 'Magick (Liber ABA, Book Four)',
    author: 'Aleister Crowley',
    publicationDate: '1911–1929',
    category: 'Thelema',
    synopsis:
      'A four-part manual progressing from yogic concentration and meditation to ceremonial symbolism, ethics of will, and philosophical critique.',
    historicalContext:
      'Written over two decades, blending Eastern raja yoga discipline with Western ceremonial methods.',
    themes: ['Discipline of attention', 'Dharana and pranayama', 'Ritual symbolism', 'Scientific illuminism'],
    suggestedStart: 'Part I: Mysticism (Meditation)',
    whyReadToday:
      'Surprises readers with its emphasis on sober concentration, journaling, and skeptical self-testing.',
    spineTone: 'brown',
  },
  {
    id: 'crowley-777',
    title: '777 and Other Qabalistic Writings',
    author: 'Aleister Crowley',
    publicationDate: '1909',
    category: 'Thelema',
    synopsis:
      'Comparative tables correlating the 32 Paths of the Tree of Life with tarot cards, deities, plants, scents, and classical philosophies.',
    historicalContext:
      'Expanded from Golden Dawn correspondence tables to build a unified symbolic vocabulary.',
    themes: ['Symbolic taxonomy', 'Tree of Life', 'Comparative symbolism', 'Memory palace'],
    suggestedStart: 'Author’s Preface & Prolegomena',
    whyReadToday:
      'Functions as an architectural index for comparative mythology and esoteric iconography.',
    spineTone: 'ochre',
  },
  {
    id: 'crowley-little-essays-toward-truth',
    title: 'Little Essays Toward Truth',
    author: 'Aleister Crowley',
    publicationDate: '1938',
    category: 'Thelema',
    synopsis:
      'Sixteen concise philosophical essays on Man, Memory, Sorrow, Wonder, Beatitude, and Truth—written in Crowley’s late, lucid prose.',
    historicalContext:
      'Published privately in England during Crowley’s later years, distilling his philosophical reflections.',
    themes: ['Epistemology of wonder', 'Memory', 'Silence', 'Truth'],
    suggestedStart: 'Essay I: Man',
    whyReadToday:
      'Offers accessible, philosophically nuanced prose stripped of heavy ritual jargon.',
    spineTone: 'sage',
  },
  {
    id: 'duquette-understanding-thoth-tarot',
    title: 'Understanding Aleister Crowley’s Thoth Tarot',
    author: 'Lon Milo DuQuette',
    publicationDate: '2003',
    category: 'Thelema',
    synopsis:
      'A clear, historically grounded guide unpacking the Qabalistic, astrological, and painterly layers encoded in the Crowley–Harris cards.',
    historicalContext:
      'Written as an accessible commentary on The Book of Thoth and Lady Frieda Harris’s geometric paintings.',
    themes: ['Thoth iconography', 'Qabalistic decans', 'Harris–Crowley collaboration', 'Practical study'],
    suggestedStart: 'Part I: Historical and Philosophical Background',
    whyReadToday:
      'Bridges dense Hermetic terminology and clear contemporary comprehension without distortion.',
    spineTone: 'burgundy',
  },
  {
    id: 'seckler-thoth-tarot-companion',
    title: 'The Thoth Tarot, Astrology, & Other Selected Writings',
    author: 'Phyllis Seckler',
    publicationDate: '2010 (Collected Essays)',
    category: 'Thelema',
    synopsis:
      'Collected lectures and essays by one of Jane Wolfe’s close students examining tarot structure, psychology, and Thelemic pedagogy.',
    historicalContext:
      'Edited posthumously from decades of teaching in California within the Agape Lodge lineage.',
    themes: ['Psychological tarot', 'Astrological synthesis', 'Contemplative practice', 'Pedagogy'],
    suggestedStart: 'Section I: Essays on the Thoth Tarot',
    whyReadToday:
      'Brings calm, humane psychological realism to esoteric symbolism.',
    spineTone: 'forest',
  },

  // 7. Ceremonial Magic (7)
  {
    id: 'agrippa-three-books-occult-philosophy',
    title: 'Three Books of Occult Philosophy',
    author: 'Heinrich Cornelius Agrippa',
    publicationDate: '1531–1533',
    category: 'Ceremonial Magic',
    synopsis:
      'The monumental Renaissance synthesis dividing magic into Natural (elemental), Celestial (mathematical/astrological), and Ceremonial (intellectual/divine).',
    historicalContext:
      'Drafted around 1510 and published in Antwerp and Cologne, becoming the central reference for European esotericism.',
    themes: ['Natural philosophy', 'Celestial harmony', 'Sacred geometry', 'Moral purification'],
    suggestedStart: 'Book I, Chapters 1–3',
    whyReadToday:
      'Demonstrates the encyclopedic rigor and philosophical idealism of Renaissance learning.',
    spineTone: 'brown',
  },
  {
    id: 'levi-transcendental-magic',
    title: 'Transcendental Magic: Its Doctrine and Ritual',
    author: 'Éliphas Lévi',
    publicationDate: '1854–1856',
    category: 'Ceremonial Magic',
    synopsis:
      'Two-volume French work connecting the 22 Hebrew letters and Tarot Major Arcana with will, imagination, and philosophical equilibrium.',
    historicalContext:
      'Published in Paris, sparking the 19th-century occult revival and influencing Yeats, Papus, and Waite.',
    themes: ['Tarot–Kabbalah link', 'Will and imagination', 'Equilibrium of forces', 'Symbolism'],
    suggestedStart: 'Introduction to Dogma and Ritual of High Magic',
    whyReadToday:
      'Essential turning point in how modern culture came to read Tarot as a philosophical alphabet.',
    spineTone: 'burgundy',
  },
  {
    id: 'regardie-the-golden-dawn',
    title: 'The Golden Dawn',
    author: 'Israel Regardie',
    publicationDate: '1937–1940',
    category: 'Ceremonial Magic',
    synopsis:
      'Comprehensive preservation of the Hermetic Order of the Golden Dawn’s curriculum—Qabalah, tarot attributions, meditation, and ritual structure.',
    historicalContext:
      'Published in Chicago by Regardie to preserve the Order’s symbolic system before it faded into obscurity.',
    themes: ['Curriculum of symbolism', 'Tree of Life', 'Initiatory drama', 'Middle Pillar'],
    suggestedStart: 'Book One: Knowledge Lectures',
    whyReadToday:
      'Explains the exact symbolic scaffolding upon which both the Thoth and Waite–Smith decks were built.',
    spineTone: 'ochre',
  },
  {
    id: 'fortune-mystical-qabalah',
    title: 'The Mystical Qabalah',
    author: 'Dion Fortune',
    publicationDate: '1935',
    category: 'Ceremonial Magic',
    synopsis:
      'A psychological and meditative exposition of the ten Sephiroth on the Tree of Life as an architecture for conscious reflection.',
    historicalContext:
      'Written by Violet Mary Firth in London, combining Western esotericism with depth psychology.',
    themes: ['Tree of Life', 'Psychological archetypes', 'Equilibrium of pillars', 'Symbol meditation'],
    suggestedStart: 'Chapter I: The Yoga of the West',
    whyReadToday:
      'Presents the Tree of Life clearly as a contemplative map of mental balance rather than superstition.',
    spineTone: 'forest',
  },
  {
    id: 'fortune-psychic-self-defense',
    title: 'Psychic Self-Defense',
    author: 'Dion Fortune',
    publicationDate: '1930',
    category: 'Ceremonial Magic',
    synopsis:
      'Explores psychological boundaries, emotional contagion, suggestion, and grounded rational hygiene when studying intense symbolic practices.',
    historicalContext:
      'Born from Fortune’s work in psychoanalysis and esoteric societies in interwar London.',
    themes: ['Mental hygiene', 'Discernment', 'Emotional boundaries', 'Grounding'],
    suggestedStart: 'Chapter I: Signs of Psychic Attack (and Psychological Causes)',
    whyReadToday:
      'Stresses skepticism, ordinary health, and sober judgment above melodrama.',
    spineTone: 'sage',
  },
  {
    id: 'regardie-tree-of-life',
    title: 'The Tree of Life: A Study in Magic',
    author: 'Israel Regardie',
    publicationDate: '1932',
    category: 'Ceremonial Magic',
    synopsis:
      'An intellectual defense and psychological explanation of Western ceremonial symbolism as a disciplined art of concentration and self-integration.',
    historicalContext:
      'Regardie’s first major book, written after serving as secretary to Aleister Crowley.',
    themes: ['Psychological integration', 'Concentration', 'Symbolism vs. superstition', 'Will'],
    suggestedStart: 'Chapter I: The Quest',
    whyReadToday:
      'Articulates ceremonial practice in serious philosophical language accessible to skeptical readers.',
    spineTone: 'brown',
  },
  {
    id: 'iamblichus-on-the-mysteries',
    title: 'On the Mysteries (De Mysteriis)',
    author: 'Iamblichus',
    publicationDate: 'c. 300 CE',
    category: 'Ceremonial Magic',
    synopsis:
      'A philosophical defense of theurgy arguing against Porphyry that ritual symbols awaken the soul’s innate kinship with the intelligible cosmos.',
    historicalContext:
      'Written in Syria during late antiquity, laying theoretical groundwork for Renaissance ritual philosophy.',
    themes: ['Theurgy', 'Symbol and intellect', 'Humility before the transcendent', 'Cosmic sympathy'],
    suggestedStart: 'Book I: Response to Porphyry’s Questions',
    whyReadToday:
      'Clarifies the ancient distinction between coercive superstition and contemplative theurgy.',
    spineTone: 'burgundy',
  },

  // 8. Alchemy (7)
  {
    id: 'jung-psychology-and-alchemy',
    title: 'Psychology and Alchemy',
    author: 'Carl Gustav Jung',
    publicationDate: '1944',
    category: 'Alchemy',
    synopsis:
      'Demonstrates how medieval alchemical symbols of prima materia, solutio, and the philosopher’s stone mirror the psychological process of individuation.',
    historicalContext:
      'Volume 12 of Jung’s Collected Works, based on his Eranos lectures in Ascona, Switzerland.',
    themes: ['Individuation', 'Prima materia', 'Coniunctio', 'Active imagination'],
    suggestedStart: 'Part I: Introduction to the Religious and Psychological Problems of Alchemy',
    whyReadToday:
      'Unlocks centuries of cryptic alchemical emblems as a language of inner transformation.',
    spineTone: 'forest',
  },
  {
    id: 'maier-atalanta-fugiens',
    title: 'Atalanta Fugiens',
    author: 'Michael Maier',
    publicationDate: '1617',
    category: 'Alchemy',
    synopsis:
      'An extraordinary multimedia alchemical book uniting fifty copperplate emblems, Latin epigrams, philosophical discourses, and three-voice musical fugues.',
    historicalContext:
      'Published in Oppenheim with engravings by Matthäus Merian at the court of Rudolf II’s intellectual circle.',
    themes: ['Alchemical emblems', 'Music and proportion', 'Solve et coagula', 'Nature as teacher'],
    suggestedStart: 'Emblem I: The Wind Carried Him in His Belly',
    whyReadToday:
      'A masterwork showing how Renaissance thinkers fused visual art, philosophy, and music.',
    spineTone: 'ochre',
  },
  {
    id: 'valentine-twelve-keys',
    title: 'The Twelve Keys of Basil Valentine',
    author: 'Basilius Valentinus (Attributed)',
    publicationDate: '1599',
    category: 'Alchemy',
    synopsis:
      'Twelve allegorical chapters and woodcuts outlining the stages of alchemical purification, dissolution, and marriage of opposites.',
    historicalContext:
      'Published in German at the close of the sixteenth century and widely studied by Boyle and Newton.',
    themes: ['Purification', 'King and Queen', 'Patience in labor', 'Transmutation'],
    suggestedStart: 'The First Key',
    whyReadToday:
      'Teaches patience with slow, nonlinear phases of personal and creative maturation.',
    spineTone: 'brown',
  },
  {
    id: 'paracelsus-selected-writings',
    title: 'Selected Writings on Medicine and Alchemy',
    author: 'Paracelsus (Theophrastus von Hohenheim)',
    publicationDate: '1527–1541',
    category: 'Alchemy',
    synopsis:
      'Passionate tracts urging physicians to read the "Book of Nature" rather than blind scholasticism, introducing the Tria Prima (Salt, Sulfur, Mercury).',
    historicalContext:
      'Composed across Basel, Salzburg, and central Europe during the Reformation.',
    themes: ['Tria Prima', 'Direct observation', 'Microcosm', 'Healing craft'],
    suggestedStart: 'On the Physician’s Four Pillars (Paragranum)',
    whyReadToday:
      'Celebrates empirical observation joined with humility before living nature.',
    spineTone: 'sage',
  },
  {
    id: 'eliade-forge-and-crucible',
    title: 'The Forge and the Crucible',
    author: 'Mircea Eliade',
    publicationDate: '1956',
    category: 'Alchemy',
    synopsis:
      'Traces the sacred mythology of metallurgy and alchemy from ancient smiths to Chinese and European traditions as accelerated spiritual maturation.',
    historicalContext:
      'Written by Romanian historian of religions Mircea Eliade in Paris prior to his tenure at Chicago.',
    themes: ['Sacred metallurgy', 'Time and maturation', 'Mythology of matter', 'Initiation'],
    suggestedStart: 'Chapter 1: Meteorites and Metallurgy',
    whyReadToday:
      'Explains why the transformation of matter has always symbolized the maturation of character.',
    spineTone: 'burgundy',
  },
  {
    id: 'chymical-wedding-christian-rosenkreutz',
    title: 'The Chymical Wedding of Christian Rosenkreutz',
    author: 'Johann Valentin Andreae',
    publicationDate: '1616',
    category: 'Alchemy',
    synopsis:
      'A seven-day allegorical romance in which an aged pilgrim attends a royal wedding, undergoes trials of weight and humility, and witnesses renewal.',
    historicalContext:
      'Third of the founding Rosicrucian manifestos published in Strasbourg.',
    themes: ['Allegorical pilgrimage', 'Humility', 'Death and renewal', 'Seven-day cycle'],
    suggestedStart: 'The First Day',
    whyReadToday:
      'Reads like a dreamlike Renaissance novel about discernment and moral readiness.',
    spineTone: 'forest',
  },
  {
    id: 'mutus-liber',
    title: 'Mutus Liber (The Silent Book)',
    author: 'Altus (Attributed to Isaac Baulot)',
    publicationDate: '1677',
    category: 'Alchemy',
    synopsis:
      'Fifteen wordless copperplate plates depicting a man and woman gathering morning dew and tending the alchemical vessel together—ending with "Ora, Lege, Lege, Relege, Labora."',
    historicalContext:
      'Published in La Rochelle, France, famous for communicating solely through visual sequences.',
    themes: ['Contemplative silence', 'Shared work', 'Patient repetition', 'Visual meditation'],
    suggestedStart: 'Plate I & Plate XV Motto',
    whyReadToday:
      'Reminds us that wisdom is cultivated by unhurried repetition: read, re-read, and work.',
    spineTone: 'ochre',
  },
];
