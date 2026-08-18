/**
 * Command Palette (Cmd+K / Ctrl+K) for Fake Social Media Accounts Detection
 */
(function () {
  const COMMANDS = [
    {
      id: 'diagnostic',
      title: 'Jump to Interactive Diagnostic Engine',
      category: 'Navigation',
      action: () => {
        document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
        window.studio?.runDiagnostic();
      }
    },
    {
      id: 'preset-bot',
      title: 'Load Preset: Crypto Giveaway Bot (@crypto_airdrop_99)',
      category: 'Diagnostic Presets',
      action: () => {
        document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
        const btn = document.querySelector('[data-preset="bot_giveaway"]');
        if (btn) btn.click();
      }
    },
    {
      id: 'preset-human',
      title: 'Load Preset: Authentic Researcher (@elena_researcher)',
      category: 'Diagnostic Presets',
      action: () => {
        document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
        const btn = document.querySelector('[data-preset="human_engineer"]');
        if (btn) btn.click();
      }
    },
    {
      id: 'preset-sybil',
      title: 'Load Preset: Coordinated Trend Booster (@viral_trend_booster)',
      category: 'Diagnostic Presets',
      action: () => {
        document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
        const btn = document.querySelector('[data-preset="sybil_amplifier"]');
        if (btn) btn.click();
      }
    },
    {
      id: 'model-rf',
      title: 'Switch Classifier to Random Forest (Ensemble)',
      category: 'ML Algorithms',
      action: () => {
        window.studio?.setModel('random_forest');
        window.studio?.runDiagnostic();
      }
    },
    {
      id: 'model-svm',
      title: 'Switch Classifier to Support Vector Machine (SVM)',
      category: 'ML Algorithms',
      action: () => {
        window.studio?.setModel('svm');
        window.studio?.runDiagnostic();
      }
    },
    {
      id: 'model-lr',
      title: 'Switch Classifier to Logistic Regression',
      category: 'ML Algorithms',
      action: () => {
        window.studio?.setModel('logistic_regression');
        window.studio?.runDiagnostic();
      }
    },
    {
      id: 'model-dt',
      title: 'Switch Classifier to Decision Tree',
      category: 'ML Algorithms',
      action: () => {
        window.studio?.setModel('decision_tree');
        window.studio?.runDiagnostic();
      }
    },
    {
      id: 'benchmarks',
      title: 'View ML Model Accuracy & Scaling Benchmarks',
      category: 'Navigation',
      action: () => {
        document.getElementById('benchmarks')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'code',
      title: 'View Python & Streamlit Code Integration',
      category: 'Navigation',
      action: () => {
        document.getElementById('code')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'theme',
      title: 'Toggle Dark / Light Mode',
      category: 'Appearance',
      action: () => {
        window.app?.toggleTheme();
      }
    },
    {
      id: 'forensics',
      title: 'Open Cyber Forensics Terminal [Secret Easter Egg]',
      category: 'Easter Egg',
      action: () => {
        window.easterEgg?.open();
      }
    }
  ];

  let selectedIndex = 0;
  let filteredCommands = [...COMMANDS];

  function openPalette() {
    const backdrop = document.getElementById('command-palette-modal');
    const input = document.getElementById('palette-search-input');
    if (!backdrop || !input) return;

    backdrop.classList.add('open');
    input.value = '';
    filteredCommands = [...COMMANDS];
    selectedIndex = 0;
    renderResults();
    setTimeout(() => input.focus(), 50);
  }

  function closePalette() {
    const backdrop = document.getElementById('command-palette-modal');
    if (backdrop) backdrop.classList.remove('open');
  }

  function renderResults() {
    const container = document.getElementById('palette-results-list');
    if (!container) return;

    if (filteredCommands.length === 0) {
      container.innerHTML = `<div style="padding: 1.5rem; text-align: center; color: var(--text-muted);">No commands or presets found</div>`;
      return;
    }

    let html = '';
    filteredCommands.forEach((cmd, idx) => {
      html += `
        <div class="palette-item ${idx === selectedIndex ? 'selected' : ''}" data-index="${idx}">
          <div class="palette-item-left">
            <span>🛡️</span>
            <span>${cmd.title}</span>
          </div>
          <span class="palette-item-action">${cmd.category}</span>
        </div>
      `;
    });

    container.innerHTML = html;

    container.querySelectorAll('.palette-item').forEach(item => {
      item.addEventListener('click', () => {
        const idx = parseInt(item.dataset.index, 10);
        executeCommand(idx);
      });
    });
  }

  function executeCommand(index) {
    if (filteredCommands[index]) {
      closePalette();
      filteredCommands[index].action();
      if (window.soundEngine) window.soundEngine.playClick();
    }
  }

  function init() {
    const backdrop = document.getElementById('command-palette-modal');
    const input = document.getElementById('palette-search-input');
    const triggerBtns = document.querySelectorAll('.trigger-command-palette');

    triggerBtns.forEach(btn => btn.addEventListener('click', openPalette));

    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closePalette();
      });
    }

    if (input) {
      input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        filteredCommands = COMMANDS.filter(cmd => 
          cmd.title.toLowerCase().includes(query) || cmd.category.toLowerCase().includes(query)
        );
        selectedIndex = 0;
        renderResults();
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectedIndex = (selectedIndex + 1) % filteredCommands.length;
          renderResults();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectedIndex = (selectedIndex - 1 + filteredCommands.length) % filteredCommands.length;
          renderResults();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          executeCommand(selectedIndex);
        } else if (e.key === 'Escape') {
          closePalette();
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const isOpen = backdrop?.classList.contains('open');
        if (isOpen) closePalette();
        else openPalette();
      }
    });
  }

  window.commandPalette = { init, open: openPalette, close: closePalette };
})();
