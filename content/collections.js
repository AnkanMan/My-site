/* Edit this file to add your own artwork, poetry, and selected public projects.
   No installation or API key is required. See README.md for examples.
   Only include work and details you intend to make public. */
window.SITE_COLLECTIONS = {
  paintings: [
    // { title: 'Title', year: '2026', medium: 'Watercolour on paper',
    //   image: 'assets/art/my-painting.jpg', alt: 'A description of the painting',
    //   description: 'A short note about this piece.' }
  ],
  poems: [
    // { title: 'Title', year: '2026', language: 'English',
    //   lines: ['First line', 'Second line', '', 'A new stanza'] }
  ],
  projects: [
    {
      title: 'Physics I can see', category: 'codes', kind: 'Simulation notebooks',
      description: 'Particle dynamics, collective motion, and stochastic models, with Python notebooks and interactive browser players.',
      note: 'The experiments behind this website.',
      source: 'https://github.com/AnkanMan/Physics-I-can-see',
      demo: 'physics.html', demoLabel: 'Try the experiments',
      tags: ['Python', 'JavaScript', 'Physics']
    },
    {
      title: 'Tic-tac-toe', category: 'apps', kind: 'Game project',
      description: 'A game of crosses and circles — and the project described in my repository as my first.',
      note: 'A small beginning, kept here as part of the journey.',
      source: 'https://github.com/AnkanMan/TIC-TAC-TOE',
      tags: ['Game', 'First project']
    },
    {
      title: 'Basic salary prediction', category: 'ai-ml', kind: 'Machine learning experiment',
      description: 'A simple linear-regression model using experience, CGPA, and interview score as inputs.',
      note: 'An early learning project. The repository contains the original implementation.',
      source: 'https://github.com/AnkanMan/Basic-Salary-Prediction',
      tags: ['Linear regression', 'Machine learning']
    }
  ]
};
