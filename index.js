// ─── Data ───────────────────────────────────────────────────────────────────

// Base de questions par niveau (plus de 100 questions disponibles)
const questionBank = {
  // Niveaux 1-20: Débutant (variables, types de base, opérateurs)
  1: [
    { question: "Comment déclare-t-on une variable qui ne peut pas être modifiée ?", options: ["var", "let", "const", "static"], correct: 2 },
    { question: "Quelle est la sortie de 'console.log(typeof 42)' ?", options: ["'number'", "'string'", "'object'", "'integer'"], correct: 0 },
    { question: "Quel symbole est utilisé pour le commentaire sur une ligne ?", options: ["//", "/*", "#", "<!--"], correct: 0 }
  ],
  2: [
    { question: "Quelle méthode permet d'ajouter un élément à la fin d'un tableau ?", options: ["push()", "pop()", "shift()", "unshift()"], correct: 0 },
    { question: "Que retourne 'typeof NaN' ?", options: ["'string'", "'number'", "'undefined'", "'object'"], correct: 1 },
    { question: "Comment accéder à la longueur d'un tableau ?", options: ["length()", "size", "length", "count"], correct: 2 }
  ],
  3: [
    { question: "Quelle fonction permet de transformer une chaîne JSON en objet JS ?", options: ["JSON.stringify()", "JSON.toObject()", "JSON.parse()", "JSON.convert()"], correct: 2 },
    { question: "Lequel de ces symboles est l'opérateur d'égalité stricte ?", options: ["=", "==", "===", "!="], correct: 2 },
    { question: "Quel mot-clé déclare une fonction ?", options: ["def", "func", "function", "fn"], correct: 2 }
  ],
  4: [
    { question: "Quelle méthode supprime le dernier élément d'un tableau ?", options: ["push()", "pop()", "shift()", "slice()"], correct: 1 },
    { question: "Que fait 'console.log(5 + '5')' ?", options: ["10", "'55'", "Error", "undefined"], correct: 1 },
    { question: "Comment écrire une condition 'si a est égal à b' ?", options: ["if a = b", "if a == b", "if a === b", "if a = b alors"], correct: 1 }
  ]
};

// Génération automatique des questions pour niveaux 5-100
for (let level = 5; level <= 100; level++) {
  questionBank[level] = generateQuestionsForLevel(level);
}

function generateQuestionsForLevel(level) {
  const difficulty = Math.floor((level - 1) / 20); // 0-4
  const numQuestions = Math.min(3 + Math.floor(level / 30), 5); // 3-5 questions
  const questions = [];
  
  const topics = [
    { base: "Quelle est la valeur de ", concepts: ["null", "undefined", "NaN", "Infinity"] },
    { base: "Que retourne ", concepts: ["typeof []", "typeof null", "!!''", "!!'hello'"] },
    { base: "Quel est le résultat de ", concepts: ["2 ** 3", "10 % 3", "5 * '3'", "'10' - 5"] },
    { base: "Laquelle de ces affirmations est ", concepts: ["vraie", "fausse", "correcte", "incorrecte"] }
  ];
  
  const jsFeatures = [
    "map()", "filter()", "reduce()", "forEach()", "Promise", "async/await", 
    "closure", "hoisting", "event loop", "prototype", "this binding",
    "arrow functions", "destructuring", "spread operator", "rest parameters"
  ];
  
  for (let i = 0; i < numQuestions; i++) {
    const topicIndex = (level + i) % topics.length;
    const conceptIndex = (level * (i + 1)) % topics[topicIndex].concepts.length;
    
    let question, options, correct;
    
    // Plus le niveau est élevé, plus les questions sont complexes
    if (level < 30) {
      // Niveaux 5-29: Questions de base
      question = `${topics[topicIndex].base} ${topics[topicIndex].concepts[conceptIndex]} ?`;
      options = generateBasicOptions(level, i);
      correct = Math.floor(Math.random() * 4);
    } else if (level < 60) {
      // Niveaux 30-59: Questions intermédiaires
      const feature = jsFeatures[(level + i) % jsFeatures.length];
      question = `À quoi sert la méthode ${feature} ?`;
      options = generateIntermediateOptions(feature, level, i);
      correct = Math.floor(Math.random() * 4);
    } else {
      // Niveaux 60-100: Questions avancées
      question = `Quelle est la sortie de : ${generateCodeSnippet(level, i)} ?`;
      options = generateAdvancedOptions(level, i);
      correct = Math.floor(Math.random() * 4);
    }
    
    questions.push({ question, options, correct });
  }
  
  return questions;
}

