// Page Builder - Constructs the page using components
// Makes it easy to modify page structure programmatically

function buildPage() {
  // Build header
  const header = buildHeader();
  document.body.appendChild(header);
  
  // Build container
  const container = document.createElement('div');
  container.className = 'container';
  
  // Build hero
  const hero = buildHero();
  container.appendChild(hero);
  
  // Build main grid
  const main = buildMainGrid();
  container.appendChild(main);
  
  document.body.appendChild(container);
}

function buildHeader() {
  const header = document.createElement('header');
  header.className = 'app';
  header.setAttribute('role', 'banner');
  
  const inner = document.createElement('div');
  inner.className = 'app-inner container';
  
  const brand = document.createElement('div');
  brand.className = 'brand';
  const brandMark = document.createElement('div');
  brandMark.className = 'brand-mark';
  brandMark.setAttribute('aria-hidden', 'true');
  const h1 = document.createElement('h1');
  h1.textContent = 'VisaBridge';
  brand.appendChild(brandMark);
  brand.appendChild(h1);
  
  const toolbar = document.createElement('div');
  toolbar.className = 'toolbar';
  toolbar.setAttribute('role', 'group');
  toolbar.setAttribute('aria-label', 'Actions');
  
  const buttons = [
    { id: 'getStartedBtnHeader', text: 'Get Started', variant: 'primary' },
    { id: 'resetBtnHeader', text: 'Reset' },
    { id: 'loadDemoBtnHeader', text: 'Load Demo' }
  ];
  buttons.forEach(btn => {
    toolbar.appendChild(Components.createButton(btn));
  });
  
  inner.appendChild(brand);
  inner.appendChild(toolbar);
  header.appendChild(inner);
  
  return header;
}

function buildHero() {
  const hero = document.createElement('section');
  hero.className = 'hero';
  hero.setAttribute('aria-label', 'Hero');
  
  const left = document.createElement('div');
  const eyebrow = document.createElement('div');
  eyebrow.className = 'eyebrow';
  eyebrow.textContent = 'VisaBridge';
  const h2 = document.createElement('h2');
  h2.textContent = 'Get Your Visa Eligibility Snapshot in a Snap';
  const p = document.createElement('p');
  p.textContent = 'Deterministic, rule-based readiness checks for O-1A, EB-1A, EB-2 NIW, and H-1B - in minutes. This is not legal advice, This is a demo project.';
  const cta = document.createElement('div');
  cta.className = 'cta';
  cta.appendChild(Components.createButton({ id: 'getStartedBtn', text: 'Get Started', variant: 'primary' }));
  
  left.appendChild(eyebrow);
  left.appendChild(h2);
  left.appendChild(p);
  left.appendChild(cta);
  
  const right = document.createElement('div');
  right.className = 'hero-visual';
  right.setAttribute('aria-hidden', 'true');
  FormConfig.heroStats.forEach(stat => {
    right.appendChild(Components.createHeroStat(stat));
  });
  
  hero.appendChild(left);
  hero.appendChild(right);
  
  return hero;
}

function buildMainGrid() {
  const main = document.createElement('main');
  main.className = 'grid';
  main.setAttribute('role', 'main');
  main.id = 'main';
  
  // Build form panel
  const formPanel = buildFormPanel();
  main.appendChild(formPanel);
  
  // Build snapshot panel
  const snapshotPanel = buildSnapshotPanel();
  main.appendChild(snapshotPanel);
  
  // Build AI analysis panel
  const aiPanel = buildAIPanel();
  main.appendChild(aiPanel);
  
  return main;
}

function buildFormPanel() {
  const panel = Components.createPanel({
    ariaLabel: 'Form',
    ariaLabelledBy: 'form-title',
    className: 'panel'
  });
  
  const form = document.createElement('form');
  form.id = 'form';
  
  FormConfig.sections.forEach(sectionConfig => {
    form.appendChild(Components.createSection(sectionConfig));
  });
  
  panel.querySelector('.content').appendChild(form);
  return panel;
}

function buildSnapshotPanel() {
  const panel = Components.createPanel({
    eyebrow: 'Readiness',
    title: 'Snapshot',
    description: 'Deterministic, transparent scoring by visa track. Click to expand.',
    ariaLabel: 'Readiness Summary',
    className: 'panel summary'
  });
  
  FormConfig.visaTracks.forEach(track => {
    const card = Components.createVisaCard(track);
    panel.querySelector('.content').appendChild(card);
  });
  
  const buttonGroup = Components.createButtonGroup({
    buttons: [
      { id: 'exportBtn2', text: 'Export JSON Brief', variant: 'primary' },
      { id: 'resetBtn2', text: 'Reset', variant: 'outline' },
      { id: 'loadDemoBtn3', text: 'Load Demo' }
    ]
  });
  panel.querySelector('.content').appendChild(buttonGroup);
  
  const tip = document.createElement('div');
  tip.className = 'muted';
  tip.style.marginTop = '12px';
  tip.textContent = 'Tip: share the JSON with an attorney for review.';
  panel.querySelector('.content').appendChild(tip);
  
  return panel;
}

function buildAIPanel() {
  const panel = Components.createPanel({
    eyebrow: 'AI Analysis',
    title: 'Intelligent Recommendations',
    description: 'Get AI-powered visa path analysis with probability scores and personalized insights.',
    ariaLabel: 'AI Analysis',
    className: 'panel summary',
    children: [
      Components.createButton({
        id: 'analyzeBtn',
        text: 'Analyze with AI',
        variant: 'primary',
        style: { marginTop: '16px', width: '100%' }
      }),
      (() => {
        const resultsDiv = document.createElement('div');
        resultsDiv.id = 'ai-results';
        resultsDiv.style.display = 'none';
        resultsDiv.style.marginTop = '20px';
        return resultsDiv;
      })(),
      Components.createAccordionCard({
        id: 'ai-reasoning-card',
        title: 'Personalized Guidance',
        description: 'Your personalized visa journey roadmap',
        contentId: 'reasoning-content',
        style: { marginTop: '12px' }
      }),
      Components.createAccordionCard({
        id: 'lawyer-summary-card',
        title: 'Attorney Brief',
        description: 'Detailed legal analysis for review',
        contentId: 'lawyer-summary-content',
        children: [
          (() => {
            const btn = Components.createButton({
              id: 'downloadBriefBtn',
              text: 'Download PDF Brief',
              variant: 'outline',
              style: { marginTop: '16px' }
            });
            return btn;
          })()
        ],
        style: { marginTop: '12px' }
      })
    ]
  });
  
  panel.style.marginTop = '24px';
  return panel;
}

// Initialize page when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', buildPage);
} else {
  buildPage();
}

