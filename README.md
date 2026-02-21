# Advanced Select Component

This project implements a **custom Advanced Select (Dropdown) component** built with **React**, using Headless UI and Tailwind CSS.

The component is designed to be stable, reusable, and production-ready, with safe defaults to prevent runtime crashes.

---

1. Features

 -  Built with **Headless UI Listbox**
 -  Styled using **Tailwind CSS**
 -  Multi-select support
 -  Item grouping
 -  Select All / Clear All
 -  Display selected count
 -  Scroll support for long lists
 -  Safe defaults (no crash on undefined/null props)
 -  Fully tested and working

---

2. Project Structure

 - src/
  -- components/
   --- Select/
   --- SelectFooter.jsx
   --- SelectList.jsx
   --- SelectOption.jsx
   --- SelectSearch
   --- useSelect.js
 - App.jsx

---

3. File Responsibilities

- **Select.jsx**  
  Main component that wraps Headless UI Listbox and handles props.

- **SelectList.jsx**  
  Renders grouped options and highlights search matches.

- **SelectFooter.jsx**  
  Displays selected count and Select All / Clear All button.

- **useSelect.js**  
  Custom hook managing:
    - selection state
    - filtering
    - grouping
    - select all logic

- **SelectOption**
  Wraps Listbox.Option from Headless UI.

- **SelectSearch**
  Manages local input state.

---

## Component Props

| Prop        | Type     | Description                          | Default       |
|-------------|----------|--------------------------------------|---------------|
| options     | Array    | List of items `{ id, label, group }` | `[]`          |
| value       | Array    | Selected items                       | `[]`          |
| onChange    | Function | Callback when selection changes      | —             |
| multiple    | Boolean  | Enables multi-select                 | `true`        |
| searchable  | Boolean  | Enables search                       | `false`       |
| placeholder | String   | Placeholder text                     | `"Select..."` |
| maxHeight   | Number   | Max dropdown height                  | `300`         |
| groupBy     | Function | Function for grouping items          | —             |
| query       | String   | Search query                         | `""`          |

---

### Stability & Error Prevention

 This component avoids the common error

 All props are validated with safe defaults:
  - options defaults to []
  - value defaults to []
  - grouped always defaults to {}
  - This guarantees no crashes even if data is missing or delayed.

---

#### Notes

 Virtualization was intentionally removed to improve stability.
 Designed to work both with static data and server-fetched data.
 Can be easily extended with async search or API integration.