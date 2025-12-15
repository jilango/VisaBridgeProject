// UI Handler for AI results rendering
const $ = (id) => document.getElementById(id);

function renderAIAnalysis(results) {
  const container = $("ai-results");
  if (!container) return;

  container.style.display = "block";
  container.innerHTML = "";

  if (!results.recommendations || results.recommendations.length === 0) {
    container.innerHTML = '<div class="muted">No recommendations available.</div>';
    return;
  }

  // Sort by probability descending
  const sorted = [...results.recommendations].sort((a, b) => b.probability - a.probability);

  sorted.forEach(rec => {
    const card = document.createElement("div");
    card.className = "criteria-item";
    card.style.marginBottom = "12px";

    const left = document.createElement("div");
    left.style.display = "flex";
    left.style.flexDirection = "column";
    left.style.gap = "8px";

    const title = document.createElement("strong");
    title.textContent = rec.visa;
    title.style.fontSize = "14px";
    title.style.color = "#f1f4ff";

    const rationale = document.createElement("div");
    rationale.textContent = rec.rationale || "";
    rationale.style.fontSize = "13px";
    rationale.style.color = "var(--muted)";
    rationale.style.lineHeight = "1.5";

    if (rec.strengths && rec.strengths.length > 0) {
      const strengthsDiv = document.createElement("div");
      strengthsDiv.style.marginTop = "8px";
      strengthsDiv.innerHTML = `<strong style="font-size:12px;color:#34d399">Strengths:</strong> ${rec.strengths.join(", ")}`;
      left.appendChild(strengthsDiv);
    }

    if (rec.gaps && rec.gaps.length > 0) {
      const gapsDiv = document.createElement("div");
      gapsDiv.style.marginTop = "4px";
      gapsDiv.innerHTML = `<strong style="font-size:12px;color:#ef4444">Gaps:</strong> ${rec.gaps.join(", ")}`;
      left.appendChild(gapsDiv);
    }

    left.appendChild(title);
    left.appendChild(rationale);

    const right = document.createElement("div");
    right.style.display = "flex";
    right.style.alignItems = "center";
    right.style.gap = "8px";

    const prob = document.createElement("span");
    prob.className = "ai-probability";
    prob.textContent = `${rec.probability}%`;

    const badge = document.createElement("span");
    if (rec.probability >= 70) {
      badge.className = "pill success";
    } else if (rec.probability >= 40) {
      badge.className = "pill warn";
    } else {
      badge.className = "pill error";
    }
    badge.textContent = rec.probability >= 70 ? "Strong" : rec.probability >= 40 ? "Moderate" : "Low";

    right.appendChild(prob);
    right.appendChild(badge);

    card.appendChild(left);
    card.appendChild(right);
    container.appendChild(card);
  });

  // Show primary recommendation if available
  if (results.primaryRecommendation) {
    const primary = sorted.find(r => r.visa === results.primaryRecommendation);
    if (primary) {
      const primaryDiv = document.createElement("div");
      primaryDiv.style.marginTop = "16px";
      primaryDiv.style.padding = "12px";
      primaryDiv.style.background = "linear-gradient(180deg,#0e1628,#0a1222)";
      primaryDiv.style.border = "1px solid var(--brand)";
      primaryDiv.style.borderRadius = "12px";
      primaryDiv.innerHTML = `
        <div style="font-size:12px;color:#bfc9ff;font-weight:900;margin-bottom:6px">PRIMARY RECOMMENDATION</div>
        <div style="font-size:16px;font-weight:900;color:#f1f4ff;margin-bottom:4px">${primary.visa}</div>
        <div style="font-size:24px;font-weight:900;color:var(--brand)">${primary.probability}% Probability</div>
      `;
      container.appendChild(primaryDiv);
    }
  }
}

function renderPersonalizedReasoning(text) {
  const container = $("reasoning-content");
  if (!container) return;

  container.innerHTML = `<div style="color:var(--ink);line-height:1.6;font-size:14px;white-space:pre-wrap">${text}</div>`;
  
  // Auto-expand the details element
  const details = $("ai-reasoning-card");
  if (details && !details.open) {
    details.open = true;
  }
}

function renderLawyerSummary(text) {
  const container = $("lawyer-summary-content");
  if (!container) return;

  // Format as memo with sections
  const formatted = text.split(/\n+/).map(line => {
    if (line.match(/^\d+\./)) {
      return `<h3 style="font-size:14px;font-weight:900;color:#bfc9ff;margin-top:16px;margin-bottom:8px">${line}</h3>`;
    }
    if (line.match(/^[A-Z][A-Z\s]+:/)) {
      return `<h4 style="font-size:13px;font-weight:800;color:#dfe6ff;margin-top:12px;margin-bottom:6px">${line}</h4>`;
    }
    return `<p style="color:var(--ink);line-height:1.6;font-size:13px;margin-bottom:8px">${line}</p>`;
  }).join("");

  container.innerHTML = `<div style="color:var(--ink);line-height:1.6">${formatted}</div>`;
  
  // Auto-expand the details element
  const details = $("lawyer-summary-card");
  if (details && !details.open) {
    details.open = true;
  }
}

function showLoading(elementId) {
  const el = $(elementId);
  if (!el) return;
  el.disabled = true;
  el.innerHTML = '<span class="loading"></span> Analyzing...';
}

function hideLoading(elementId, originalText) {
  const el = $(elementId);
  if (!el) return;
  el.disabled = false;
  el.textContent = originalText;
}

function showError(message) {
  const container = $("ai-results");
  if (!container) return;
  container.style.display = "block";
  container.innerHTML = `<div class="pill error" style="padding:12px">${message}</div>`;
}

