/**
 * Main Application Script for Fake Social Media Accounts Detection
 * Coordinates themes, spotlight effects, ML model tabs, and code playground.
 */
(function () {
  const CODE_SNIPPETS = {
    python: `import joblib
import pandas as pd

# 1. Load the pre-trained Random Forest model
model = joblib.load('random_forest.joblib')

# 2. Extract profile metadata and behavioral feature vector
account_features = pd.DataFrame([{
    'followers_count': 14,
    'following_count': 4850,
    'follower_to_following_ratio': 4850 / 14,  # 346.4
    'account_age_days': 18,
    'has_profile_pic': 0,
    'bio_length': 12,
    'has_external_url': 1,
    'daily_post_frequency': 320.0
}])

# 3. Predict classification and bot probability score
prediction = model.predict(account_features)  # 1 = Fake, 0 = Real
probabilities = model.predict_proba(account_features)
bot_risk_score = probabilities[0][1] * 100

print(f"Verdict: {'LIKELY INAUTHENTIC' if prediction[0] == 1 else 'AUTHENTIC'}")
print(f"Bot Probability Score: {bot_risk_score:.2f}%")`,

    streamlit: `import streamlit as st
import joblib
import pandas as pd

st.set_page_config(page_title="Fake Social Media Detection", page_icon="🛡️")

st.title("🛡️ Social Account Inauthenticity Classifier")
st.write("Input profile metadata to evaluate bot probability in real-time.")

model_name = st.sidebar.selectbox("Select ML Model", [
    "Random Forest (Recommended)", "Support Vector Machine (SVM)", "Logistic Regression", "Decision Tree"
])

followers = st.number_input("Followers Count", min_value=0, value=12)
following = st.number_input("Following Count", min_value=0, value=3500)
has_avatar = st.selectbox("Has Custom Profile Photo?", [1, 0])

if st.button("Analyze Account"):
    # Load serialized model pipeline
    model = joblib.load('random_forest.joblib')
    ratio = following / max(1, followers)
    score = model.predict_proba([[followers, following, ratio, has_avatar]])[0][1]
    
    if score > 0.5:
        st.error(f"🚨 Flagged: Inauthentic Account ({score * 100:.1f}% confidence)")
    else:
        st.success(f"✔ Verified: Authentic Profile ({(1 - score) * 100:.1f}% confidence)")`,

    rest: `// REST API Inference Request
const response = await fetch('https://api.sybilshield.dev/v1/classify', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    platform: 'twitter',
    model: 'random_forest_v2',
    profile: {
      handle: '@crypto_airdrop_99',
      followers_count: 14,
      following_count: 4850,
      has_profile_pic: false,
      daily_posts: 320
    }
  })
});

const result = await response.json();
console.log(result.verdict); // "INAUTHENTIC_BOT"
console.log(result.risk_score); // 94.2
console.log(result.flags); // ["ASYMMETRIC_FOLLOWING_RATIO", "MISSING_AVATAR"]`,

    curl: `curl -X POST https://api.sybilshield.dev/v1/classify \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "model": "random_forest",
    "features": {
      "followers": 14,
      "following": 4850,
      "account_age_days": 18,
      "has_avatar": 0,
      "daily_posts": 320
    }
  }'`
  };

  // Theme Management
  function initTheme() {
    const savedTheme = localStorage.getItem('social_detect_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    const toggleBtn = document.getElementById('theme-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggleTheme);
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('social_detect_theme', next);
    updateThemeIcon(next);
    if (window.soundEngine) window.soundEngine.playClick();
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    if (theme === 'light') {
      btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
    } else {
      btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
    }
  }

  // Mouse Spotlight on Cards
  function initSpotlight() {
    document.querySelectorAll('.spotlight-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  }

  // Code Tab Switcher
  function initCodeTabs() {
    const tabs = document.querySelectorAll('.sdk-tab');
    const codeBlock = document.getElementById('sdk-code-display');
    const copyBtn = document.getElementById('btn-copy-sdk-code');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const lang = tab.dataset.lang;
        if (codeBlock && CODE_SNIPPETS[lang]) {
          codeBlock.textContent = CODE_SNIPPETS[lang];
        }
        if (window.soundEngine) window.soundEngine.playClick();
      });
    });

    if (copyBtn && codeBlock) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeBlock.textContent);
        copyBtn.innerHTML = `<span>✔ Copied!</span>`;
        if (window.soundEngine) window.soundEngine.playSuccess();
        setTimeout(() => {
          copyBtn.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copy Code</span>
          `;
        }, 2000);
      });
    }
  }

  // Quickstart Clipboard Copy
  function initQuickstartCopy() {
    const quickBtns = document.querySelectorAll('.quickstart-copy');
    quickBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.dataset.copy || 'pip install scikit-learn joblib streamlit pandas';
        navigator.clipboard.writeText(text);
        const originalText = btn.innerHTML;
        btn.innerHTML = `<span style="color: var(--accent-emerald)">✔ Copied to clipboard!</span>`;
        if (window.soundEngine) window.soundEngine.playSuccess();
        setTimeout(() => {
          btn.innerHTML = originalText;
        }, 2200);
      });
    });
  }

  // Mobile Menu Drawer
  function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-nav-drawer');
    const links = document.querySelectorAll('.mobile-nav-link');

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        drawer.classList.toggle('open');
      });

      links.forEach(l => {
        l.addEventListener('click', () => {
          drawer.classList.remove('open');
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSpotlight();
    initCodeTabs();
    initQuickstartCopy();
    initMobileMenu();

    if (window.studio) window.studio.init();
    if (window.benchmark) window.benchmark.init();
    if (window.commandPalette) window.commandPalette.init();
    if (window.easterEgg) window.easterEgg.init();
  });

  window.app = { toggleTheme };
})();
