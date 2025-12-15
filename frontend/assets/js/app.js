/* ---------- Minimal JS logic (unchanged functionality) ---------- */
const $ = (id) => document.getElementById(id);

const CRITERIA_LABELS = {
  awards:"Major Awards / Prizes",
  press:"Major Media Coverage",
  contributions:"Original Contributions (Patents / High-impact Work)",
  judging:"Judging / Peer Review",
  critical_role:"Critical Role at Distinguished Org",
  high_salary:"High Salary (≥ 90th percentile)",
  memberships:"Selective Memberships",
  authorship:"Authorship / Publications",
  advanced_degree:"Advanced Degree",
  national_importance:"Endeavor of National Importance",
  well_positioned:"Well-positioned to Advance Endeavor",
  record_of_success:"Record of Success",
  degree_match:"Degree Matches Role",
  specialty_role:"Specialty Occupation Role",
  employer_ready:"Employer Will Sponsor"
};

function readProfile(){
  const n = (id) => Math.max(0, Number($(id).value || 0));
  const bool = (id) => ($(id).value === 'yes');
  return {
    optStart: $("optStart").value || "",
    optEnd: $("optEnd").value || "",
    stemEligible: bool("stemEligible"),
    hasMastersOrPhD: bool("hasMastersOrPhD"),
    papers: n("papers"),
    citations: n("citations"),
    patents: n("patents"),
    intlAwards: n("intlAwards"),
    natAwards: n("natAwards"),
    majorMedia: n("majorMedia"),
    peerReview: n("peerReview"),
    selectiveMemberships: n("selectiveMemberships"),
    leadRoles: n("leadRoles"),
    companyRep: $("companyRep").value,
    salaryPercentile: Math.min(100, Math.max(0, Number($("salaryPercentile").value || 0))),
    endeavorImpact: Number($("endeavorImpact").value || 0),
    recommendationLetters: n("recommendationLetters"),
    teamLeadLetters: n("teamLeadLetters"),
    grants: n("grants"),
    degreeMajorMatch: bool("degreeMajorMatch"),
    roleIsSpecialty: bool("roleIsSpecialty"),
    employerSponsorship: bool("employerSponsorship")
  };
}

const RULES = {
  O1A: {
    label: "O-1A · Extraordinary Ability",
    minMet: 3,
    criteria: {
      awards: p => p.intlAwards>=1 || p.natAwards>=2,
      press: p => p.majorMedia>=2,
      contributions: p => p.patents>=1 || (p.papers>=3 && p.citations>=30),
      judging: p => p.peerReview>=2,
      critical_role: p => p.leadRoles>=1 && ["national","international"].includes(p.companyRep),
      high_salary: p => p.salaryPercentile>=90,
      memberships: p => p.selectiveMemberships>=1,
      authorship: p => p.papers>=3
    }
  },
  EB1A: {
    label: "EB-1A · Extraordinary Ability (Immigrant)",
    minMet: 3,
    criteria: {
      awards: p => p.intlAwards>=1 || p.natAwards>=2,
      press: p => p.majorMedia>=3,
      contributions: p => p.patents>=1 || (p.papers>=4 && p.citations>=60),
      judging: p => p.peerReview>=3,
      critical_role: p => p.leadRoles>=1 && ["national","international"].includes(p.companyRep),
      high_salary: p => p.salaryPercentile>=90,
      memberships: p => p.selectiveMemberships>=1,
      authorship: p => p.papers>=4
    }
  },
  EB2NIW: {
    label: "EB-2 NIW · National Interest Waiver",
    minMet: 3,
    criteria: {
      advanced_degree: p => p.hasMastersOrPhD,
      national_importance: p => p.endeavorImpact>=2,
      well_positioned: p => p.recommendationLetters>=3 || p.grants>=1 || p.teamLeadLetters>=1,
      record_of_success: p => (p.papers + p.patents + p.majorMedia)>=3
    }
  },
  H1B: {
    label: "H-1B · Specialty Occupation",
    minMet: 3,
    criteria: {
      degree_match: p => p.degreeMajorMatch,
      specialty_role: p => p.roleIsSpecialty,
      employer_ready: p => p.employerSponsorship
    }
  }
};

function strengthFrom(met, minMet){
  if (met >= minMet) return "Strong";
  if (met === minMet - 1) return "Developing";
  return "Early";
}
function pillClassFor(str){
  if (str === "Strong") return "pill success";
  if (str === "Developing") return "pill warn";
  return "pill error";
}

