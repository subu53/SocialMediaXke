// ===== XACCELERATOR SCORER =====
const scorer = {
  analyze() {
    const text = document.getElementById('scorerInput').value.trim();
    if (!text) return;

    const scores = this.scoreContent(text);
    this.renderResults(scores, text);
  },

  scoreContent(text) {
    const words = text.split(/\s+/).length;
    const chars = text.length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
    const lines = text.split('\n').filter(l => l.trim()).length;
    const hasLink = /https?:\/\//.test(text);
    const hasHashtag = /#\w+/.test(text);
    const hashtagCount = (text.match(/#\w+/g) || []).length;
    const hasEmoji = /[\u{1F600}-\u{1F9FF}]/u.test(text);
    const hasKenyaFlag = text.includes('🇰🇪');
    const endsWithDirective = /[.!]\s*🇰🇪\s*$/.test(text);
    const hedges = BANNED_PHRASES.filter(p => text.toLowerCase().includes(p.toLowerCase()));
    const questionCount = (text.match(/\?/g) || []).length;
    const avgWordsPerLine = words / Math.max(lines, 1);

    // 1. Dwell Potential (longer content = more dwell time)
    let dwell = 0;
    if (chars >= 150 && chars <= 500) dwell = 85;
    else if (chars >= 100 && chars < 150) dwell = 65;
    else if (chars > 500) dwell = 70;
    else dwell = 40;
    if (lines >= 4) dwell += 10;
    if (avgWordsPerLine <= 12) dwell += 5; // visual gravity bonus

    // 2. Reply Bait (does it provoke discussion?)
    let replyBait = 50;
    if (questionCount > 0) replyBait += 15;
    if (text.includes('?') && !text.endsWith('?')) replyBait += 10; // question mid-text
    if (hedges.length === 0) replyBait += 15; // confident = provocative
    if (sentences >= 3) replyBait += 10;

    // 3. Bookmark Value (reference-worthy?)
    let bookmark = 40;
    if (chars >= 200) bookmark += 15;
    if (lines >= 3) bookmark += 10;
    if (words >= 30) bookmark += 10;
    if (text.includes(':') || text.includes('—') || text.includes('→')) bookmark += 10; // structural markers
    if (endsWithDirective) bookmark += 15;

    // 4. Quote Potential (shareable standalone truth?)
    let quotePot = 50;
    const firstSentence = text.split(/[.!?]/)[0] || '';
    if (firstSentence.split(/\s+/).length <= 15 && firstSentence.length > 20) quotePot += 20; // kill shot opener
    if (hedges.length === 0) quotePot += 10;
    if (hasKenyaFlag) quotePot += 5;

    // 5. Repost Signal (mass-shareable?)
    let repost = 45;
    if (chars >= 100 && chars <= 280) repost += 15; // sweet spot
    if (hedges.length === 0) repost += 10;
    if (endsWithDirective) repost += 10;
    if (firstSentence.split(/\s+/).length <= 12) repost += 10;

    // 6. Negative Risk (probability of blocks/mutes)
    let negRisk = 15; // start low
    if (text.toLowerCase().includes('idiot') || text.toLowerCase().includes('stupid')) negRisk += 30;
    if (text.includes('!!')) negRisk += 10;
    if (text.toUpperCase() === text && text.length > 20) negRisk += 25; // all caps
    if (hedges.length > 0) negRisk -= 5; // hedging actually reduces neg risk

    // 7. Link Penalty
    let linkPenalty = 0;
    if (hasLink) linkPenalty = 75; // severe

    // 8. Niche Consistency
    let niche = 60;
    const nicheKeywords = ['build', 'own', 'system', 'code', 'teach', 'chess', 'sovereign', 'africa', 'kenya', 'architect', 'structure', 'math', 'equity', 'rent', 'landlord', 'tenant', 'extract', 'matrix', 'operate', 'design', 'children', 'think', 'create'];
    const lowerText = text.toLowerCase();
    nicheKeywords.forEach(kw => { if (lowerText.includes(kw)) niche += 4; });
    niche = Math.min(niche, 100);

    // Clamp all scores
    const clamp = v => Math.max(0, Math.min(100, Math.round(v)));

    return {
      dwell: clamp(dwell),
      replyBait: clamp(replyBait),
      bookmark: clamp(bookmark),
      quotePotential: clamp(quotePot),
      repostSignal: clamp(repost),
      negativeRisk: clamp(negRisk),
      linkPenalty: clamp(linkPenalty),
      nicheConsistency: clamp(niche),
      hedgesFound: hedges,
      stats: { words, chars, sentences, lines, hasLink, hashtagCount }
    };
  },

  renderResults(scores, text) {
    const positives = [scores.dwell, scores.replyBait, scores.bookmark, scores.quotePotential, scores.repostSignal, scores.nicheConsistency];
    const avgPositive = positives.reduce((a, b) => a + b, 0) / positives.length;
    const penalties = (scores.negativeRisk * 0.5) + (scores.linkPenalty * 0.8);
    const overall = Math.max(0, Math.min(100, Math.round(avgPositive - penalties)));

    let grade, gradeColor;
    if (overall >= 80) { grade = 'LETHAL STRIKE'; gradeColor = 'var(--accent-green)'; }
    else if (overall >= 65) { grade = 'STRONG OUTPUT'; gradeColor = 'var(--accent-gold)'; }
    else if (overall >= 45) { grade = 'NEEDS FORGING'; gradeColor = 'var(--accent-gold)'; }
    else { grade = 'WEAK — REBUILD'; gradeColor = 'var(--accent-red)'; }

    const dims = [
      { label: 'Dwell Potential', val: scores.dwell, color: 'fill-green' },
      { label: 'Reply Bait', val: scores.replyBait, color: 'fill-gold' },
      { label: 'Bookmark Value', val: scores.bookmark, color: 'fill-blue' },
      { label: 'Quote Potential', val: scores.quotePotential, color: 'fill-gold' },
      { label: 'Repost Signal', val: scores.repostSignal, color: 'fill-green' },
      { label: 'Niche Match', val: scores.nicheConsistency, color: 'fill-blue' },
      { label: 'Negative Risk', val: scores.negativeRisk, color: 'fill-red' },
      { label: 'Link Penalty', val: scores.linkPenalty, color: 'fill-red' },
    ];

    let hedgeHtml = '';
    if (scores.hedgesFound.length > 0) {
      hedgeHtml = `<div style="margin-top:16px;padding:14px;background:rgba(200,16,46,0.1);border:1px solid rgba(200,16,46,0.3);border-radius:8px;">
        <strong style="color:var(--accent-red);">⚠ HEDGE VIOLATIONS:</strong>
        <p style="margin-top:6px;font-size:0.85rem;color:var(--accent-red);">${scores.hedgesFound.map(h => `"${h}"`).join(', ')}</p>
        <p style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">The Sovereign Builder never hedges. Remove these phrases.</p>
      </div>`;
    }

    let linkHtml = '';
    if (scores.stats.hasLink) {
      linkHtml = `<div style="margin-top:12px;padding:14px;background:rgba(200,16,46,0.1);border:1px solid rgba(200,16,46,0.3);border-radius:8px;">
        <strong style="color:var(--accent-red);">⚠ LINK DETECTED:</strong>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-top:4px;">External links reduce reach by 30-50%. Move the link to your first reply instead.</p>
      </div>`;
    }

    document.getElementById('scorerResults').innerHTML = `
      <div class="score-overall">
        <div class="score-number" style="color:${gradeColor}">${overall}</div>
        <div class="score-label">XACCELERATOR SCORE</div>
        <div class="score-grade" style="color:${gradeColor}">${grade}</div>
      </div>
      <div class="score-dimensions">
        ${dims.map(d => `
          <div class="score-dim">
            <span class="score-dim-label">${d.label}</span>
            <div class="score-dim-bar"><div class="score-dim-fill ${d.color}" style="width:${d.val}%"></div></div>
            <span class="score-dim-val" style="color:${d.val > 60 ? 'var(--accent-green)' : d.val > 35 ? 'var(--accent-gold)' : 'var(--accent-red)'}">${d.val}</span>
          </div>
        `).join('')}
      </div>
      ${hedgeHtml}${linkHtml}
      <div style="margin-top:16px;padding:14px;background:var(--bg-input);border-radius:8px;">
        <p style="font-size:0.8rem;color:var(--text-muted);">
          ${scores.stats.chars} chars • ${scores.stats.words} words • ${scores.stats.sentences} sentences • ${scores.stats.lines} lines
          ${scores.stats.hashtagCount > 0 ? ` • ${scores.stats.hashtagCount} hashtag${scores.stats.hashtagCount > 1 ? 's' : ''}` : ''}
        </p>
      </div>
    `;
  }
};
