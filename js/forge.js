// ===== THE FORGE — Content Generation Engine =====
const forge = {
  currentCategory: 'economic',
  currentFramework: 'tenant',

  init() {
    // Category chip handlers
    document.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.currentCategory = chip.dataset.cat;
        // Auto-select framework
        const defaultFw = CATEGORIES[this.currentCategory].defaultFramework;
        this.selectFramework(defaultFw);
      });
    });

    // Framework button handlers
    document.querySelectorAll('.framework-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.selectFramework(btn.dataset.fw);
      });
    });

    // Draft area live scoring
    const draftArea = document.getElementById('draftArea');
    if (draftArea) {
      draftArea.addEventListener('input', () => this.updateDraftMeta());
    }
  },

  selectFramework(fw) {
    this.currentFramework = fw;
    document.querySelectorAll('.framework-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.framework-btn[data-fw="${fw}"]`);
    if (btn) btn.classList.add('active');
  },

  generate() {
    const input = document.getElementById('forgeInput').value.trim();
    if (!input) {
      alert('Paste a stimulus first — a viral tweet, news headline, or cultural observation.');
      return;
    }

    const fw = FRAMEWORKS[this.currentFramework];
    const cat = CATEGORIES[this.currentCategory];

    // Select random kill shots (3 of them)
    const shuffled = [...fw.killShots].sort(() => Math.random() - 0.5);
    const selectedKillShots = shuffled.slice(0, 3);

    // Select random expansion
    const expansion = fw.expansions[Math.floor(Math.random() * fw.expansions.length)];

    // Select random counter-argument
    const counter = fw.counterArgs[Math.floor(Math.random() * fw.counterArgs.length)];

    // Select random signatures (4 of them)
    const sigShuffled = [...SIGNATURES].sort(() => Math.random() - 0.5);
    const selectedSigs = sigShuffled.slice(0, 4);

    // Render kill shots
    document.getElementById('killShots').innerHTML = selectedKillShots.map(ks =>
      `<div class="kill-shot-item" onclick="forge.insertKillShot(this)">${ks}</div>`
    ).join('');

    // Render expansion
    document.getElementById('expansion').innerHTML = `
      <p style="margin-bottom:8px;"><strong>Framework:</strong> ${fw.name}</p>
      <p style="margin-bottom:8px;"><strong>Lens:</strong> ${fw.lens}</p>
      <p style="margin-top:12px;">${expansion}</p>
    `;

    // Render counter-argument
    document.getElementById('counterArg').innerHTML = `<p>${counter}</p>`;

    // Render signatures
    document.getElementById('signatures').innerHTML = selectedSigs.map(sig =>
      `<div class="sig-item" onclick="forge.insertSignature(this)">${sig} 🇰🇪</div>`
    ).join('');

    // Update badge
    document.getElementById('outputType').textContent = `${cat.icon} ${cat.name.toUpperCase()}`;

    // Scroll to output
    document.getElementById('forgeOutput').scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  insertKillShot(el) {
    const draft = document.getElementById('draftArea');
    const currentText = draft.value;
    if (currentText.length === 0) {
      draft.value = el.textContent + '\n\n';
    } else {
      draft.value = el.textContent + '\n\n' + currentText;
    }
    this.updateDraftMeta();
    draft.focus();
  },

  insertSignature(el) {
    const draft = document.getElementById('draftArea');
    const currentText = draft.value.trimEnd();
    draft.value = currentText + '\n\n' + el.textContent;
    this.updateDraftMeta();
  },

  updateDraftMeta() {
    const text = document.getElementById('draftArea').value;
    const chars = text.length;
    const countEl = document.getElementById('charCount');
    const statusEl = document.getElementById('charStatus');

    countEl.textContent = `${chars} / 280`;

    if (chars === 0) {
      statusEl.textContent = '—';
      statusEl.style.color = 'var(--text-muted)';
    } else if (chars <= 280) {
      if (chars >= 180) {
        statusEl.textContent = '✓ OPTIMAL RANGE';
        statusEl.style.color = 'var(--accent-green)';
      } else if (chars >= 100) {
        statusEl.textContent = 'GOOD — add depth';
        statusEl.style.color = 'var(--accent-gold)';
      } else {
        statusEl.textContent = 'SHORT — expand';
        statusEl.style.color = 'var(--accent-gold)';
      }
    } else {
      statusEl.textContent = 'OVER LIMIT — use long-form or trim';
      statusEl.style.color = 'var(--accent-red)';
    }

    // Check for hedge violations
    const hedges = BANNED_PHRASES.filter(p => text.toLowerCase().includes(p.toLowerCase()));
    const warningsEl = document.getElementById('hedgeWarnings');
    if (hedges.length > 0) {
      warningsEl.innerHTML = hedges.map(h =>
        `<div class="hedge-warn">⚠ HEDGE DETECTED: "${h}" — The Sovereign Builder never hedges. Remove this.</div>`
      ).join('');
    } else {
      warningsEl.innerHTML = '';
    }
  },

  copyDraft() {
    const text = document.getElementById('draftArea').value;
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.querySelector('.draft-actions .btn:first-child');
      btn.textContent = '✓ Copied!';
      setTimeout(() => { btn.textContent = '📋 Copy'; }, 1500);
    });
  },

  scoreDraft() {
    const text = document.getElementById('draftArea').value.trim();
    if (!text) return;
    // Navigate to scorer page and populate
    document.getElementById('scorerInput').value = text;
    app.navigateTo('scorer');
    setTimeout(() => scorer.analyze(), 100);
  },

  generateReply() {
    const target = document.getElementById('replyTarget').value.trim();
    if (!target) {
      alert('Paste the tweet you want to reply to.');
      return;
    }

    const age = document.getElementById('tweetAge').value;
    let timingNote = '';
    if (age === 'fresh') timingNote = '⚡ OPTIMAL WINDOW — Post immediately for maximum Phoenix amplification';
    else if (age === 'warm') timingNote = '⏰ Still viable — reduced but significant amplification potential';
    else timingNote = '⚠ Late window — lower Phoenix boost but still worth it for quality';

    // Generate 3 reply variations using different frameworks
    const fwKeys = Object.keys(FRAMEWORKS);
    const replies = [];

    for (let i = 0; i < 3; i++) {
      const fw = FRAMEWORKS[fwKeys[i % fwKeys.length]];
      const killShot = fw.killShots[Math.floor(Math.random() * fw.killShots.length)];
      const sig = SIGNATURES[Math.floor(Math.random() * SIGNATURES.length)];

      // Build reply blueprint
      replies.push({
        framework: fw.name,
        opener: killShot,
        signature: sig + ' 🇰🇪',
        variation: i + 1
      });
    }

    const outputEl = document.getElementById('replyOutput');
    outputEl.innerHTML = `
      <div style="padding:12px 16px;background:${age === 'fresh' ? 'rgba(0,107,63,0.15)' : 'rgba(240,192,64,0.1)'};border-radius:8px;margin-bottom:16px;">
        <p style="font-size:0.85rem;font-weight:600;color:${age === 'fresh' ? 'var(--accent-green)' : 'var(--accent-gold)'};">${timingNote}</p>
      </div>
      ${replies.map(r => `
        <div class="reply-card">
          <div class="reply-card-header">
            <span class="badge">VARIATION ${r.variation}</span>
            <span style="font-size:0.75rem;color:var(--text-muted);">${r.framework}</span>
          </div>
          <div class="reply-card-body">${r.opener}

${r.signature}</div>
          <div class="reply-card-actions">
            <button class="btn btn-sm" onclick="navigator.clipboard.writeText(this.closest('.reply-card').querySelector('.reply-card-body').textContent.trim())">📋 Copy</button>
            <button class="btn btn-sm" onclick="forge.scoreReply(this)">◎ Score</button>
          </div>
        </div>
      `).join('')}
      <div style="margin-top:16px;padding:14px;background:var(--bg-card);border:1px solid var(--border);border-radius:8px;">
        <p style="font-size:0.8rem;color:var(--text-muted);">
          <strong>💡 Pro Tips:</strong> Use the kill shot as your opener, then add 1-2 sentences of structural expansion that relates to the original tweet. 
          Keep the reply standalone — it should read as a truth even without context. End with your signature.
        </p>
      </div>
    `;
  },

  scoreReply(btn) {
    const text = btn.closest('.reply-card').querySelector('.reply-card-body').textContent.trim();
    document.getElementById('scorerInput').value = text;
    app.navigateTo('scorer');
    setTimeout(() => scorer.analyze(), 100);
  }
};
