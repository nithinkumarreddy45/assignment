/**
 * Easter Egg (Konami Code + Cyber Forensics Terminal)
 * Trigger: ArrowUp, ArrowUp, ArrowDown, ArrowDown, ArrowLeft, ArrowRight, ArrowLeft, ArrowRight, b, a
 */
(function () {
  const KONAMI_CODE = [
    'arrowup', 'arrowup', 'arrowdown', 'arrowdown',
    'arrowleft', 'arrowright', 'arrowleft', 'arrowright',
    'b', 'a'
  ];
  let keySequence = [];
  let canvasInterval = null;

  const RESPONSES = {
    help: `Available forensic commands:
  • help         - Show this cybersecurity reference menu
  • scan         - Run deep neural honeypot heuristic on simulated cluster
  • weights      - View Gini importance feature weights for Random Forest
  • models       - List serialized .joblib model descriptors
  • decisions    - Display core engineering & ML architecture decisions
  • whoami       - Engineering candidate identity & mission
  • quote        - Cybersecurity quote on bots & disinformation
  • clear        - Clear forensics buffer
  • exit         - Close forensics terminal`,

    weights: `[RANDOM FOREST GINI IMPORTANCE FEATURE WEIGHTS]
  1. Follower-to-Following Asymmetry Ratio : 0.342  [██████████████]
  2. Daily Posting Velocity & Temporal Burst: 0.228  [█████████]
  3. Custom Profile Avatar Presence         : 0.184  [███████]
  4. Account Creation Age (Days)            : 0.136  [█████]
  5. Bio Description Length & External Link : 0.110  [████]`,

    models: `[SERIALIZED SCIKIT-LEARN MODELS (.joblib)]
  ✔ random_forest.joblib       - 100 Estimators, max_depth=12 (Accuracy: 96.4%)
  ✔ svm_model.joblib           - RBF Kernel, C=1.0, gamma='scale' (Accuracy: 94.1%)
  ✔ decision_tree.joblib       - Gini Split, min_samples_leaf=4 (Accuracy: 91.8%)
  ✔ logistic_regression.joblib - L2 Regularization, liblinear (Accuracy: 89.5%)`,

    scan: `🔍 Running deep graph clustering scan across 10,000 synthetic social profiles...
  [████████████████████████████████] 100%
  • Analyzed: 10,000 nodes
  • Identified Botnets: 3 Coordinated Astroturfing Rings
  • Average Bot Confidence: 94.8%
  • False Positive Rate: < 0.8% across validated human samples.`,

    decisions: `[DECISIONS.md SUMMARY - FAKE ACCOUNT DETECTION]
  1. Multi-Model ML vs Black-Box LLMs:
     Sub-millisecond inference (<1.5ms) and explainable feature importances vs $0.02/token LLM latency.
  2. Active Interactive Scanner vs Static Screenshot:
     Empowers users to test actual bot characteristics live on the page.
  3. Absolute Honesty:
     Real scikit-learn test accuracy numbers from validation folds without fabricated reviews.`,

    whoami: `Candidate Engineer for Acdyon Technologies.
Passionate about building resilient machine learning systems, high-taste interfaces, and scalable infrastructure.`,

    quote: `"In the digital age, disinformation spreads 6x faster than truth because automated bots don't sleep."`
  };

  function startMatrixRain() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    const chars = '01BOTNETSYBILSHIELD9948MLRANDOMFORESTSVMACCURACY';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = [];

    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -100;
    }

    if (canvasInterval) clearInterval(canvasInterval);

    canvasInterval = setInterval(() => {
      ctx.fillStyle = 'rgba(7, 9, 14, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00f0ff';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 45);
  }

  function stopMatrixRain() {
    if (canvasInterval) {
      clearInterval(canvasInterval);
      canvasInterval = null;
    }
  }

  function openEasterEgg() {
    const modal = document.getElementById('easter-egg-modal-container');
    const input = document.getElementById('matrix-command-input');
    if (!modal) return;

    modal.classList.add('active');
    startMatrixRain();
    if (window.soundEngine) window.soundEngine.playMatrixChirp();

    appendOutput(`
=============================================================
  🛡️ SYBILSHIELD_AI // CYBER FORENSICS CONSOLE
  You unlocked the secret easter egg (Konami Code).
  Type 'help' for commands or 'exit' to return.
=============================================================
`);

    if (input) {
      setTimeout(() => input.focus(), 100);
    }
  }

  function closeEasterEgg() {
    const modal = document.getElementById('easter-egg-modal-container');
    if (modal) modal.classList.remove('active');
    stopMatrixRain();
  }

  function appendOutput(text) {
    const output = document.getElementById('matrix-terminal-output');
    if (!output) return;

    const p = document.createElement('pre');
    p.style.whiteSpace = 'pre-wrap';
    p.style.marginBottom = '0.75rem';
    p.textContent = text;
    output.appendChild(p);
    output.scrollTop = output.scrollHeight;
  }

  function handleTerminalCommand(cmd) {
    const cleanCmd = cmd.trim().toLowerCase();
    appendOutput(`analyst@sybilshield:~$ ${cmd}`);

    if (cleanCmd === 'clear') {
      const output = document.getElementById('matrix-terminal-output');
      if (output) output.innerHTML = '';
      return;
    }

    if (cleanCmd === 'exit') {
      closeEasterEgg();
      return;
    }

    if (RESPONSES[cleanCmd]) {
      appendOutput(RESPONSES[cleanCmd]);
    } else if (cleanCmd === '') {
      // Empty
    } else {
      appendOutput(`Command not found: '${cleanCmd}'. Type 'help' for available forensic commands.`);
    }

    if (window.soundEngine) window.soundEngine.playClick();
  }

  function init() {
    window.addEventListener('keydown', (e) => {
      const key = e.key.toLowerCase();
      keySequence.push(key);
      if (keySequence.length > KONAMI_CODE.length) {
        keySequence.shift();
      }

      if (keySequence.join(',') === KONAMI_CODE.join(',')) {
        openEasterEgg();
        keySequence = [];
      }
    });

    const closeBtn = document.getElementById('btn-close-matrix');
    if (closeBtn) closeBtn.addEventListener('click', closeEasterEgg);

    const input = document.getElementById('matrix-command-input');
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          handleTerminalCommand(input.value);
          input.value = '';
        }
      });
    }
  }

  window.easterEgg = { init, open: openEasterEgg, close: closeEasterEgg };
})();
