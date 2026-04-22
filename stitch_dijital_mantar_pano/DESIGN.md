---
name: Tactile Pinboard
colors:
  surface: '#fdf9f1'
  surface-dim: '#dddad2'
  surface-bright: '#fdf9f1'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3eb'
  surface-container: '#f1ede5'
  surface-container-high: '#ece8e0'
  surface-container-highest: '#e6e2da'
  on-surface: '#1c1c17'
  on-surface-variant: '#484739'
  inverse-surface: '#31302b'
  inverse-on-surface: '#f4f0e8'
  outline: '#797867'
  outline-variant: '#cac7b4'
  surface-tint: '#616207'
  primary: '#616207'
  on-primary: '#ffffff'
  primary-container: '#fdfd96'
  on-primary-container: '#74751d'
  inverse-primary: '#cbcb6a'
  secondary: '#874f4c'
  on-secondary: '#ffffff'
  secondary-container: '#ffb7b2'
  on-secondary-container: '#7b4542'
  tertiary: '#356572'
  on-tertiary: '#ffffff'
  tertiary-container: '#edfaff'
  on-tertiary-container: '#497886'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e8e883'
  primary-fixed-dim: '#cbcb6a'
  on-primary-fixed: '#1d1d00'
  on-primary-fixed-variant: '#494900'
  secondary-fixed: '#ffdad7'
  secondary-fixed-dim: '#fcb4b0'
  on-secondary-fixed: '#360e0d'
  on-secondary-fixed-variant: '#6b3836'
  tertiary-fixed: '#baeafa'
  tertiary-fixed-dim: '#9ecede'
  on-tertiary-fixed: '#001f27'
  on-tertiary-fixed-variant: '#1a4d5a'
  background: '#fdf9f1'
  on-background: '#1c1c17'
  surface-variant: '#e6e2da'
typography:
  display-lg:
    fontFamily: Epilogue
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Epilogue
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: BeVietnamPro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: BeVietnamPro
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  note-handwritten:
    fontFamily: BeVietnamPro
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  note-padding: 24px
  gutter: 32px
  margin-safe: 40px
---

## Brand & Style
This design system is built around a **Tactile Skeuomorphic** aesthetic, reimagining the traditional physical bulletin board for a modern digital space. The personality is creative, organic, and approachable, aiming to evoke a sense of organized chaos and personal touch. 

The target audience includes creative professionals, educators, and collaborative teams who value a non-linear, visual way of organizing information. The UI utilizes realistic textures—specifically cork and light wood grains—combined with "post-it" style notes to create a nostalgic yet functional environment. Motion and slight imperfections, like rotated elements, are intentional to reduce digital rigidity and encourage interaction.

## Colors
The palette is divided into "Surface" colors (the board) and "Note" colors (the pastel post-its). 

- **Surface Neutral:** A warm, textured off-white/beige that mimics light cork or birch wood.
- **Post-it Pastels:** These are functional hues used for categorizing content. 
    - **Yellow (#FDFD96):** Default/General notes.
    - **Pink (#FFB7B2):** Urgent/Personal items.
    - **Blue (#B2E2F2):** Ideas/References.
    - **Green (#B2F2BB):** Tasks/Completed items.
- **Ink Contrast:** A deep brown-charcoal (#4A3728) is used for typography instead of pure black to maintain the warm, organic feel.

## Typography
The system uses a pairing of **Epilogue** and **BeVietnamPro**. 

- **Epilogue:** Used for headings and structural labels. Its geometric yet slightly quirky nature complements the creative theme.
- **BeVietnamPro:** Chosen for body text and "note" content for its extreme readability and warmth. 
- **The "Handwritten" Feel:** While keeping to clean sans-serifs for accessibility, the design system utilizes specific weights and italics (BeVietnamPro Medium Italic) to simulate the casual look of a felt-tip pen on a sticky note.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a "Masonry" twist. Unlike traditional linear grids, elements are allowed to overlap slightly or sit at varying heights to mimic a real pinboard.

- **Note Containers:** Standardized 1:1 or 4:3 aspect ratios.
- **Rhythm:** An 8px base unit drives all padding and margins.
- **Organic Placement:** Elements are programmatically offset using a random translation (2-4px) and rotation (-2deg to 2deg) to break the "web" feel and reinforce the tactile metaphor.

## Elevation & Depth
Depth is the core of this design system. It is achieved through **Ambient Shadows** and **Rotation**.

- **Note Elevation:** Every "note" card uses two shadows. A sharp, high-opacity shadow near the top (the "pin" area) and a softer, diffused shadow at the bottom to suggest the paper is peeling away from the board.
- **Layering:** Active or "dragged" notes increase their shadow spread and rotation, moving up in the Z-index.
- **The Board:** The background uses a subtle CSS noise texture or SVG pattern to simulate cork grain, providing a low-contrast, non-distracting foundation for the floating notes.

## Shapes
The shape language is primarily **Soft (0.25rem)**. 

Post-it notes in reality have sharp corners, but to maintain a modern "UI" feel, a very slight rounding is applied to prevent the interface from feeling aggressive. Larger board sections or UI containers use "Soft" corners, while interactive elements like buttons use "Pill-shaped" profiles to distinguish them from the "content" notes.

## Components

### The Note Card
The central component. It features a solid pastel background, a subtle paper texture overlay, and a random rotation between -1.5 and +1.5 degrees. On hover, the note straightens (0 deg) and lifts higher.

### Pins & Tacks
Instead of traditional radio buttons or markers, small circular "pin" elements are used to indicate selected states or "pinned" content at the top of the board.

### Buttons
Buttons are styled to look like embossed plastic labels or high-contrast tape. They use a bolder version of the secondary or tertiary color and high-contrast typography.

### Input Fields
Inputs are styled as "blank lines" on the notes or as "minimalist labels." When a user clicks to edit a note, the card expands slightly, and the background changes to a brighter version of its color to indicate focus.

### The "Tape" Chip
Contextual tags or categories are displayed as semi-transparent "Washi Tape" strips placed across the corners of the notes, using a low-opacity version of the accent colors.