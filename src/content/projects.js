export const projects = [
  {
    slug: 'avero-cafe',
    title: 'Avero Café',
    type: 'Brand + web design',
    status: 'Concept',
    summary:
      'A self-initiated café identity: a B-shaped cup monogram, a five-colour system, packaging, signage and a two-screen web UI.',
    cover: '/work/avero/05-cover.jpg',
    hero: '/work/avero/08.jpg',
    coverAlt: 'Avero mobile screen with a café photograph and the line A little slower feels good, beside a laptop.',
    heroAlt: 'The Avero sign above the café entrance in warm evening light.',
    role: 'Brand, logo and web UI',
    scope: 'Concept project',
    host: 'avero.cafe',
    tools: ['Figma', 'Illustrator', 'Photoshop'],
    intro:
      'Avero started as a test: could one café idea hold together from a logo to a storefront sign and a website? The answer became a warm, slow brand built around a simple line — take your time.',
    built: [
      'A cup-and-saucer monogram that also reads as a B.',
      'A wordmark, lockup and app-icon version of the mark.',
      'A five-colour palette, typography direction and brand voice.',
      'A customer journey map and positioning line.',
      'Packaging, loyalty cards, cup sleeves, retail bags and storefront signage applications.',
      'Mobile and desktop web UI concepts.',
    ],
    worksLabel: 'What this concept explores',
    works: [
      'Logo and identity across small and large sizes.',
      'A recognisable local café voice, not a generic coffee brand.',
      'Brand application beyond a logo: print, packaging and signage.',
      'Web layout and responsive hierarchy.',
    ],
    notes: [
      'Concept project. There is no built website and no real café behind it.',
      'The photography in these boards is concept imagery, not client photography.',
      'Next step: build the site, use real photography and run an accessibility pass.',
    ],
    gallery: [
      {
        src: '/work/avero/02.jpg',
        alt: 'Avero app icon and horizontal logo lockup on a warm paper background.',
        caption: 'Icon and lockup',
      },
      {
        src: '/work/avero/03.jpg',
        alt: 'Brand story page with the line A little slower feels good, a customer journey map, and the logo on a café interior photograph.',
        caption: 'Voice and journey',
      },
      {
        src: '/work/avero/04.jpg',
        alt: 'Avero positioning line and the five-colour palette next to a lifestyle photograph.',
        caption: 'Positioning and palette',
      },
      {
        src: '/work/avero/05.jpg',
        alt: 'Mobile About screen and a laptop showing the Avero website concept.',
        caption: 'Web UI',
      },
      {
        src: '/work/avero/06.jpg',
        alt: 'A four-point-eight review card and a café photo with a table booking notification.',
        caption: 'Micro-moments',
      },
      {
        src: '/work/avero/07.jpg',
        alt: 'Loyalty cards, a coffee cup sleeve, a paper bag and a retail coffee bag.',
        caption: 'Applications',
      },
      {
        src: '/work/avero/08.jpg',
        alt: 'Avero storefront sign photographed in golden hour light.',
        caption: 'Storefront',
      },
    ],
    links: [],
    next: 'gita-gpt',
  },
  {
    slug: 'gita-gpt',
    title: 'Gita GPT',
    type: 'AI / RAG experiment',
    status: 'Prototype',
    summary:
      'A question-answering prototype over the Bhagavad Gita, built to learn retrieval-augmented generation end to end.',
    cover: null,
    coverKey: 'gita',
    role: 'Solo build',
    scope: 'Learning project',
    host: 'gita.os',
    tools: ['Python', 'LangChain', 'Qdrant', 'LLM APIs'],
    intro:
      'Gita GPT asks a simple question: can a language model answer from a specific text, with the source kept in view? The build follows the retrieval pipeline step by step rather than hiding it behind a prompt.',
    built: [
      'Loaded and processed a Bhagavad Gita PDF.',
      'Split the source text into retrievable chunks.',
      'Generated embeddings from the chunks.',
      'Stored and retrieved vectors with Qdrant.',
      'Explored a LangChain pipeline for the retrieval step.',
      'Explored LLM integration for grounded answers.',
    ],
    worksLabel: 'What I explored',
    works: [
      'Document loading and chunking.',
      'Embedding generation and semantic search.',
      'Vector storage and retrieval in Qdrant.',
      'Pipeline structure with LangChain.',
      'Prompting a model with retrieved context.',
    ],
    notes: [
      'A learning prototype, not a finished product.',
      'No public demo or repository is linked yet.',
    ],
    gallery: [],
    links: [],
    next: 'voxen',
  },
  {
    slug: 'voxen',
    title: 'Voxen',
    type: 'Voice assistant',
    status: 'In development',
    summary:
      'A privacy-conscious voice assistant and offline dictation experiment: local speech recognition first, cloud AI when a task needs it.',
    cover: null,
    coverKey: 'voxen',
    role: 'Solo build',
    scope: 'In development',
    host: 'voxen.ai',
    tools: ['Python', 'Whisper.cpp', 'Vosk', 'Ollama', 'Gemini API'],
    intro:
      'Voxen combines two earlier ideas — a voice assistant and offline dictation — into one project. The goal is a low-resource workflow where speech recognition and selected language tasks can run locally, with cloud inference only when it earns its place.',
    built: [
      'Local speech-to-text experiments with Whisper.cpp and Vosk.',
      'Python orchestration between capture, recognition and response.',
      'Offline voice typing and transcription experiments.',
      'Local language-model experiments with Ollama.',
      'A cloud option through the Gemini API for stronger reasoning tasks.',
      'A low-resource design aimed at modest personal hardware.',
    ],
    worksLabel: 'What I am building',
    works: [
      'Local-first speech recognition.',
      'Offline dictation and transcription.',
      'A choice between local and cloud inference.',
      'A setup that stays usable on ordinary hardware.',
    ],
    notes: [
      'In development. This page describes intent and exploration, not finished features.',
      'No public demo or repository is linked yet.',
    ],
    gallery: [],
    links: [],
    next: 'avero-cafe',
  },
]

export const getProject = slug => projects.find(project => project.slug === slug)

export const getNextProject = project => {
  const next = getProject(project.next)
  if (!next) {
    console.warn(`[projects] Invalid next slug "${project.next}" for project "${project.slug}". Falling back to first project.`)
    return projects[0]
  }
  return next
}
