# TEST_[DEXCELERATE](https://dexcelerate.com/) Implementation Notes

## Context
- Initially clarified about responsiveness. The answer was: *“Follow the assignment and Figma. If something is missing — use your discretion.”*  
- Requirements: *pixel perfect figma to react*  
  - [Figma demo link](https://www.figma.com/proto/MR6nOOpWB7DvwLWIilqn4l/TEST_DEXC?page-id=0%3A1&node-id=1-83082&viewport=-53%2C-1224%2C0.31&t=uudF4a9FrponoH6J-1&scaling=contain&content-scaling=fixed&starting-point-node-id=1%3A83082)  
  - [Figma components link](https://www.figma.com/design/MR6nOOpWB7DvwLWIilqn4l/TEST_DEXC?node-id=0-1&p=f&t=LpwjkcJnASIkjlFP-0)

---

## Approach
- Followed the requirements and Figma strictly.  
- Built the widget for screens ≥1138px. For smaller screens I show the message *"Your display is not supported"*.  
- Tried to round paddings and sizes to multiples of 2px/4px (e.g., I consider “15px” a design mistake).  
- Some parts had to be improvised:
  - CSS cannot be extracted from masks in Figma,  
  - animations from prototypes were not visible (e.g., ellipse rotation),  
  - main button states were not described.  
- Colors for SVGs are hardcoded → possible issues with theme switching, but the company’s landing has only a dark theme.  
- Made a duplicate of the Figma for convenience:  
  - [My copy (design)](https://www.figma.com/design/mw5lb3y0TohX2yT1WyOP5f/TEST_DEXC--Copy-?node-id=1-83083&t=0cdllMT519uCFUe4-1)  
  - [My copy (prototype)](https://www.figma.com/proto/mw5lb3y0TohX2yT1WyOP5f/TEST_DEXC--Copy-?node-id=1-83083&t=pP1oDZQGEPAEzSYZ-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A83082)  
- Placed images into `public/` without structure (considered it non-priority).  
- Positioned tokens in the filters component algorithmically to avoid manual adjustments.  

---

## Notes
- The icon next to *Auto Trading!* is slightly misaligned:  
  - couldn’t export the original from Figma,  
  - made a custom one, though I could have reused the `AutorobotToggle` component.  
- In framer-motion I couldn’t implement `curve: gentle` from Figma. `type=string` cannot be combined with `type=tween`, and without tween `duration` doesn’t work.  
- Optimization suffers in some places:  
  - didn’t always use `transform`,  
  - remembered this too late, rewriting would take long,  
  - but the `Strategy` and `Trade` components are well optimized.  

---

## Future Improvements
- Improve project “system design”: less hardcode, more reusable components.  
- Refactor (structure of `public/`, tokens, animations).  
- Add button states.  
- Move SVG colors into the theme.  
- Optimize animations (use `transform` more often).  