function renderTrack(key, profile){
  const track = RULES[key];
  let met = 0, missing = 0;
  const statuses = {};
  for (const [code, fn] of Object.entries(track.criteria)){
    const ok = !!fn(profile);
    statuses[code] = ok ? "met" : "missing";
    ok ? met++ : missing++;
  }
  const s = strengthFrom(met, track.minMet);
  const pill = $("pill-"+key);
  pill.textContent = s;
  pill.className = pillClassFor(s);

  const list = $("list-"+key);
  list.innerHTML = "";
  for (const code of Object.keys(track.criteria)){
    const item = document.createElement("div");
    item.className = "criteria-item";
    const name = document.createElement("span");
    name.style.fontSize = "14px";
    name.textContent = CRITERIA_LABELS[code] || code;

    const badge = document.createElement("span");
    badge.className = "pill " + (statuses[code]==="met" ? "success" : "error");
    badge.textContent = statuses[code]==="met" ? "Met" : "Missing";

    item.appendChild(name);
    item.appendChild(badge);
    list.appendChild(item);
  }
  $("counts-"+key).textContent = `${met} met · ${missing} missing`;
}

function evaluateAll(){
  const profile = readProfile();
  renderTrack("O1A", profile);
  renderTrack("EB1A", profile);
  renderTrack("EB2NIW", profile);
  renderTrack("H1B", profile);
  return profile;
}

function getRuleBasedEvaluation(){
  const profile = readProfile();
  const tracks = {};
  for (const k of Object.keys(RULES)){
    const t = RULES[k];
    let met = 0, statuses = {};
    for (const [code, fn] of Object.entries(t.criteria)){
      const ok = !!fn(profile);
      statuses[code] = ok ? "met" : "missing";
      if (ok) met++;
    }
    tracks[k] = {
      label: t.label,
      minMet: t.minMet,
      strength: strengthFrom(met, t.minMet),
      met,
      missing: Object.keys(t.criteria).length - met,
      statuses
    };
  }
  return { profile, tracks };
}

function loadDemo(){
  $("hasMastersOrPhD").value = "yes";
  $("optStart").value = "2025-07-01";
  $("optEnd").value = "2026-06-30";
  $("stemEligible").value = "yes";

  $("papers").value = 4;
  $("citations").value = 85;
  $("patents").value = 1;
  $("intlAwards").value = 0;
  $("natAwards").value = 2;
  $("majorMedia").value = 2;
  $("peerReview").value = 2;
  $("selectiveMemberships").value = 1;

  $("leadRoles").value = 1;
  $("companyRep").value = "international";
  $("salaryPercentile").value = 92;

  $("endeavorImpact").value = 2;
  $("recommendationLetters").value = 3;
  $("teamLeadLetters").value = 1;
  $("grants").value = 0;

  $("degreeMajorMatch").value = "yes";
  $("roleIsSpecialty").value = "yes";
  $("employerSponsorship").value = "yes";
  evaluateAll();
}
function resetAll(){
  document.getElementById("form").reset();
  $("degreeMajorMatch").value = "yes";
  $("roleIsSpecialty").value = "yes";
  $("companyRep").value = "regional";
  $("endeavorImpact").value = 1;
  $("salaryPercentile").value = 50;
  evaluateAll();
}
function exportBrief(){
  const profile = evaluateAll();
  const tracks = {};
  for (const k of Object.keys(RULES)){
    const t = RULES[k];
    let met = 0, statuses = {};
    for (const [code, fn] of Object.entries(t.criteria)){
      const ok = !!fn(profile);
      statuses[code] = ok ? "met" : "missing";
      if (ok) met++;
    }
    tracks[k] = {
      label: t.label,
      minMet: t.minMet,
      strength: strengthFrom(met, t.minMet),
      statuses
    };
  }
  const payload = {
    profile,
    evaluation: tracks,
    generatedAt: new Date().toISOString(),
    disclaimer: "Educational tool only; not legal advice."
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type: "application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `visabridge_brief_${Date.now()}.json`; a.click();
  URL.revokeObjectURL(url);
}

/* Wire up events (including NEW header buttons) */
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("form").addEventListener("input", evaluateAll);
  document.getElementById("form").addEventListener("change", evaluateAll);

  const hook = (id, fn) => { const el = $(id); if (el) el.addEventListener("click", fn); };

  // Hero & sidebar
  hook("loadDemoBtn2", loadDemo);
  hook("loadDemoBtn3", loadDemo);
  hook("resetBtn", resetAll);
  hook("resetBtn2", resetAll);

  // Header (new)
  hook("loadDemoBtnHeader", loadDemo);
  hook("resetBtnHeader", resetAll);

  // Export
  hook("exportBtn2", exportBrief);

  // Get Started behavior (used by hero + header)
  const getStarted = () => {
    document.getElementById("optStart").focus();
    evaluateAll();
    document.getElementById("form").scrollIntoView({behavior:"smooth", block:"start"});
  };
  hook("getStartedBtn", getStarted);
  hook("getStartedBtnHeader", getStarted);

  evaluateAll();
});

