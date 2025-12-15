# Modular Architecture Documentation

## Overview

The UI has been refactored into a modular, component-based architecture while maintaining the exact same visual design. This makes the codebase more maintainable, adaptable, and easier to extend.

## New File Structure

```
frontend/
├── assets/
│   ├── css/
│   │   ├── styles.css (reorganized with component sections)
│   │   └── components.css (component-specific styles - optional reference)
│   └── js/
│       ├── components.js (reusable UI component builders)
│       ├── form-config.js (centralized form field definitions)
│       ├── page-builder.js (optional: programmatic page construction)
│       ├── app.js (existing rule-based logic)
│       ├── api-client.js (API integration)
│       └── ui-handler.js (AI results rendering)
└── index.html (main HTML file)
```

## Component System

### Components.js

Provides reusable component builders:

- `Components.createField()` - Creates form fields (text, number, date, select)
- `Components.createSection()` - Creates form sections with fields
- `Components.createVisaCard()` - Creates visa track accordion cards
- `Components.createPanel()` - Creates sidebar/panel sections
- `Components.createButton()` - Creates buttons with variants
- `Components.createButtonGroup()` - Creates button toolbars
- `Components.createHeroStat()` - Creates hero stat items
- `Components.createAccordionCard()` - Creates expandable accordion cards

### Form-Config.js

Centralized configuration for:
- Form sections and fields
- Visa track definitions
- Hero statistics

**Benefits:**
- Easy to add/remove form fields
- Change field order without touching HTML
- Modify field types and options in one place

### Page-Builder.js (Optional)

Programmatically constructs the entire page using components. Can be used instead of static HTML for dynamic page generation.

## CSS Organization

The CSS is now organized into logical component sections:

1. **THEME** - CSS variables
2. **BASE** - Reset & typography
3. **LAYOUT** - Container & grid
4. **COMPONENT: Header**
5. **COMPONENT: Hero**
6. **COMPONENT: Buttons**
7. **COMPONENT: Form Fields**
8. **COMPONENT: Panels/Cards**
9. **COMPONENT: Accordion/Details**
10. **COMPONENT: Criteria Lists**
11. **COMPONENT: Sections**
12. **COMPONENT: Loading States**

## Usage Examples

### Adding a New Form Field

```javascript
// In form-config.js, add to the appropriate section:
{
  id: 'newField',
  label: 'New Field Label',
  type: 'number',
  value: 0,
  min: 0,
  hint: 'Optional hint text'
}
```

### Creating a Custom Component

```javascript
// Using Components.createField()
const field = Components.createField({
  id: 'customField',
  label: 'Custom Field',
  type: 'select',
  options: [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2', selected: true }
  ]
});
document.getElementById('form').appendChild(field);
```

### Modifying Visa Tracks

```javascript
// In form-config.js, modify visaTracks array:
visaTracks: [
  {
    id: 'NEWVISA',
    title: 'New Visa Type',
    description: 'Description here',
    open: false
  }
]
```

## Benefits

1. **Maintainability** - Changes to form structure don't require HTML edits
2. **Consistency** - Components ensure uniform styling
3. **Reusability** - Components can be used anywhere
4. **Adaptability** - Easy to add/remove/modify UI elements
5. **Type Safety** - Configuration objects provide structure
6. **Separation of Concerns** - Logic, structure, and styling are separated

## Backward Compatibility

The existing HTML structure continues to work. The component system is additive - you can:
- Use components to build new sections
- Keep existing HTML as-is
- Mix and match as needed

## Design Preservation

All visual design elements remain exactly the same:
- Same colors, spacing, typography
- Same component styles
- Same responsive behavior
- Same animations and transitions

The modularization is purely structural - no visual changes.

