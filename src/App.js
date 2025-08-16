import React, { useEffect, useMemo, useState } from "react";

/**
 * Rule-Based Visa Readiness
 * F-1 OPT → O-1A / EB-1A / EB-2 NIW / H-1B
 * - Clean, trustworthy UI (legal-tech feel)
 * - Accessible form and focus styles
 * - Sticky summary sidebar + export/reset/demo
 * - No external libraries (pure React + JS + injected CSS)
 */

export default function App() {
  // ---------------------------
  // Inject minimal CSS (design system)
  // ---------------------------
  useEffect(() => {
    const css = `
      :root{
        --bg:#f7f9fc;
        --panel:#ffffff;
        --ink:#0f172a;
        --muted:#5b6b82;
        --border:#e5e9f2;
        --brand:#1e3a8a; /* navy */
        --brand-600:#2747a8;
        --brand-50:#eef2ff;
        --success:#0f766e;
        --warn:#b45309;
        --error:#b91c1c;
        --radius:14px;
        --shadow:0 4px 18px rgba(2,18,46,0.06);
      }
      * { box-sizing: border-box; }
      html, body, #root { height: 100%; }
      body {
        margin: 0;
        font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji","Segoe UI Emoji";
        color: var(--ink);
        background: var(--bg);
      }
      a { color: var(--brand); text-decoration: none; }
      a:focus, button:focus, input:focus, select:focus, textarea:focus {
        outline: 3px solid rgba(59,130,246,.4);
        outline-offset: 2px;
      }
      .container {
        max-width: 1180px;
        margin: 0 auto;
        padding: 24px;
      }
      header.app {
        position: sticky; top: 0; z-index: 10;
        background: linear-gradient(180deg, #ffffff, rgba(255,255,255,0.75));
        backdrop-filter: blur(6px);
        border-bottom: 1px solid var(--border);
      }
      .app-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 24px; }
      .brand { display:flex; align-items:center; gap:12px; }
      .brand-badge {
        width: 36px; height: 36px; border-radius: 10px; 
        background: radial-gradient(120% 120% at 20% 20%, #3b82f6 0%, #1e3a8a 60%, #0b1020 100%);
        box-shadow: inset 0 0 0 1px rgba(255,255,255,.15);
      }
      h1 { font-size: 20px; margin: 0; }
      .muted { color: var(--muted); font-size: 13px; }
      main.grid {
        display: grid; gap: 24px; padding-top: 16px;
        grid-template-columns: 1.75fr 1fr;
      }
      main.grid {
        align-items: start; /* prevents left column from stretching to right column height */
      }
      
      .panel {
        align-self: start; /* ensures each panel sizes to its own content */
      }
      @media (max-width: 960px) { main.grid { grid-template-columns: 1fr; } }
      .panel {
        background: var(--panel);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        box-shadow: var(--shadow);
      }
      .panel .content { padding: 20px; }
      .section + .section { margin-top: 18px; }
      .section h2 {
        font-size: 16px; margin: 0 0 8px 0;
      }
      .section p.desc { margin: 0 0 12px 0; color: var(--muted); font-size: 13px; }
      .fields { display: grid; gap: 12px; }
      .field { display: grid; gap: 6px; }
      .field label { font-size: 14px; font-weight: 600; }
      .hint { font-size: 12px; color: var(--muted); }
      .row-2 { display:grid; gap:12px; grid-template-columns: 1fr 1fr; }
      @media (max-width: 720px){ .row-2 { grid-template-columns: 1fr; } }
      input[type="number"], input[type="text"], input[type="date"], select, textarea {
        border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; font-size: 14px; width: 100%;
        background: #fff;
      }
      input[type="checkbox"] { transform: scale(1.1); }
      .toolbar { display:flex; gap:10px; flex-wrap: wrap; }
      .btn {
        appearance:none; border:1px solid var(--border); background:#fff; color:var(--ink);
        border-radius: 10px; padding: 10px 14px; font-weight: 600; cursor:pointer;
      }
      .btn.primary { background: var(--brand); color:#fff; border-color: var(--brand); }
      .btn.primary:hover { background: var(--brand-600); }
      .btn.ghost { background: #fff; }
      .summary { position: sticky; top: 92px; }
      .pill { display:inline-flex; align-items:center; gap:8px; padding:6px 10px; border-radius:999px; font-size:12px; border:1px solid var(--border); }
      .pill.success{ background:#ecfdf5; color:var(--success); border-color:#a7f3d0;}
      .pill.warn{ background:#fffbeb; color:var(--warn); border-color:#fde68a;}
      .pill.error{ background:#fef2f2; color:var(--error); border-color:#fecaca;}
      .criteria-list{ display:grid; gap:8px; }
      .criteria-item{ display:flex; align-items:center; justify-content:space-between; gap:12px; border:1px solid var(--border); border-radius:10px; padding:8px 12px; }
      footer.app { padding: 16px 24px; text-align:center; color: var(--muted); font-size: 12px; }
      .disclaimer {
        background: #fff1f2; color: #7f1d1d; border: 1px solid #fecaca; border-radius: 10px; padding: 12px;
        font-size: 13px;
      }
    `;
    const style = document.createElement("style");
    style.setAttribute("data-app-style", "pathwayplanner");
    style.innerHTML = css;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // ---------------------------
  // Rules & Thresholds
  // ---------------------------
  const RULES = {
    O1A: {
      label: "O-1A · Extraordinary Ability",
      explain: "Meet 3+ criteria with strong evidence.",
      criteria: {
        awards: (p) => p.intlAwards >= 1 || p.natAwards >= 2,
        press: (p) => p.majorMedia >= 2,
        contributions: (p) =>
          p.patents >= 1 || (p.papers >= 3 && p.citations >= 30),
        judging: (p) => p.peerReview >= 2,
        critical_role: (p) =>
          p.leadRoles >= 1 &&
          ["national", "international"].includes(p.companyRep),
        high_salary: (p) => p.salaryPercentile >= 90,
        memberships: (p) => p.selectiveMemberships >= 1,
        authorship: (p) => p.papers >= 3,
      },
      minMet: 3,
    },
    EB1A: {
      label: "EB-1A · Extraordinary Ability (Immigrant)",
      explain: "Sustained acclaim; typically 3+ criteria.",
      criteria: {
        awards: (p) => p.intlAwards >= 1 || p.natAwards >= 2,
        press: (p) => p.majorMedia >= 3,
        contributions: (p) =>
          p.patents >= 1 || (p.papers >= 4 && p.citations >= 60),
        judging: (p) => p.peerReview >= 3,
        critical_role: (p) =>
          p.leadRoles >= 1 &&
          ["national", "international"].includes(p.companyRep),
        high_salary: (p) => p.salaryPercentile >= 90,
        memberships: (p) => p.selectiveMemberships >= 1,
        authorship: (p) => p.papers >= 4,
      },
      minMet: 3,
    },
    EB2NIW: {
      label: "EB-2 NIW · National Interest Waiver",
      explain:
        "Advanced degree/exceptional ability; national importance; well-positioned.",
      criteria: {
        advanced_degree: (p) => p.hasMastersOrPhD,
        national_importance: (p) => p.endeavorImpact >= 2, // 0 local, 1 regional, 2 national, 3 international
        well_positioned: (p) =>
          p.recommendationLetters >= 3 ||
          p.grants >= 1 ||
          p.teamLeadLetters >= 1,
        record_of_success: (p) => p.papers + p.patents + p.majorMedia >= 3,
      },
      minMet: 3,
    },
    H1B: {
      label: "H-1B · Specialty Occupation",
      explain: "Degree match + specialty role + employer sponsorship.",
      criteria: {
        degree_match: (p) => p.degreeMajorMatch,
        specialty_role: (p) => p.roleIsSpecialty,
        employer_ready: (p) => p.employerSponsorship,
      },
      minMet: 3,
    },
  };

  const CRITERIA_LABELS = {
    awards: "Major Awards / Prizes",
    press: "Major Media Coverage",
    contributions: "Original Contributions (Patents / High-impact Work)",
    judging: "Judging / Peer Review",
    critical_role: "Critical Role at Distinguished Org",
    high_salary: "High Salary (≥ 90th percentile)",
    memberships: "Selective Memberships",
    authorship: "Authorship / Publications",
    advanced_degree: "Advanced Degree",
    national_importance: "Endeavor of National Importance",
    well_positioned: "Well-positioned to Advance Endeavor",
    record_of_success: "Record of Success",
    degree_match: "Degree Matches Role",
    specialty_role: "Specialty Occupation Role",
    employer_ready: "Employer Will Sponsor",
  };

  // ---------------------------
  // State
  // ---------------------------
  const initial = {
    // Education & Dates
    hasMastersOrPhD: false,
    optStart: "",
    optEnd: "",
    stemEligible: false,

    // Publications & Recognition
    papers: 0,
    citations: 0,
    patents: 0,
    intlAwards: 0,
    natAwards: 0,
    majorMedia: 0,
    peerReview: 0,
    selectiveMemberships: 0,

    // Roles & Org Stature
    leadRoles: 0,
    companyRep: "regional", // local | regional | national | international

    // Compensation
    salaryPercentile: 50,

    // NIW specifics
    endeavorImpact: 1, // local=0, regional=1, national=2, international=3
    recommendationLetters: 0,
    teamLeadLetters: 0,
    grants: 0,

    // H-1B specifics
    degreeMajorMatch: true,
    roleIsSpecialty: true,
    employerSponsorship: false,
  };

  const [p, setP] = useState(initial);

  const update = (k, v) => setP((s) => ({ ...s, [k]: v }));
  const number = (e) => Number(e.target.value || 0);

  // Demo loader (helps recruiters see it instantly)
  const loadDemo = () =>
    setP({
      ...initial,
      hasMastersOrPhD: true,
      optStart: "2025-07-01",
      optEnd: "2026-06-30",
      stemEligible: true,
      papers: 4,
      citations: 85,
      patents: 1,
      intlAwards: 0,
      natAwards: 2,
      majorMedia: 2,
      peerReview: 2,
      selectiveMemberships: 1,
      leadRoles: 1,
      companyRep: "international",
      salaryPercentile: 92,
      endeavorImpact: 2,
      recommendationLetters: 3,
      teamLeadLetters: 1,
      grants: 0,
      degreeMajorMatch: true,
      roleIsSpecialty: true,
      employerSponsorship: true,
    });

  const resetAll = () => setP(initial);

  // ---------------------------
  // Evaluation
  // ---------------------------
  const evaluation = useMemo(() => {
    const result = {};
    Object.entries(RULES).forEach(([trackKey, track]) => {
      const statuses = {};
      let met = 0,
        missing = 0;
      Object.entries(track.criteria).forEach(([code, fn]) => {
        const ok = fn(p) === true;
        statuses[code] = ok ? "met" : "missing";
        ok ? met++ : missing++;
      });
      const strength =
        met >= track.minMet
          ? "Strong"
          : met === track.minMet - 1
          ? "Developing"
          : "Early";
      result[trackKey] = {
        ...track,
        statuses,
        counts: { met, missing },
        strength,
      };
    });
    return result;
  }, [p]);

  const pillClass = (strength) =>
    "pill " +
    (strength === "Strong"
      ? "success"
      : strength === "Developing"
      ? "warn"
      : "error");

  // Export
  const exportBrief = () => {
    const payload = {
      profile: p,
      evaluation,
      generatedAt: new Date().toISOString(),
      disclaimer:
        "This tool provides rule-based readiness indicators only and is not legal advice. Consult a qualified immigration attorney.",
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pathway_planner_brief_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ---------------------------
  // Render
  // ---------------------------
  return (
    <>
      <header className="app">
        <div className="app-inner container">
          <div className="brand" aria-label="">
            <div>
              <h1>Visa Brige</h1>
              <div className="section" style={{ marginBottom: "8px" }}></div>
              <div className="muted">
                Rule-based readiness for O-1A · EB-1A · EB-2 NIW · H-1B
              </div>
            </div>
          </div>
          <div className="toolbar" role="group" aria-label="Primary actions">
            <button
              className="btn ghost"
              onClick={loadDemo}
              aria-label="Load demo data"
            >
              Load Demo
            </button>
            <button
              className="btn ghost"
              onClick={resetAll}
              aria-label="Reset all fields"
            >
              Reset
            </button>
            <button
              className="btn primary"
              onClick={exportBrief}
              aria-label="Export JSON brief"
            >
              Export JSON Brief
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="disclaimer" role="note" aria-live="polite">
          <strong>Disclaimer:</strong> This is just a demo tool for educational
          purposes; not actual legal advice. Thresholds are illustrative.
          Consult a real lawyer.
        </div>
        <main className="grid" role="main">
          {/* LEFT: Form */}
          <div className="panel">
            <div className="content">
              {/* Profile & Dates */}
              <section className="section" aria-label="Profile & Dates">
                <h2>Profile & Dates</h2>
                <p className="desc">Basic context to anchor evaluation.</p>
                <div className="fields row-2">
                  <div className="field">
                    <label htmlFor="optStart">OPT Start</label>
                    <input
                      id="optStart"
                      type="date"
                      value={p.optStart}
                      onChange={(e) => update("optStart", e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="optEnd">OPT End</label>
                    <input
                      id="optEnd"
                      type="date"
                      value={p.optEnd}
                      onChange={(e) => update("optEnd", e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="stemEligible">
                      STEM Extension Eligible
                    </label>
                    <select
                      id="stemEligible"
                      value={p.stemEligible ? "yes" : "no"}
                      onChange={(e) =>
                        update("stemEligible", e.target.value === "yes")
                      }
                    >
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="masters">Highest Degree ≥ Master’s</label>
                    <select
                      id="masters"
                      value={p.hasMastersOrPhD ? "yes" : "no"}
                      onChange={(e) =>
                        update("hasMastersOrPhD", e.target.value === "yes")
                      }
                    >
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </select>
                  </div>
                </div>
              </section>

              <div className="section" style={{ marginBottom: "50px" }}></div>

              {/* H-1B Fit */}
              <section className="section" aria-label="H-1B Fit">
                <h2>H-1B Fit</h2>
                <p className="desc">
                  Degree/role alignment and employer sponsorship.
                </p>
                <div className="fields row-2">
                  <div className="field">
                    <label htmlFor="degreeMatch">Degree Matches Role</label>
                    <select
                      id="degreeMatch"
                      value={p.degreeMajorMatch ? "yes" : "no"}
                      onChange={(e) =>
                        update("degreeMajorMatch", e.target.value === "yes")
                      }
                    >
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="specialty">Specialty Occupation Role</label>
                    <select
                      id="specialty"
                      value={p.roleIsSpecialty ? "yes" : "no"}
                      onChange={(e) =>
                        update("roleIsSpecialty", e.target.value === "yes")
                      }
                    >
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="sponsor">Employer Will Sponsor</label>
                    <select
                      id="sponsor"
                      value={p.employerSponsorship ? "yes" : "no"}
                      onChange={(e) =>
                        update("employerSponsorship", e.target.value === "yes")
                      }
                    >
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </select>
                  </div>
                </div>
              </section>

              <div className="section" style={{ marginBottom: "50px" }}></div>

              {/* Publications & Recognition */}
              <section
                className="section"
                aria-label="Publications & Recognition"
              >
                <h2>Publications & Recognition</h2>
                <p className="desc">
                  Signals for O-1A / EB-1A and supports NIW.
                </p>
                <div className="fields row-2">
                  <NumberField
                    id="papers"
                    label="Peer-reviewed Papers"
                    value={p.papers}
                    onChange={(v) => update("papers", v)}
                  />
                  <NumberField
                    id="cites"
                    label="Google Scholar Citations"
                    value={p.citations}
                    onChange={(v) => update("citations", v)}
                  />
                  <NumberField
                    id="patents"
                    label="Patents Granted"
                    value={p.patents}
                    onChange={(v) => update("patents", v)}
                  />
                  <NumberField
                    id="intlAwards"
                    label="International Awards"
                    value={p.intlAwards}
                    onChange={(v) => update("intlAwards", v)}
                  />
                  <NumberField
                    id="natAwards"
                    label="National Awards"
                    value={p.natAwards}
                    onChange={(v) => update("natAwards", v)}
                  />
                  <NumberField
                    id="media"
                    label="Major Media Mentions"
                    value={p.majorMedia}
                    onChange={(v) => update("majorMedia", v)}
                  />
                  <NumberField
                    id="peer"
                    label="Judging / Peer Review Invites"
                    value={p.peerReview}
                    onChange={(v) => update("peerReview", v)}
                  />
                  <NumberField
                    id="membership"
                    label="Selective Memberships"
                    value={p.selectiveMemberships}
                    onChange={(v) => update("selectiveMemberships", v)}
                  />
                </div>
              </section>

              <div className="section" style={{ marginBottom: "50px" }}></div>

              {/* Roles & Org Stature */}
              <section
                className="section"
                aria-label="Roles & Organization Stature"
              >
                <h2>Roles & Organization Stature</h2>
                <p className="desc">
                  Supports critical role and compensation prongs.
                </p>
                <div className="fields row-2">
                  <NumberField
                    id="lead"
                    label="Leadership / Critical Roles Held"
                    value={p.leadRoles}
                    onChange={(v) => update("leadRoles", v)}
                  />
                  <div className="field">
                    <label htmlFor="rep">Employer Reputation Level</label>
                    <select
                      id="rep"
                      value={p.companyRep}
                      onChange={(e) => update("companyRep", e.target.value)}
                    >
                      <option value="local">Local</option>
                      <option value="regional">Regional</option>
                      <option value="national">National</option>
                      <option value="international">International</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="salary">
                      Compensation Percentile (approx)
                    </label>
                    <input
                      id="salary"
                      type="number"
                      min={0}
                      max={100}
                      value={p.salaryPercentile}
                      onChange={(e) => update("salaryPercentile", number(e))}
                    />
                    <div className="hint">
                      Enter 0–100 (>= 90 supports O-1A/EB-1A salary prong)
                    </div>
                  </div>
                </div>
              </section>

              <div className="section" style={{ marginBottom: "50px" }}></div>

              {/* NIW specifics */}
              <section className="section" aria-label="NIW Signals">
                <h2>EB-2 NIW Signals</h2>
                <p className="desc">Used for National Interest Waiver track.</p>
                <div className="fields row-2">
                  <div className="field">
                    <label htmlFor="impact">Endeavor Impact Level</label>
                    <select
                      id="impact"
                      value={p.endeavorImpact}
                      onChange={(e) =>
                        update("endeavorImpact", Number(e.target.value))
                      }
                    >
                      <option value={0}>Local</option>
                      <option value={1}>Regional</option>
                      <option value={2}>National</option>
                      <option value={3}>International</option>
                    </select>
                    <div className="hint">
                      Aim for national or international impact (≥ 2)
                    </div>
                  </div>
                  <NumberField
                    id="recs"
                    label="Recommendation Letters"
                    value={p.recommendationLetters}
                    onChange={(v) => update("recommendationLetters", v)}
                  />
                  <NumberField
                    id="leadLetters"
                    label="Team Lead / Executive Letters"
                    value={p.teamLeadLetters}
                    onChange={(v) => update("teamLeadLetters", v)}
                  />
                  <NumberField
                    id="grants"
                    label="Grants Won"
                    value={p.grants}
                    onChange={(v) => update("grants", v)}
                  />
                </div>
              </section>
            </div>
          </div>

          {/* RIGHT: Summary */}
          <aside className="panel summary" aria-label="Readiness Summary">
            <div className="content">
              <h2 style={{ marginTop: 0 }}>Eligibility Summary</h2>
              <p className="desc">
                Deterministic, transparent scoring by visa track.
              </p>
              <div className="fields">
                {Object.entries(evaluation).map(([key, val]) => (
                  <div key={key} className="panel" style={{ borderRadius: 12 }}>
                    <div className="content">
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 12,
                        }}
                      >
                        <div>
                          <strong>{val.label}</strong>
                          <div className="muted">{val.explain}</div>
                        </div>
                        <span
                          className={pillClass(val.strength)}
                          aria-label={`Strength ${val.strength}`}
                        >
                          {val.strength}
                        </span>
                      </div>
                      <div style={{ marginTop: 10 }} className="criteria-list">
                        {Object.entries(RULES[key].criteria).map(([code]) => (
                          <div className="criteria-item" key={code}>
                            <span style={{ fontSize: 14 }}>
                              {CRITERIA_LABELS[code] || code}
                            </span>
                            <span
                              className={
                                "pill " +
                                (val.statuses[code] === "met"
                                  ? "success"
                                  : "error")
                              }
                            >
                              {val.statuses[code] === "met" ? "Met" : "Missing"}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div
                        className="muted"
                        style={{ marginTop: 10, fontSize: 12 }}
                      >
                        {val.counts.met} met · {val.counts.missing} missing
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14 }} className="toolbar">
                <button className="btn primary" onClick={exportBrief}>
                  Export JSON Brief
                </button>
                <button className="btn ghost" onClick={resetAll}>
                  Reset
                </button>
                <button className="btn ghost" onClick={loadDemo}>
                  Load Demo
                </button>
              </div>
              <div style={{ marginTop: 12 }} className="muted">
                Tip: share the JSON with an attorney for review.
              </div>
            </div>
          </aside>
        </main>
      </div>

      <footer className="app"></footer>
    </>
  );
}

/** Reusable number input field with label & a11y */
function NumberField({ id, label, value, onChange }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        min={0}
        value={value}
        onChange={(e) => onChange(Number(e.target.value || 0))}
      />
    </div>
  );
}
