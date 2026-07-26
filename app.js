'use strict';

(function () {
  const TYPES = [
    'ノーマル', 'ほのお', 'みず', 'でんき', 'くさ', 'こおり',
    'かくとう', 'どく', 'じめん', 'ひこう', 'エスパー', 'むし',
    'いわ', 'ゴースト', 'ドラゴン', 'あく', 'はがね', 'フェアリー'
  ];

  const TYPE_CHART = {
    'ノーマル': { 'ノーマル': 1, 'ほのお': 1, 'みず': 1, 'でんき': 1, 'くさ': 1, 'こおり': 1, 'かくとう': 1, 'どく': 1, 'じめん': 1, 'ひこう': 1, 'エスパー': 1, 'むし': 1, 'いわ': 0.5, 'ゴースト': 0, 'ドラゴン': 1, 'あく': 1, 'はがね': 0.5, 'フェアリー': 1 },
    'ほのお': { 'ノーマル': 1, 'ほのお': 0.5, 'みず': 0.5, 'でんき': 1, 'くさ': 2, 'こおり': 2, 'かくとう': 1, 'どく': 1, 'じめん': 1, 'ひこう': 1, 'エスパー': 1, 'むし': 2, 'いわ': 0.5, 'ゴースト': 1, 'ドラゴン': 0.5, 'あく': 1, 'はがね': 2, 'フェアリー': 1 },
    'みず': { 'ノーマル': 1, 'ほのお': 2, 'みず': 0.5, 'でんき': 1, 'くさ': 0.5, 'こおり': 1, 'かくとう': 1, 'どく': 1, 'じめん': 2, 'ひこう': 1, 'エスパー': 1, 'むし': 1, 'いわ': 2, 'ゴースト': 1, 'ドラゴン': 0.5, 'あく': 1, 'はがね': 1, 'フェアリー': 1 },
    'でんき': { 'ノーマル': 1, 'ほのお': 1, 'みず': 2, 'でんき': 0.5, 'くさ': 0.5, 'こおり': 1, 'かくとう': 1, 'どく': 1, 'じめん': 0, 'ひこう': 2, 'エスパー': 1, 'むし': 1, 'いわ': 1, 'ゴースト': 1, 'ドラゴン': 0.5, 'あく': 1, 'はがね': 1, 'フェアリー': 1 },
    'くさ': { 'ノーマル': 1, 'ほのお': 0.5, 'みず': 2, 'でんき': 1, 'くさ': 0.5, 'こおり': 1, 'かくとう': 1, 'どく': 0.5, 'じめん': 2, 'ひこう': 0.5, 'エスパー': 1, 'むし': 0.5, 'いわ': 2, 'ゴースト': 1, 'ドラゴン': 0.5, 'あく': 1, 'はがね': 0.5, 'フェアリー': 1 },
    'こおり': { 'ノーマル': 1, 'ほのお': 0.5, 'みず': 0.5, 'でんき': 1, 'くさ': 2, 'こおり': 0.5, 'かくとう': 1, 'どく': 1, 'じめん': 2, 'ひこう': 2, 'エスパー': 1, 'むし': 1, 'いわ': 1, 'ゴースト': 1, 'ドラゴン': 2, 'あく': 1, 'はがね': 0.5, 'フェアリー': 1 },
    'かくとう': { 'ノーマル': 2, 'ほのお': 1, 'みず': 1, 'でんき': 1, 'くさ': 1, 'こおり': 2, 'かくとう': 1, 'どく': 0.5, 'じめん': 1, 'ひこう': 0.5, 'エスパー': 0.5, 'むし': 0.5, 'いわ': 2, 'ゴースト': 0, 'ドラゴン': 1, 'あく': 2, 'はがね': 2, 'フェアリー': 0.5 },
    'どく': { 'ノーマル': 1, 'ほのお': 1, 'みず': 1, 'でんき': 1, 'くさ': 2, 'こおり': 1, 'かくとう': 1, 'どく': 0.5, 'じめん': 0.5, 'ひこう': 1, 'エスパー': 1, 'むし': 1, 'いわ': 0.5, 'ゴースト': 0.5, 'ドラゴン': 1, 'あく': 1, 'はがね': 0, 'フェアリー': 2 },
    'じめん': { 'ノーマル': 1, 'ほのお': 2, 'みず': 1, 'でんき': 2, 'くさ': 0.5, 'こおり': 1, 'かくとう': 1, 'どく': 2, 'じめん': 1, 'ひこう': 0, 'エスパー': 1, 'むし': 0.5, 'いわ': 2, 'ゴースト': 1, 'ドラゴン': 1, 'あく': 1, 'はがね': 2, 'フェアリー': 1 },
    'ひこう': { 'ノーマル': 1, 'ほのお': 1, 'みず': 1, 'でんき': 0.5, 'くさ': 2, 'こおり': 1, 'かくとう': 2, 'どく': 1, 'じめん': 1, 'ひこう': 1, 'エスパー': 1, 'むし': 2, 'いわ': 0.5, 'ゴースト': 1, 'ドラゴン': 1, 'あく': 1, 'はがね': 0.5, 'フェアリー': 1 },
    'エスパー': { 'ノーマル': 1, 'ほのお': 1, 'みず': 1, 'でんき': 1, 'くさ': 1, 'こおり': 1, 'かくとう': 2, 'どく': 2, 'じめん': 1, 'ひこう': 1, 'エスパー': 0.5, 'むし': 1, 'いわ': 1, 'ゴースト': 1, 'ドラゴン': 1, 'あく': 0, 'はがね': 0.5, 'フェアリー': 1 },
    'むし': { 'ノーマル': 1, 'ほのお': 0.5, 'みず': 1, 'でんき': 1, 'くさ': 2, 'こおり': 1, 'かくとう': 0.5, 'どく': 0.5, 'じめん': 1, 'ひこう': 0.5, 'エスパー': 2, 'むし': 1, 'いわ': 1, 'ゴースト': 0.5, 'ドラゴン': 1, 'あく': 2, 'はがね': 0.5, 'フェアリー': 0.5 },
    'いわ': { 'ノーマル': 1, 'ほのお': 2, 'みず': 1, 'でんき': 1, 'くさ': 1, 'こおり': 2, 'かくとう': 0.5, 'どく': 1, 'じめん': 0.5, 'ひこう': 2, 'エスパー': 1, 'むし': 2, 'いわ': 1, 'ゴースト': 1, 'ドラゴン': 1, 'あく': 1, 'はがね': 0.5, 'フェアリー': 1 },
    'ゴースト': { 'ノーマル': 0, 'ほのお': 1, 'みず': 1, 'でんき': 1, 'くさ': 1, 'こおり': 1, 'かくとう': 1, 'どく': 1, 'じめん': 1, 'ひこう': 1, 'エスパー': 2, 'むし': 1, 'いわ': 1, 'ゴースト': 2, 'ドラゴン': 1, 'あく': 0.5, 'はがね': 1, 'フェアリー': 1 },
    'ドラゴン': { 'ノーマル': 1, 'ほのお': 1, 'みず': 1, 'でんき': 1, 'くさ': 1, 'こおり': 1, 'かくとう': 1, 'どく': 1, 'じめん': 1, 'ひこう': 1, 'エスパー': 1, 'むし': 1, 'いわ': 1, 'ゴースト': 1, 'ドラゴン': 2, 'あく': 1, 'はがね': 0.5, 'フェアリー': 0 },
    'あく': { 'ノーマル': 1, 'ほのお': 1, 'みず': 1, 'でんき': 1, 'くさ': 1, 'こおり': 1, 'かくとう': 0.5, 'どく': 1, 'じめん': 1, 'ひこう': 1, 'エスパー': 2, 'むし': 1, 'いわ': 1, 'ゴースト': 2, 'ドラゴン': 1, 'あく': 0.5, 'はがね': 1, 'フェアリー': 0.5 },
    'はがね': { 'ノーマル': 1, 'ほのお': 0.5, 'みず': 0.5, 'でんき': 0.5, 'くさ': 1, 'こおり': 2, 'かくとう': 1, 'どく': 1, 'じめん': 1, 'ひこう': 1, 'エスパー': 1, 'むし': 1, 'いわ': 2, 'ゴースト': 1, 'ドラゴン': 1, 'あく': 1, 'はがね': 0.5, 'フェアリー': 2 },
    'フェアリー': { 'ノーマル': 1, 'ほのお': 0.5, 'みず': 1, 'でんき': 1, 'くさ': 1, 'こおり': 1, 'かくとう': 2, 'どく': 0.5, 'じめん': 1, 'ひこう': 1, 'エスパー': 1, 'むし': 1, 'いわ': 1, 'ゴースト': 1, 'ドラゴン': 2, 'あく': 2, 'はがね': 0.5, 'フェアリー': 1 }
  };

  function getMultiplier(attackType, defendTypes) {
    return defendTypes.reduce((acc, defendType) => acc * TYPE_CHART[attackType][defendType], 1);
  }

  const PATTERNS = [
    {
      id: 'super',
      text: 'このタイプに効果バツグン(2倍)または効果ちょうバツグン(4倍)なのは?',
      matches: (multiplier) => multiplier === 2 || multiplier === 4
    },
    {
      id: 'normal',
      text: 'このタイプに効果ふつう(1倍)なのは?',
      matches: (multiplier) => multiplier === 1
    },
    {
      id: 'notvery',
      text: 'このタイプに効果いまひとつ(0.5倍)または効果ちょういまひとつ(0.25倍)または無効(0倍)なのは?',
      matches: (multiplier) => multiplier === 0.5 || multiplier === 0.25 || multiplier === 0
    }
  ];

  function shuffle(array, rand) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = result[i];
      result[i] = result[j];
      result[j] = tmp;
    }
    return result;
  }

  function questionKey(defendTypes, pattern) {
    return `${[...defendTypes].sort().join('+')}|${pattern.id}`;
  }

  function buildQuestion(defendTypes, pattern) {
    const multiplierMap = {};
    TYPES.forEach((type) => {
      multiplierMap[type] = getMultiplier(type, defendTypes);
    });

    const correctTypes = TYPES.filter((type) => pattern.matches(multiplierMap[type]));

    return { defendTypes, pattern, multiplierMap, correctTypes, key: questionKey(defendTypes, pattern) };
  }

  function generateQuestion(rand, forcedTypeCount, excludedKeys) {
    const random = rand || Math.random;
    const excluded = excludedKeys || new Set();
    const maxAttempts = 500;

    let candidate = null;
    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      const typeCount = forcedTypeCount || (random() < 0.5 ? 1 : 2);
      const defendTypes = shuffle(TYPES, random).slice(0, typeCount);
      const pattern = PATTERNS[Math.floor(random() * PATTERNS.length)];
      candidate = buildQuestion(defendTypes, pattern);
      if (!excluded.has(candidate.key)) {
        return candidate;
      }
    }

    return candidate;
  }

  function checkAnswer(selectedTypes, correctTypes) {
    const selected = [...new Set(selectedTypes)].sort();
    const correct = [...new Set(correctTypes)].sort();
    if (selected.length !== correct.length) {
      return false;
    }
    return selected.every((type, index) => type === correct[index]);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TYPES, TYPE_CHART, getMultiplier, PATTERNS, shuffle, generateQuestion, checkAnswer };
  }

  if (typeof document !== 'undefined') {
    const typeGridEl = document.getElementById('type-grid');
    const defendTypesEl = document.getElementById('defend-types');
    const questionTextEl = document.getElementById('question-text');
    const answerBtn = document.getElementById('answer-btn');
    const resultArea = document.getElementById('result-area');
    const resultText = document.getElementById('result-text');
    const resultList = document.getElementById('result-list');
    const nextBtn = document.getElementById('next-btn');
    const retryBtn = document.getElementById('retry-btn');
    const scoreCorrectEl = document.getElementById('score-correct');
    const scoreWrongEl = document.getElementById('score-wrong');
    const modeRadios = document.querySelectorAll('input[name="type-count-mode"]');
    const excludeBtn = document.getElementById('exclude-btn');
    const invertBtn = document.getElementById('invert-btn');

    let currentQuestion = null;
    let selectedTypes = new Set();
    let answered = false;
    let correctCount = 0;
    let wrongCount = 0;
    let typeCountMode = 'random';
    const excludedKeys = new Set();

    function renderTypeGrid() {
      typeGridEl.innerHTML = '';
      TYPES.forEach((type) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'type-badge';
        btn.dataset.type = type;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'type-name';
        nameSpan.textContent = type;

        const multiplierSpan = document.createElement('span');
        multiplierSpan.className = 'type-multiplier';

        btn.appendChild(nameSpan);
        btn.appendChild(multiplierSpan);
        btn.addEventListener('click', () => onTypeClick(type, btn));
        typeGridEl.appendChild(btn);
      });
    }

    function onTypeClick(type, btn) {
      if (answered) {
        return;
      }
      if (selectedTypes.has(type)) {
        selectedTypes.delete(type);
        btn.classList.remove('selected');
      } else {
        selectedTypes.add(type);
        btn.classList.add('selected');
      }
    }

    function invertSelection() {
      if (answered) {
        return;
      }
      Array.from(typeGridEl.children).forEach((btn) => {
        const type = btn.dataset.type;
        if (selectedTypes.has(type)) {
          selectedTypes.delete(type);
          btn.classList.remove('selected');
        } else {
          selectedTypes.add(type);
          btn.classList.add('selected');
        }
      });
    }

    function resetQuestionUI() {
      selectedTypes = new Set();
      answered = false;

      defendTypesEl.innerHTML = '';
      currentQuestion.defendTypes.forEach((type) => {
        const span = document.createElement('span');
        span.className = 'type-badge';
        span.dataset.type = type;
        span.textContent = type;
        defendTypesEl.appendChild(span);
      });

      questionTextEl.textContent = currentQuestion.pattern.text;

      Array.from(typeGridEl.children).forEach((btn) => {
        btn.classList.remove('selected', 'correct', 'incorrect');
        btn.disabled = false;
        btn.querySelector('.type-multiplier').textContent = '';
      });

      answerBtn.classList.remove('hidden');
      invertBtn.classList.remove('hidden');
      nextBtn.classList.add('hidden');
      retryBtn.classList.add('hidden');
      resultArea.classList.add('hidden');
    }

    function renderQuestion() {
      const forcedTypeCount = typeCountMode === 'random' ? undefined : Number(typeCountMode);
      currentQuestion = generateQuestion(Math.random, forcedTypeCount, excludedKeys);
      resetQuestionUI();
    }

    function retryQuestion() {
      resetQuestionUI();
    }

    function excludeCurrentQuestion() {
      excludedKeys.add(currentQuestion.key);
      renderQuestion();
    }

    function onAnswerClick() {
      if (answered) {
        return;
      }
      answered = true;

      const selected = Array.from(selectedTypes);
      const isCorrect = checkAnswer(selected, currentQuestion.correctTypes);

      if (isCorrect) {
        correctCount += 1;
        scoreCorrectEl.textContent = String(correctCount);
      } else {
        wrongCount += 1;
        scoreWrongEl.textContent = String(wrongCount);
      }

      resultText.textContent = isCorrect ? '正解!' : '不正解';
      resultText.classList.toggle('is-correct', isCorrect);
      resultText.classList.toggle('is-wrong', !isCorrect);
      resultList.innerHTML = '';
      TYPES.forEach((type) => {
        const li = document.createElement('li');
        const multiplier = currentQuestion.multiplierMap[type];
        li.textContent = `${type}: ${multiplier}倍`;
        const isCorrectType = currentQuestion.correctTypes.includes(type);
        const isSelected = selectedTypes.has(type);
        if (isCorrectType && isSelected) {
          li.classList.add('is-correct-answer');
        } else if (isCorrectType || isSelected) {
          li.classList.add('is-wrong-answer');
        }
        if (isSelected) {
          li.classList.add('was-selected');
        }
        resultList.appendChild(li);
      });

      Array.from(typeGridEl.children).forEach((btn) => {
        btn.disabled = true;
        const type = btn.dataset.type;
        const multiplier = currentQuestion.multiplierMap[type];
        btn.querySelector('.type-multiplier').textContent = `${multiplier}倍`;
        const isCorrectType = currentQuestion.correctTypes.includes(type);
        const isSelected = selectedTypes.has(type);
        if (isCorrectType && isSelected) {
          btn.classList.add('correct');
        } else if (isCorrectType || isSelected) {
          btn.classList.add('incorrect');
        }
      });

      answerBtn.classList.add('hidden');
      invertBtn.classList.add('hidden');
      nextBtn.classList.remove('hidden');
      retryBtn.classList.remove('hidden');
      resultArea.classList.remove('hidden');
    }

    answerBtn.addEventListener('click', onAnswerClick);
    nextBtn.addEventListener('click', renderQuestion);
    retryBtn.addEventListener('click', retryQuestion);
    excludeBtn.addEventListener('click', excludeCurrentQuestion);
    invertBtn.addEventListener('click', invertSelection);
    modeRadios.forEach((radio) => {
      radio.addEventListener('change', () => {
        if (radio.checked) {
          typeCountMode = radio.value;
          renderQuestion();
        }
      });
    });

    renderTypeGrid();
    renderQuestion();
  }
})();
