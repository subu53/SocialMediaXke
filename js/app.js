// ===== CORE APPLICATION =====
const app = {
  state: {
    postsToday: 0,
    repliesToday: 0,
    engagementsToday: 0,
    postTarget: 5,
    replyTarget: 20,
    missionStart: null,
    missionDuration: 60,
    currentImpressions: 276532
  },

  init() {
    this.loadState();
    this.setupNavigation();
    this.updateCountdown();
    this.updateTrackerRings();
    forge.init();

    // Set default mission start to today if not set
    if (!this.state.missionStart) {
      this.state.missionStart = new Date().toISOString().split('T')[0];
      this.saveState();
    }
    document.getElementById('missionStart').value = this.state.missionStart;
    document.getElementById('missionDuration').value = this.state.missionDuration;
    document.getElementById('weeklyImpressions').value = this.state.currentImpressions;
  },

  // ===== NAVIGATION =====
  setupNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        this.navigateTo(link.dataset.page);
      });
    });
  },

  navigateTo(page) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    const navBtn = document.querySelector(`.nav-link[data-page="${page}"]`);
    const pageEl = document.getElementById(`page-${page}`);

    if (navBtn) navBtn.classList.add('active');
    if (pageEl) pageEl.classList.add('active');

    // Scroll to top
    document.getElementById('mainContent').scrollTop = 0;
  },

  // ===== STATE MANAGEMENT =====
  loadState() {
    const saved = localStorage.getItem('sovereign_builder_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Check if it's a new day — reset daily counters
        const today = new Date().toDateString();
        if (parsed.lastDate !== today) {
          parsed.postsToday = 0;
          parsed.repliesToday = 0;
          parsed.engagementsToday = 0;
          parsed.lastDate = today;
        }
        Object.assign(this.state, parsed);
      } catch (e) { /* use defaults */ }
    }
  },

  saveState() {
    this.state.lastDate = new Date().toDateString();
    localStorage.setItem('sovereign_builder_state', JSON.stringify(this.state));
  },

  // ===== COUNTDOWN =====
  updateCountdown() {
    if (!this.state.missionStart) return;

    const start = new Date(this.state.missionStart);
    const end = new Date(start);
    end.setDate(end.getDate() + this.state.missionDuration);
    const now = new Date();
    const remaining = Math.max(0, Math.ceil((end - now) / (1000 * 60 * 60 * 24)));
    const elapsed = this.state.missionDuration - remaining;
    const progress = Math.min(100, (elapsed / this.state.missionDuration) * 100);

    document.getElementById('countdownDays').textContent = remaining;
    document.getElementById('countdownFill').style.width = progress + '%';
  },

  // ===== TRACKER RINGS =====
  updateTrackerRings() {
    const postPct = Math.min(1, this.state.postsToday / this.state.postTarget);
    const replyPct = Math.min(1, this.state.repliesToday / this.state.replyTarget);

    // Ring circumference = 2 * PI * 45 ≈ 283
    const circ = 283;
    document.getElementById('postsRingFill').style.strokeDashoffset = circ - (circ * postPct);
    document.getElementById('repliesRingFill').style.strokeDashoffset = circ - (circ * replyPct);
    document.getElementById('engagementsRingFill').style.strokeDashoffset = circ - (circ * Math.min(1, this.state.engagementsToday / 100));

    document.getElementById('postsCount').textContent = `${this.state.postsToday}/${this.state.postTarget}`;
    document.getElementById('repliesCount').textContent = `${this.state.repliesToday}/${this.state.replyTarget}`;
    document.getElementById('engagementsCount').textContent = this.state.engagementsToday;
  },

  incrementPost() {
    this.state.postsToday++;
    this.saveState();
    this.updateTrackerRings();
  },

  incrementReply() {
    this.state.repliesToday++;
    this.saveState();
    this.updateTrackerRings();
  },

  resetDaily() {
    this.state.postsToday = 0;
    this.state.repliesToday = 0;
    this.state.engagementsToday = 0;
    this.saveState();
    this.updateTrackerRings();
  },

  // ===== SETTINGS =====
  saveApiKeys() {
    const bearer = document.getElementById('bearerToken').value;
    const apiKey = document.getElementById('apiKey').value;
    const apiSecret = document.getElementById('apiKeySecret').value;

    localStorage.setItem('sb_bearer', bearer);
    localStorage.setItem('sb_apiKey', apiKey);
    localStorage.setItem('sb_apiSecret', apiSecret);
    alert('API credentials saved to local browser storage.');
  },

  saveMission() {
    this.state.missionStart = document.getElementById('missionStart').value;
    this.state.missionDuration = parseInt(document.getElementById('missionDuration').value) || 60;
    this.saveState();
    this.updateCountdown();
    alert('Mission timeline updated.');
  },

  saveAnalytics() {
    this.state.currentImpressions = parseInt(document.getElementById('weeklyImpressions').value) || 0;
    this.saveState();
    document.getElementById('currentImpressions').textContent = this.state.currentImpressions.toLocaleString();
    alert('Analytics updated.');
  },

  // ===== TARGET ACCOUNTS =====
  addTarget() {
    const handle = document.getElementById('newTargetHandle').value.trim();
    const niche = document.getElementById('newTargetNiche').value.trim();
    if (!handle) return;

    const list = document.getElementById('targetsList');
    const card = document.createElement('div');
    card.className = 'target-card';
    card.innerHTML = `
      <div class="target-header">
        <span class="target-handle">${handle.startsWith('@') ? handle : '@' + handle}</span>
        <span class="target-badge">${niche || 'General'}</span>
      </div>
      <div class="target-stats">Added manually • Monitor engagement</div>
    `;
    list.appendChild(card);

    // Save to localStorage
    const targets = JSON.parse(localStorage.getItem('sb_targets') || '[]');
    targets.push({ handle, niche });
    localStorage.setItem('sb_targets', JSON.stringify(targets));

    document.getElementById('newTargetHandle').value = '';
    document.getElementById('newTargetNiche').value = '';
  }
};

// ===== BOOT =====
document.addEventListener('DOMContentLoaded', () => {
  app.init();

  // Load saved targets
  const targets = JSON.parse(localStorage.getItem('sb_targets') || '[]');
  targets.forEach(t => {
    const list = document.getElementById('targetsList');
    const card = document.createElement('div');
    card.className = 'target-card';
    card.innerHTML = `
      <div class="target-header">
        <span class="target-handle">${t.handle.startsWith('@') ? t.handle : '@' + t.handle}</span>
        <span class="target-badge">${t.niche || 'General'}</span>
      </div>
      <div class="target-stats">Added manually • Monitor engagement</div>
    `;
    list.appendChild(card);
  });
});