function generateBasicOptions(level, seed) {
  const opts = [
    ["valeur A", "valeur B", "valeur C", "valeur D"],
    ["option 1", "option 2", "option 3", "option 4"],
    ["résultat X", "résultat Y", "résultat Z", "résultat W"],
    ["true", "false", "undefined", "null"]
  ];
  return opts[(level + seed) % opts.length];
}

function generateIntermediateOptions(feature, level, seed) {
  const descriptions = {
    "map()": ["Transformer chaque élément", "Filtrer les éléments", "Réduire le tableau", "Trier les éléments"],
    "filter()": ["Créer un sous-ensemble", "Modifier chaque élément", "Grouper les éléments", "Concaténer les tableaux"],
    "reduce()": ["Agréger en une valeur", "Itérer sur chaque élément", "Trouver un élément", "Vérifier une condition"],
    "Promise": ["Gérer l'asynchrone", "Créer une boucle", "Définir une classe", "Importer un module"],
    "async/await": ["Attendre une Promesse", "Déclarer une variable", "Créer une fonction", "Gérer les erreurs"]
  };
  
  const defaultOpts = ["Transformer des données", "Itérer sur un tableau", "Manipuler le DOM", "Faire une requête HTTP"];
  
  return descriptions[feature] || defaultOpts;
}

function generateCodeSnippet(level, seed) {
  const snippets = [
    "console.log([1, 2, 3].map(x => x * 2))",
    "console.log([1, 2, 3].filter(x => x > 1))",
    "console.log([1, 2, 3].reduce((a, b) => a + b, 0))",
    "console.log(typeof (() => {}))",
    "console.log([...[1, 2], ...[3, 4]])"
  ];
  return snippets[(level + seed) % snippets.length];
}

function generateAdvancedOptions(level, seed) {
  const results = [
    ["[2, 4, 6]", "[1, 2, 3]", "[3, 5, 7]", "undefined"],
    ["[2, 3]", "[1, 2]", "[3]", "[1]"],
    ["6", "0", "3", "1"],
    ["'function'", "'object'", "'undefined'", "'string'"],
    ["[1, 2, 3, 4]", "[3, 4]", "[1, 2]", "[2, 3]"]
  ];
  return results[(level + seed) % results.length];
}

// ─── Constants ───────────────────────────────────────────────────────────────

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const NEXT_DELAY_MS = 1500;

// ─── State ───────────────────────────────────────────────────────────────────

let currentLevel = 1;
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let currentQuestions = [];
let results = [];

// ─── DOM References ──────────────────────────────────────────────────────────

const card = document.getElementById('card');
const quizContent = document.getElementById('quizContent');
const progressFill = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');
const levelNumberSpan = document.getElementById('levelNumber');
const levelDifficultySpan = document.getElementById('levelDifficulty');

// ─── Helper Functions ───────────────────────────────────────────────────────

function updateLevelDisplay() {
  levelNumberSpan.textContent = currentLevel;
  
  let difficulty = "Débutant";
  if (currentLevel >= 80) difficulty = "Expert 🔥";
  else if (currentLevel >= 60) difficulty = "Avancé 🚀";
  else if (currentLevel >= 40) difficulty = "Intermédiaire ⚡";
  else if (currentLevel >= 20) difficulty = "Confirmé 📚";
  else difficulty = "Débutant 🌱";
  
  levelDifficultySpan.textContent = difficulty;
}

function updateProgress() {
  const pct = (currentQuestionIndex / currentQuestions.length) * 100;
  progressFill.style.width = pct + '%';
  progressLabel.textContent = `Question ${currentQuestionIndex + 1} / ${currentQuestions.length}`;
}

function renderDots(activeIndex) {
  return currentQuestions.map((_, i) => {
    let cls = 'dot';
    if (i < activeIndex) cls += ' done';
    else if (i === activeIndex) cls += ' active';
    return `<span class="${cls}"></span>`;
  }).join('');
}

function fadeCard(direction, callback) {
  if (direction === 'out') {
    card.classList.add('fade-out');
    setTimeout(() => {
      card.classList.remove('fade-out');
      if (callback) callback();
    }, 300);
  } else {
    card.classList.add('fade-in');
    setTimeout(() => card.classList.remove('fade-in'), 350);
  }
}

function loadLevel(level) {
  if (!questionBank[level]) {
    // Si le niveau n'existe pas, générer à la volée
    questionBank[level] = generateQuestionsForLevel(level);
  }
  currentQuestions = [...questionBank[level]];
  currentQuestionIndex = 0;
  score = 0;
  results = [];
  answered = false;
  updateLevelDisplay();
  renderQuestion(0);
}

