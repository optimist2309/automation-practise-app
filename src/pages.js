// Single source of truth for the practice pages: drives the home grid, sidebar and routing.
const sections = [
  {
    name: 'Forms',
    pages: [
      { slug: 'text-box', title: 'Text Box', desc: 'Text, email, password, number, textarea, readonly & disabled inputs' },
      { slug: 'checkbox', title: 'Checkbox', desc: 'Single, group, select-all and disabled checkboxes' },
      { slug: 'radio-button', title: 'Radio Button', desc: 'Radio groups including a disabled option' },
      { slug: 'dropdown', title: 'Dropdown', desc: 'Single select, multi-select, grouped and custom dropdowns' },
      { slug: 'autocomplete', title: 'Auto Complete', desc: 'Type-ahead suggestions list' },
      { slug: 'date-picker', title: 'Date Picker', desc: 'Native date, time, datetime and a custom calendar' },
      { slug: 'practice-form', title: 'Practice Form', desc: 'A full registration form with validation' },
    ],
  },
  {
    name: 'Interactions',
    pages: [
      { slug: 'buttons', title: 'Buttons', desc: 'Click, double-click, right-click and delayed-enable buttons' },
      { slug: 'context-menu', title: 'Context Menu', desc: 'Right-click area with a custom menu' },
      { slug: 'links', title: 'Links', desc: 'New-tab links, API links and HTTP status codes' },
      { slug: 'alerts', title: 'Alerts', desc: 'JS alert, confirm, prompt and delayed alerts' },
      { slug: 'frames', title: 'Frames', desc: 'iFrames and nested iFrames' },
      { slug: 'windows', title: 'Browser Windows', desc: 'New tab, new window and message window' },
      { slug: 'modal', title: 'Modal Dialogs', desc: 'Small and large modal dialogs' },
      { slug: 'drag-drop', title: 'Drag and Drop', desc: 'Droppable target and a sortable list' },
      { slug: 'mouse-hover', title: 'Mouse Hover', desc: 'Hover menus and tooltips' },
      { slug: 'keyboard', title: 'Keyboard Actions', desc: 'Key press detection and shortcuts' },
      { slug: 'slider', title: 'Slider & Progress', desc: 'Range slider and a progress bar' },
    ],
  },
  {
    name: 'Advanced',
    pages: [
      { slug: 'web-table', title: 'Web Table', desc: 'Static table + dynamic table with search, sort, paging, CRUD' },
      { slug: 'dynamic-elements', title: 'Dynamic Elements & Waits', desc: 'Delayed, disappearing, dynamic-ID and AJAX elements' },
      { slug: 'file-upload', title: 'File Upload', desc: 'Single and multiple file upload' },
      { slug: 'file-download', title: 'File Download', desc: 'Download text, CSV and JSON files' },
      { slug: 'shadow-dom', title: 'Shadow DOM', desc: 'Elements inside open and nested shadow roots' },
      { slug: 'infinite-scroll', title: 'Scroll', desc: 'Infinite scroll and scroll-into-view' },
      { slug: 'broken-images', title: 'Broken Links & Images', desc: 'Find broken images and links' },
      { slug: 'tabs-accordion', title: 'Tabs & Accordion', desc: 'Tab panels and collapsible sections' },
    ],
  },
];

const bySlug = new Map(sections.flatMap((s) => s.pages).map((p) => [p.slug, p]));

module.exports = { sections, bySlug };
