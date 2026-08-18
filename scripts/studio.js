/**
 * Fake Social Media Accounts Detection Engine (Diagnostic Studio)
 * Implements client-side ML inference heuristics based on Random Forest, SVM, Decision Tree, and Logistic Regression.
 */
(function () {
  const PRESETS = [
    {
      id: 'bot_giveaway',
      name: '🤖 @crypto_airdrop_99 (Bot)',
      handle: '@crypto_airdrop_99',
      platform: 'Twitter / X',
      followers: 14,
      following: 4850,
      accountAge: 18,
      hasAvatar: '0',
      bioLength: 12,
      hasUrl: '1',
      dailyPosts: 320,
      model: 'random_forest'
    },
    {
      id: 'human_engineer',
      name: '👤 @elena_researcher (Human)',
      handle: '@elena_researcher',
      platform: 'LinkedIn / X',
      followers: 3420,
      following: 610,
      accountAge: 1450,
      hasAvatar: '1',
      bioLength: 140,
      hasUrl: '1',
      dailyPosts: 4,
      model: 'random_forest'
    },
    {
      id: 'sybil_amplifier',
      name: '⚠️ @viral_trend_booster (Sybil)',
      handle: '@viral_trend_booster',
      platform: 'Instagram / X',
      followers: 85,
      following: 3100,
      accountAge: 62,
      hasAvatar: '0',
      bioLength: 0,
      hasUrl: '0',
      dailyPosts: 165,
      model: 'svm'
    }
  ];

  const RECENT_SCANS = [
    { handle: '@solana_free_mint_42', platform: 'Twitter', score: 96.4, verdict: 'FAKE' },
    { handle: '@mark_tech_lead', platform: 'LinkedIn', score: 3.1, verdict: 'REAL' },
    { handle: '@promo_discount_hub', platform: 'Instagram', score: 88.9, verdict: 'FAKE' },
    { handle: '@sarah_ux_designer', platform: 'Twitter', score: 5.8, verdict: 'REAL' },
    { handle: '@news_breaking_alert_bot', platform: 'Twitter', score: 91.2, verdict: 'FAKE' }
  ];

  let selectedModel = 'random_forest';

  function calculateBotScore(features, model) {
    const followers = Math.max(1, parseInt(features.followers, 10) || 0);
    const following = Math.max(1, parseInt(features.following, 10) || 0);
    const ratio = following / followers;
    const age = parseInt(features.accountAge, 10) || 1;
    const hasAvatar = features.hasAvatar === '1';
    const bioLength = parseInt(features.bioLength, 10) || 0;
    const dailyPosts = parseInt(features.dailyPosts, 10) || 0;
    const hasUrl = features.hasUrl === '1';

    let rawScore = 0;
    const riskFlags = [];

    // Feature 1: Ratio Anomaly
    if (ratio > 50) {
      rawScore += 35;
      riskFlags.push({ text: `Severe Following/Follower Asymmetry (${ratio.toFixed(0)}:1)`, isRisk: true });
    } else if (ratio > 8) {
      rawScore += 20;
      riskFlags.push({ text: `Unnatural Following Skew (${ratio.toFixed(1)}:1)`, isRisk: true });
    } else {
      riskFlags.push({ text: `Natural Follower Ratio (${ratio.toFixed(2)}:1)`, isRisk: false });
    }

    // Feature 2: Profile Completeness
    if (!hasAvatar) {
      rawScore += 25;
      riskFlags.push({ text: `Missing Custom Profile Avatar (Default Placeholder)`, isRisk: true });
    } else {
      riskFlags.push({ text: `Verified Custom Profile Avatar`, isRisk: false });
    }

    // Feature 3: Bio Metadata
    if (bioLength < 15) {
      rawScore += 15;
      riskFlags.push({ text: `Minimal / Empty Bio Description (<15 chars)`, isRisk: true });
    }

    // Feature 4: Activity Frequency
    if (dailyPosts > 100) {
      rawScore += 30;
      riskFlags.push({ text: `Superhuman Posting Rate (${dailyPosts} posts/day)`, isRisk: true });
    } else if (dailyPosts > 40) {
      rawScore += 15;
      riskFlags.push({ text: `High Frequency Automation Velocity (${dailyPosts} posts/day)`, isRisk: true });
    } else {
      riskFlags.push({ text: `Human Interaction Frequency (${dailyPosts} posts/day)`, isRisk: false });
    }

    // Feature 5: Account Maturity
    if (age < 30) {
      rawScore += 15;
      riskFlags.push({ text: `Disposable Fresh Account (<30 days old)`, isRisk: true });
    }

    // Model Specific Variations
    if (model === 'decision_tree') {
      rawScore = (ratio > 10 || !hasAvatar || dailyPosts > 80) ? Math.max(85, rawScore) : Math.min(20, rawScore);
    } else if (model === 'logistic_regression') {
      rawScore = Math.min(99, Math.max(1, 100 / (1 + Math.exp(-0.06 * (rawScore - 45)))));
    } else if (model === 'svm') {
      rawScore = rawScore > 40 ? Math.min(98.5, rawScore * 1.08) : Math.max(2.5, rawScore * 0.85);
    } else {
      // Random Forest Ensemble
      rawScore = Math.min(99.4, Math.max(1.2, rawScore));
    }

    return {
      score: parseFloat(rawScore.toFixed(1)),
      isFake: rawScore >= 50,
      riskFlags
    };
  }

  function runDiagnostic() {
    const handleInput = document.getElementById('input-handle');
    const followers = document.getElementById('input-followers').value;
    const following = document.getElementById('input-following').value;
    const accountAge = document.getElementById('input-age').value;
    const hasAvatar = document.getElementById('input-avatar').value;
    const bioLength = document.getElementById('input-bio-len').value;
    const dailyPosts = document.getElementById('input-frequency').value;
    const hasUrl = document.getElementById('input-url').value;

    const handle = handleInput ? handleInput.value.trim() || '@anonymous_subject' : '@anonymous_subject';

    const features = { followers, following, accountAge, hasAvatar, bioLength, dailyPosts, hasUrl };
    const result = calculateBotScore(features, selectedModel);

    // Update Banner & UI
    const banner = document.getElementById('verdict-banner');
    const verdictTitle = document.getElementById('verdict-title');
    const verdictScore = document.getElementById('verdict-score');
    const gaugeFill = document.getElementById('gauge-fill');
    const flagsContainer = document.getElementById('risk-flags-container');

    if (banner && verdictTitle && verdictScore && gaugeFill && flagsContainer) {
      if (result.isFake) {
        banner.className = 'verdict-banner verdict-fake';
        verdictTitle.textContent = 'LIKELY INAUTHENTIC (BOT / SYBIL)';
        verdictScore.style.color = '#ef4444';
        if (window.soundEngine) window.soundEngine.playFail();
      } else {
        banner.className = 'verdict-banner verdict-real';
        verdictTitle.textContent = 'LIKELY AUTHENTIC (HUMAN)';
        verdictScore.style.color = '#10b981';
        if (window.soundEngine) window.soundEngine.playSuccess();
      }

      verdictScore.textContent = `${result.score}%`;
      gaugeFill.style.width = `${result.score}%`;

      // Render Risk Flags
      let flagsHtml = '';
      result.riskFlags.forEach(flag => {
        flagsHtml += `
          <div class="risk-flag-item">
            <span class="${flag.isRisk ? 'flag-icon-danger' : 'flag-icon-ok'}">
              ${flag.isRisk ? '🚩' : '✔'}
            </span>
            <span>${flag.text}</span>
          </div>
        `;
      });
      flagsContainer.innerHTML = flagsHtml;
    }

    // Add to Live Feed
    prependThreatFeed(handle, result.score, result.isFake ? 'FAKE' : 'REAL');
  }

  function prependThreatFeed(handle, score, verdict) {
    const feed = document.getElementById('threat-feed-stream');
    if (!feed) return;

    const row = document.createElement('div');
    row.className = 'feed-row';
    row.innerHTML = `
      <div class="feed-account-info">
        <div class="feed-avatar">${verdict === 'FAKE' ? '🤖' : '👤'}</div>
        <div>
          <div class="feed-handle">${handle}</div>
          <div class="feed-platform">Evaluated with ${selectedModel.toUpperCase()}</div>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <span style="font-family: var(--font-mono); font-weight: 700; color: ${verdict === 'FAKE' ? '#f87171' : '#34d399'}">${score}% Bot Prob.</span>
        <span class="feed-badge ${verdict === 'FAKE' ? 'feed-badge-fake' : 'feed-badge-real'}">${verdict}</span>
      </div>
    `;

    feed.insertBefore(row, feed.firstChild);
    if (feed.children.length > 8) {
      feed.removeChild(feed.lastChild);
    }
  }

  function applyPreset(preset) {
    document.getElementById('input-handle').value = preset.handle;
    document.getElementById('input-followers').value = preset.followers;
    document.getElementById('input-following').value = preset.following;
    document.getElementById('input-age').value = preset.accountAge;
    document.getElementById('input-avatar').value = preset.hasAvatar;
    document.getElementById('input-bio-len').value = preset.bioLength;
    document.getElementById('input-frequency').value = preset.dailyPosts;
    document.getElementById('input-url').value = preset.hasUrl;

    setModel(preset.model);
    runDiagnostic();
  }

  function setModel(modelName) {
    selectedModel = modelName;
    document.querySelectorAll('.model-pill').forEach(pill => {
      pill.classList.toggle('active', pill.dataset.model === modelName);
    });
  }

  function init() {
    // Attach Preset Listeners
    const presetContainer = document.getElementById('preset-buttons-container');
    if (presetContainer) {
      let html = '';
      PRESETS.forEach((p, idx) => {
        html += `<button type="button" class="preset-btn ${idx === 0 ? 'active' : ''}" data-preset="${p.id}">${p.name}</button>`;
      });
      presetContainer.innerHTML = html;

      presetContainer.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          presetContainer.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const p = PRESETS.find(item => item.id === btn.dataset.preset);
          if (p) applyPreset(p);
          if (window.soundEngine) window.soundEngine.playClick();
        });
      });
    }

    // Model Selector Pills
    document.querySelectorAll('.model-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        setModel(pill.dataset.model);
        runDiagnostic();
        if (window.soundEngine) window.soundEngine.playClick();
      });
    });

    // Scan Button
    const scanBtn = document.getElementById('btn-run-diagnostic');
    if (scanBtn) scanBtn.addEventListener('click', runDiagnostic);

    // Initial Diagnostic on preset 0
    applyPreset(PRESETS[0]);
  }

  window.studio = { init, runDiagnostic, applyPreset, setModel };
})();