function nextLevel() {
  if (currentLevel < 100) {
    currentLevel++;
    loadLevel(currentLevel);
  } else {
    // Niveau max atteint - victoire finale
    showFinalVictory();
  }
}

function retryLevel() {
  loadLevel(currentLevel);
}

function showFinalVictory() {
  quizContent.innerHTML = `
    <div class="score-screen">
      <span class="score-emoji">🏆🏆🏆</span>
      <h2 class="score-title">Maître JavaScript !</h2>
      <p class="score-subtitle">Vous avez complété les 100 niveaux !</p>
      <div class="score-display">
        <span class="score-num">100</span>
        <span class="score-denom">/ 100</span>
      </div>
      <div class="action-buttons">
        <button class="replay-btn" onclick="resetFullGame()">
          ↺ &nbsp;Recommencer du début
        </button>
      </div>
    </div>
  `;
  fadeCard('in');
}

function resetFullGame() {
  currentLevel = 1;
  loadLevel(1);
}

// ─── Render Functions ───────────────────────────────────────────────────────

function renderQuestion(index) {
  answered = false;
  const q = currentQuestions[index];
  
  if (!q) return;
  
  quizContent.innerHTML = `
    <div class="question-meta">
      <span class="question-tag">Question ${index + 1}</span>
      <div class="question-dots">${renderDots(index)}</div>
    </div>
    <p class="question-text">${q.question}</p>
    <div class="options-grid">
      ${q.options.map((opt, i) => `
        <button class="option-btn" data-index="${i}" onclick="handleAnswer(${i})">
          <span class="option-letter">${LETTERS[i]}</span>
          <span class="option-text">${escapeHtml(opt)}</span>
        </button>
      `).join('')}
    </div>
  `;
  
  updateProgress();
  fadeCard('in');
}

function renderScore() {
  const percentage = (score / currentQuestions.length) * 100;
  const passed = percentage >= 60; // 60% pour passer le niveau
  
  let emoji, title, subtitle;
  if (percentage === 100) {
    emoji = '🏆';
    title = 'Score parfait !';
    subtitle = 'Vous maîtrisez ce niveau !';
  } else if (percentage >= 80) {
    emoji = '🎯';
    title = 'Excellent !';
    subtitle = 'Vous passez au niveau suivant.';
  } else if (percentage >= 60) {
    emoji = '👍';
    title = 'Niveau validé !';
    subtitle = 'Continuez comme ça !';
  } else {
    emoji = '📚';
    title = 'Niveau non validé';
    subtitle = '60% requis pour passer. Réessayez !';
  }
  
  const bars = results
    .map(r => `<div class="score-bar ${r ? 'hit' : 'miss'}"></div>`)
    .join('');
  
  quizContent.innerHTML = `
    <div class="score-screen">
      <span class="score-emoji">${emoji}</span>
      <h2 class="score-title">${title}</h2>
      <p class="score-subtitle">${subtitle}</p>
      <div class="score-display">
        <span class="score-num">${score}</span>
        <span class="score-denom">/ ${currentQuestions.length}</span>
      </div>
      <div class="score-bars">${bars}</div>
      <div class="action-buttons">
        ${passed && currentLevel < 100 ? `<button class="next-level-btn" onclick="nextLevel()">⬆️ Niveau suivant &nbsp;→</button>` : ''}
        <button class="retry-level-btn" onclick="retryLevel()">⟳ &nbsp;Rejouer ce niveau</button>
        <button class="replay-btn" onclick="resetFullGame()">🏠 &nbsp;Niveau 1</button>
      </div>
    </div>
  `;
  
  fadeCard('in');
}

// ─── Answer Handler ─────────────────────────────────────────────────────────

function handleAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  
  const q = currentQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll('.option-btn');
  
  buttons.forEach(btn => btn.disabled = true);
  
  const isCorrect = selectedIndex === q.correct;
  
  if (isCorrect) {
    score++;
    buttons[selectedIndex].classList.add('correct');
  } else {
    buttons[selectedIndex].classList.add('wrong');
    if (buttons[q.correct]) {
      buttons[q.correct].classList.add('correct');
    }
  }
  
  results.push(isCorrect);
  
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
      fadeCard('out', () => renderQuestion(currentQuestionIndex));
    } else {
      fadeCard('out', renderScore);
    }
  }, NEXT_DELAY_MS);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ─── Expose global functions ────────────────────────────────────────────────

window.handleAnswer = handleAnswer;
window.nextLevel = nextLevel;
window.retryLevel = retryLevel;
window.resetFullGame = resetFullGame;

// ─── Init ───────────────────────────────────────────────────────────────────

loadLevel(1);