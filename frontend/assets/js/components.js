// Reusable UI Component Builders
// Maintains exact same design while making code more modular

const Components = {
  // Create a form field
  createField: (config) => {
    const { id, label, type = 'text', options, hint, value, selected, min, max, required } = config;
    const field = document.createElement('div');
    field.className = 'field';
    
    const labelEl = document.createElement('label');
    labelEl.setAttribute('for', id);
    labelEl.textContent = label;
    field.appendChild(labelEl);
    
    let input;
    if (type === 'select' && options) {
      input = document.createElement('select');
      input.id = id;
      input.name = id;
      options.forEach(opt => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.textContent = opt.label;
        if (opt.value === selected || (opt.selected && !selected)) {
          option.selected = true;
        }
        input.appendChild(option);
      });
    } else {
      input = document.createElement('input');
      input.id = id;
      input.name = id;
      input.type = type;
      if (value !== undefined) input.value = value;
      if (min !== undefined) input.min = min;
      if (max !== undefined) input.max = max;
      if (required) input.required = true;
    }
    field.appendChild(input);
    
    if (hint) {
      const hintEl = document.createElement('div');
      hintEl.className = 'hint';
      hintEl.textContent = hint;
      field.appendChild(hintEl);
    }
    
    return field;
  },
  
  // Create a form section
  createSection: (config) => {
    const { id, title, description, fields, ariaLabel } = config;
    const section = document.createElement('section');
    section.className = 'section';
    if (ariaLabel) section.setAttribute('aria-label', ariaLabel);
    
    const h2 = document.createElement('h2');
    if (id) h2.id = id;
    h2.textContent = title;
    section.appendChild(h2);
    
    if (description) {
      const desc = document.createElement('p');
      desc.className = 'desc';
      desc.textContent = description;
      section.appendChild(desc);
    }
    
    if (fields && fields.length > 0) {
      const fieldsContainer = document.createElement('div');
      fieldsContainer.className = 'fields row-2';
      fields.forEach(fieldConfig => {
        fieldsContainer.appendChild(Components.createField(fieldConfig));
      });
      section.appendChild(fieldsContainer);
    }
    
    return section;
  },
  
  // Create a visa track card (accordion)
  createVisaCard: (config) => {
    const { id, visa, title, description, pillId, listId, countsId, open = false } = config;
    const details = document.createElement('details');
    details.className = 'panel right-card';
    details.id = `card-${id}`;
    if (open) details.open = true;
    
    const summary = document.createElement('summary');
    const summaryLeft = document.createElement('span');
    const strong = document.createElement('strong');
    strong.textContent = title;
    summaryLeft.appendChild(strong);
    summaryLeft.appendChild(document.createElement('br'));
    const descSpan = document.createElement('span');
    descSpan.className = 'muted';
    descSpan.style.fontWeight = '400';
    descSpan.textContent = description;
    summaryLeft.appendChild(descSpan);
    
    const pill = document.createElement('span');
    pill.className = 'pill';
    pill.id = pillId || `pill-${id}`;
    pill.textContent = 'Early';
    
    summary.appendChild(summaryLeft);
    summary.appendChild(pill);
    details.appendChild(summary);
    
    const content = document.createElement('div');
    content.className = 'content';
    const list = document.createElement('div');
    list.className = 'criteria-list';
    list.id = listId || `list-${id}`;
    content.appendChild(list);
    
    const counts = document.createElement('div');
    counts.className = 'muted';
    counts.id = countsId || `counts-${id}`;
    counts.style.marginTop = '8px';
    counts.style.fontSize = '12px';
    content.appendChild(counts);
    
    details.appendChild(content);
    return details;
  },
  
  // Create a panel/sidebar section
  createPanel: (config) => {
    const { eyebrow, title, description, ariaLabel, className = 'panel summary', children } = config;
    const aside = document.createElement('aside');
    aside.className = className;
    if (ariaLabel) aside.setAttribute('aria-label', ariaLabel);
    
    const content = document.createElement('div');
    content.className = 'content';
    
    if (eyebrow) {
      const eyebrowEl = document.createElement('div');
      eyebrowEl.className = 'eyebrow';
      eyebrowEl.textContent = eyebrow;
      content.appendChild(eyebrowEl);
    }
    
    if (title) {
      const h2 = document.createElement('h2');
      h2.style.margin = '6px 0 6px 0';
      h2.style.fontSize = '22px';
      h2.style.letterSpacing = '-.2px';
      h2.style.color = '#f1f4ff';
      h2.textContent = title;
      content.appendChild(h2);
    }
    
    if (description) {
      const desc = document.createElement('p');
      desc.className = 'muted';
      desc.style.marginTop = '0';
      desc.textContent = description;
      content.appendChild(desc);
    }
    
    if (children) {
      children.forEach(child => {
        if (typeof child === 'string') {
          const div = document.createElement('div');
          div.innerHTML = child;
          content.appendChild(div);
        } else {
          content.appendChild(child);
        }
      });
    }
    
    aside.appendChild(content);
    return aside;
  },
  
  // Create a button
  createButton: (config) => {
    const { id, text, variant = '', className = 'btn', onClick, style } = config;
    const button = document.createElement('button');
    button.id = id;
    button.className = `${className} ${variant}`.trim();
    button.textContent = text;
    if (onClick) button.addEventListener('click', onClick);
    if (style) {
      Object.assign(button.style, style);
    }
    return button;
  },
  
  // Create button group
  createButtonGroup: (config) => {
    const { buttons, className = 'side-actions' } = config;
    const group = document.createElement('div');
    group.className = className;
    buttons.forEach(btnConfig => {
      group.appendChild(Components.createButton(btnConfig));
    });
    return group;
  },
  
  // Create hero stat item
  createHeroStat: (config) => {
    const { title, description } = config;
    const stat = document.createElement('div');
    stat.className = 'hero-stat';
    
    const dot = document.createElement('div');
    dot.className = 'hero-dot';
    stat.appendChild(dot);
    
    const content = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = title;
    content.appendChild(strong);
    content.appendChild(document.createElement('br'));
    const span = document.createElement('span');
    span.textContent = description;
    content.appendChild(span);
    
    stat.appendChild(content);
    return stat;
  },
  
  // Create accordion card (for AI sections)
  createAccordionCard: (config) => {
    const { id, title, description, contentId, children, open = false } = config;
    const details = document.createElement('details');
    details.className = 'panel right-card';
    details.id = id;
    if (open) details.open = true;
    
    const summary = document.createElement('summary');
    const summaryLeft = document.createElement('span');
    const strong = document.createElement('strong');
    strong.textContent = title;
    summaryLeft.appendChild(strong);
    summaryLeft.appendChild(document.createElement('br'));
    const descSpan = document.createElement('span');
    descSpan.className = 'muted';
    descSpan.style.fontWeight = '400';
    descSpan.textContent = description;
    summaryLeft.appendChild(descSpan);
    summary.appendChild(summaryLeft);
    details.appendChild(summary);
    
    const content = document.createElement('div');
    content.className = 'content';
    if (contentId) content.id = contentId;
    if (children) {
      children.forEach(child => {
        if (typeof child === 'string') {
          const div = document.createElement('div');
          div.innerHTML = child;
          content.appendChild(div);
        } else {
          content.appendChild(child);
        }
      });
    }
    details.appendChild(content);
    
    return details;
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Components;
}

