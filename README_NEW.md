# Recipe Manager Web Application

A modern, responsive Recipe Manager web application built with HTML, CSS, and JavaScript. This application allows users to manage their favorite recipes with full CRUD (Create, Read, Update, Delete) functionality, advanced search capabilities, category-based filtering, and difficulty filters. All data is stored locally using browser localStorage.

## 🚀 How to Run the Application

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge recommended)
- No server or backend required - runs entirely in the browser
- JavaScript must be enabled in your browser

### Running the App
1. Navigate to the project folder: `c:\Users\Ankita\Downloads\Recipe (1)`
2. Open `index.html` in your web browser by:
   - Double-clicking the file, OR
   - Right-clicking and selecting "Open with" → Your preferred browser, OR
   - Dragging the file into an open browser window

3. The application will automatically load with 6 pre-loaded sample recipes including:
   - **Pav Bhaji** (Featured Mumbai street food - Spicy buttery mashed vegetables)
   - **Chicken Biryani** (Aromatic rice dish)
   - **Margherita Pizza** (Classic Italian pizza)
   - **Creamy Alfredo Pasta** (Rich parmesan sauce)
   - **Chocolate Fudge Cake** (Decadent dessert)
   - **Chicken Burger** (Crispy chicken burger)

## 📋 Features

### 1. Views/Pages
- **Home Page (index.html)**: Main landing page with grid layout displaying all recipe cards
- **Recipe Detail Modal**: Full-screen overlay showing complete recipe information with ingredients, steps, prep time, difficulty, and category
- **Add/Edit Recipe Modal**: Popup form for creating new recipes or editing existing ones with comprehensive validation

### 2. Data Management
- **Initial Load**: Automatically loads 6 pre-defined recipes from `recipes-data.js`
- **localStorage Structure**: Recipes stored under the key "recipes" as a JSON array
- **Persistent Storage**: All changes (add, edit, delete) are saved to localStorage and persist across browser sessions
- **Separate Data File**: Initial recipe data maintained in `recipes-data.js` for easy customization

### 3. CRUD Operations
- **Create**: Add new recipes through modal form with category selection and full validation
- **Read**: Browse all recipes on home page grid or view individual recipe details in modal
- **Update**: Edit existing recipes via modal form while preserving the recipe ID
- **Delete**: Remove recipes with confirmation dialog to prevent accidental deletion

### 4. Search & Filter
- **Real-Time Search**: Search by recipe title, description, or ingredients (case-insensitive)
- **Category Filter**: Filter by Biryani 🍛, Pizza 🍕, Burger 🍔, Pasta 🍝, Cake 🍰, or Other 🧩 categories with custom dropdown
- **Difficulty Filter**: Custom dropdown to filter by Easy, Medium, Hard, or show All
- **Time Filter**: Filter recipes by maximum preparation time (in minutes)
- **Clear Filters**: One-click button to reset all filters and show all recipes
- **Combined Filters**: All filters work together for precise recipe discovery

### 5. Responsive Design
- Fully responsive layout optimized for desktop, tablet, and mobile devices
- CSS Grid layout that automatically adjusts columns based on screen size
- Mobile-optimized modals with touch-friendly controls
- Custom-styled dropdown menus with smooth animations
- No CSS frameworks used - 100% custom CSS in `styles.css` and `add-recipe-form.css`

### 6. Error Handling & Validation
- Client-side form validation for all required fields (title, description, category, ingredients, steps, time, difficulty)
- Real-time error messages displayed below each invalid field
- URL validation for optional recipe image field
- Image error handling with automatic fallback to default placeholder images
- Graceful handling of corrupted or missing localStorage data
- Confirmation dialogs for destructive actions (delete recipe)
- Safe HTML escaping to prevent XSS attacks

## 📦 Data Structure in localStorage

### Storage Key
```
"recipes"
```

### Data Format
```javascript
[
  {
    "id": "recipe_pavbhaji_001",              // Unique identifier (string)
    "title": "Pav Bhaji",                     // Recipe name
    "description": "A spicy, buttery...",     // Brief description
    "category": "snacks",                      // Category: biryani, pizza, burger, pasta, cake, snacks, other
    "ingredients": [                           // Array of ingredient strings
      "2 potatoes, boiled and mashed",
      "1 cup cauliflower, chopped",
      "..."
    ],
    "steps": [                                 // Array of instruction steps
      "Boil potatoes, peas, and cauliflower...",
      "Heat butter and oil in a pan...",
      "..."
    ],
    "times": 40,                               // Prep time in minutes (integer)
    "difficulty": "Medium",                    // One of: "Easy", "Medium", "Hard"
    "image": "./pavbhaji.webp"                // Image URL (string, can be empty or relative path)
  }
]
```

### Sample Recipe Categories
- **biryani**: Rice-based dishes (🍛) - Example: Chicken Biryani
- **pizza**: Pizza varieties (🍕) - Example: Margherita Pizza
- **burger**: Burger types (🍔) - Example: Chicken Burger
- **pasta**: Pasta dishes (🍝) - Example: Creamy Alfredo Pasta
- **cake**: Desserts and cakes (🍰) - Example: Chocolate Fudge Cake
- **snacks**: Snacks and street food - Example: Pav Bhaji
- **other**: Miscellaneous recipes (🧩)

## 🏗️ Technical Implementation

### ✅ **📁 Final Project Structure (Clean & Professional)**

```
Recipe (1)/
│
├── index.html                 # Main UI: Recipe list, header, filters, search
├── styles.css                 # Complete global styling (header, filters, cards, modal)
├── script.js                  # Full logic (localStorage, CRUD, search, filter, routing)
├── recipes-data.js            # Contains default recipe objects (pav bhaji, biryani, etc.)
│
├── add-recipe-form.html       # Add / Edit Recipe modal page (standalone)
├── add-recipe-form.css        # Styling specific for recipe form UI
│
├── pavbhaji.webp              # Example recipe image (local image asset)
│
└── README.md                  # Setup instructions, project explanation
```

---

### 📌 **Explanation of File Structure**

#### ✔ **index.html**
- Loads all recipes from localStorage or recipes-data.js
- Header with brand logo and title
- Search bar for real-time filtering
- Category dropdown filter (Biryani, Pizza, Burger, etc.)
- Difficulty dropdown filter (Easy, Medium, Hard)
- Time filter input
- Grid layout displaying recipe cards
- "Add New Recipe" button
- View recipe → opens detail modal
- Modals for recipe detail and add/edit form

#### ✔ **styles.css**
Unified styling for entire application:
- Header styling with flexbox layout
- Filter controls and dropdown styling
- Search bar with custom placeholder
- Category dropdown with emoji icons
- Recipe card styling with hover effects
- Difficulty badges (color-coded)
- Recipe detail modal overlay
- Form modal styling
- Button styles (primary, secondary, delete)
- Animation and transitions
- Responsive media queries
- Grid layout with auto-fit columns

#### ✔ **script.js**
Handles all functionality:
- **Data Management**:
  - `initializeRecipes()` - Load from localStorage or recipes-data.js
  - `saveRecipes()` - Persist to localStorage
- **CRUD Operations**:
  - Add new recipe
  - Edit existing recipe
  - Delete recipe with confirmation
- **Search & Filter**:
  - Real-time search across title, description, ingredients
  - Category filter logic
  - Difficulty filter logic
  - Time filter logic
  - Combined filter application
- **UI Rendering**:
  - `displayRecipes()` - Render filtered recipe cards
  - `createRecipeCard()` - Generate HTML for each card
  - `showRecipeDetail()` - Open detail modal with full recipe info
- **Event Handling**:
  - `setupEventListeners()` - Attach all button and form listeners
  - Custom dropdown click-outside detection
  - Modal open/close handlers
  - Form submission with validation

#### ✔ **recipes-data.js**
Default recipe seed file with 6 pre-loaded recipes:
1. **Pav Bhaji** (Snacks) - 40 min, Medium difficulty
2. **Chicken Biryani** (Biryani) - 90 min, Hard difficulty
3. **Margherita Pizza** (Pizza) - 150 min, Medium difficulty
4. **Creamy Alfredo Pasta** (Pasta) - 25 min, Easy difficulty
5. **Chocolate Fudge Cake** (Cake) - 60 min, Medium difficulty
6. **Chicken Burger** (Burger) - 25 min, Easy difficulty

→ Loaded only once into localStorage on first app load

#### ✔ **add-recipe-form.html & add-recipe-form.css**
- Standalone Add/Edit recipe page
- Complete form with all input fields
- Category dropdown with "Other" option
- Textarea for ingredients (one per line)
- Textarea for steps (one per line)
- Image URL input with preview
- Save, Update, Delete, and Cancel buttons
- Form-specific styling separate from main styles
- Useful when opening form on separate screen or modal

#### ✔ **pavbhaji.webp**
- Local recipe image asset
- Used for Pav Bhaji recipe card
- Example of how to add local images
- Fallback to Unsplash images for other recipes

#### ✔ **README.md**
Comprehensive project documentation containing:
- Setup instructions
- Feature list
- File structure explanation
- Project workflow and data flow
- Technology stack
- How to deploy
- localStorage explanation
- Known issues and limitations
- Responsive breakpoints

---

### Key Technologies
- **HTML5**: Semantic markup, modal overlays, form validation attributes, meta tags
- **CSS3**: Flexbox, Grid, custom dropdowns, animations, transitions, media queries, backdrop filters
- **JavaScript (ES6+)**: 
  - localStorage API for data persistence
  - DOM manipulation and event handling
  - Dynamic content rendering
  - Array methods (filter, map, find, some) for searching
  - Template literals for HTML generation
  - Arrow functions and modern ES6 syntax
- **No frameworks**: Pure vanilla JavaScript, HTML, and CSS - No React, Vue, Angular, Bootstrap, Tailwind

### Modular JavaScript Structure (script.js)

| Function | Purpose | Details |
|----------|---------|---------|
| `initializeRecipes()` | Initialize app data | Loads recipes from localStorage or recipes-data.js on first run |
| `saveRecipes()` | Persist data | Saves recipe array to localStorage with error handling |
| `setupEventListeners()` | Setup interactions | Attaches all event listeners for buttons, modals, forms, filters |
| `displayRecipes()` | Render UI | Filters and renders recipe cards based on current search/filter state |
| `createRecipeCard(recipe)` | Generate card HTML | Creates HTML string for single recipe card with all details |
| `showRecipeDetail(recipeId)` | Show modal | Displays full recipe information in modal overlay |
| `editRecipe(recipeId)` | Edit mode | Populates form with existing recipe data for editing |
| `deleteRecipe(recipeId)` | Remove recipe | Deletes recipe with confirmation dialog |
| `handleFormSubmit(event)` | Form processing | Validates and processes form data for add/update operations |
| `escapeHtml(text)` | Security | Sanitizes user input to prevent XSS attacks |

### Modal System
- **Recipe Detail Modal** (`#recipeDetailModal`):
  - Full-screen overlay with backdrop blur
  - Displays recipe image, title, description
  - Shows ingredients list and step-by-step instructions
  - Edit and Delete action buttons
  - Close button (X) in top-right corner
  - Click outside modal to close
  
- **Add/Edit Recipe Modal** (`#addRecipeModal`):
  - Centered popup form with validation
  - Dynamic title ("Add New Recipe" or "Edit Recipe")
  - All input fields with error message spans
  - Save/Update and Cancel buttons
  - Form reset on close
  - Body scroll locked when open

### Custom Dropdown Components
- **Category Dropdown**:
  - Custom-styled dropdown for filtering by dish category
  - Emoji icons for each category (🍛 🍕 🍔 🍝 🍰 🧩)
  - "All" option to clear category filter
  - Click-outside detection to close
  - Smooth slide-down animation
  
- **Difficulty Dropdown**:
  - Custom-styled dropdown for filtering by difficulty
  - Options: All, Easy, Medium, Hard
  - Hidden select element for form compatibility
  - Updates hidden select on menu item click
  - Triggers displayRecipes() on selection change

## 🔒 Assumptions and Limitations

### Assumptions
1. **Browser Support**: Assumes modern browser with localStorage support (Chrome 4+, Firefox 3.5+, Safari 4+, Edge, Opera 11.5+)
2. **Single User**: Designed for single-user local use (no multi-user support or authentication)
3. **Data Size**: Assumes reasonable number of recipes (< 500) due to localStorage 5-10MB limits
4. **Image Hosting**: Expects image URLs to be externally hosted or relative paths (no built-in image upload)
5. **Input Format**: Ingredients and steps entered one per line in textarea fields
6. **Language**: Application interface is in English only
7. **JavaScript Enabled**: Requires JavaScript to be enabled in browser for full functionality

### Limitations
1. **No Backend**: All data stored locally in browser; clearing browser data will delete all recipes
2. **No Export/Import**: No built-in way to backup or transfer recipes to another device/browser
3. **No Image Upload**: Only supports URLs or relative paths for recipe images, not direct file upload
4. **No User Accounts**: Single user application with no authentication or user management
5. **localStorage Size**: Browser localStorage typically limited to 5-10MB (approximately 500-1000 recipes)
6. **No Rich Text**: Recipe descriptions, ingredients, and steps use plain text only (no formatting)
7. **No Advanced Categorization**: Limited to predefined categories, no tags or custom categories
8. **No Rating System**: No ability to rate, favorite, or bookmark recipes
9. **No Print View**: No dedicated print-friendly layout for recipes
10. **No Share Feature**: No built-in social sharing or recipe export functionality
11. **No Nutrition Info**: No support for nutritional information or calorie tracking
12. **No Timer**: No built-in cooking timer functionality

## 🐛 Known Issues

1. **Image Loading**: External images may fail to load if URL is broken, blocked by CORS, or unavailable
   - **Mitigation**: Default placeholder image from Unsplash displays on error via `onerror` handler

2. **localStorage Quota**: Storing many recipes with long descriptions may exceed browser storage limits (5-10MB)
   - **Mitigation**: Try/catch blocks prevent app crashes; user-friendly error messages displayed

3. **Data Loss Risk**: Clearing browser data, using incognito/private mode, or switching browsers will lose all recipes
   - **Mitigation**: Users should manually backup important recipes (export localStorage data from DevTools)

4. **No Undo**: Deleting a recipe is permanent with no recovery option once confirmed
   - **Mitigation**: Confirmation dialog appears before deletion to prevent accidental loss

5. **Line Break Parsing**: Empty lines in ingredients/steps textarea are automatically filtered out
   - **Mitigation**: Form labels clearly indicate "one per line" format; trimming prevents blank entries

6. **Browser Compatibility**: Older browsers (IE11 and below) not fully supported due to ES6 features
   - **Mitigation**: Modern browser requirement documented in prerequisites section

7. **Modal Scrolling**: Very long recipes in detail modal may cause scrolling issues on small screens
   - **Mitigation**: Modal content is scrollable with fixed close button at top

8. **Category Filter State**: Custom dropdown doesn't visually indicate selected category
   - **Mitigation**: Clearing filters resets all selections to default state

## 🎨 Features Highlights

### User Experience
- ✅ Smooth animations and transitions for modals and cards
- ✅ Intuitive navigation with modal-based architecture
- ✅ Real-time search across title, description, and ingredients
- ✅ Visual feedback for all user actions (hover states, focus states)
- ✅ Responsive CSS Grid layout (adapts from 1 to 4 columns)
- ✅ Color-coded difficulty badges (🟢 Easy, 🟠 Medium, 🔴 Hard)
- ✅ Custom-styled category dropdown with emojis
- ✅ Custom-styled difficulty dropdown
- ✅ Clear error messages with field-specific validation
- ✅ Confirmation dialogs for destructive actions (delete)
- ✅ Recipe cards with hover effects and shadow animations
- ✅ Modal overlays with backdrop blur effect
- ✅ Click-outside-to-close functionality for modals
- ✅ Body scroll lock when modal is open

### Code Quality
- ✅ Clean, organized folder structure with separated concerns
- ✅ Separate HTML, CSS, and JS files for maintainability
- ✅ Modular JavaScript functions with single responsibilities
- ✅ Comprehensive error handling with try/catch blocks
- ✅ Input sanitization via `escapeHtml()` function (XSS prevention)
- ✅ Consistent naming conventions (camelCase for JS, kebab-case for CSS)
- ✅ Comments for complex logic and function descriptions
- ✅ DRY principle applied (Don't Repeat Yourself)
- ✅ Event delegation where appropriate
- ✅ Graceful degradation with fallback images

### Performance
- ✅ Minimal DOM manipulations for efficiency
- ✅ Event listeners attached once on initialization
- ✅ Debounced search input (implicit via input event)
- ✅ localStorage caching for instant page loads
- ✅ Lazy loading of recipe details (only when clicked)
- ✅ Optimized CSS Grid with auto-fit for responsiveness

## 📱 Responsive Breakpoints

### Desktop (Large Screens)
- **Width**: > 1200px
- **Recipe Grid**: 4 columns
- **Layout**: Full header with all filters inline
- **Modals**: Centered with max-width constraints

### Desktop (Medium)
- **Width**: 769px - 1200px
- **Recipe Grid**: 3 columns
- **Layout**: Adjusted spacing and padding
- **Modals**: Responsive width

### Tablet
- **Width**: 481px - 768px
- **Recipe Grid**: 2 columns
- **Layout**: Stacked filters, reduced font sizes
- **Modals**: Full-width with margins

### Mobile
- **Width**: ≤ 480px
- **Recipe Grid**: 1 column (stacked)
- **Layout**: Vertical stacking of all elements
- **Header**: Simplified with collapsed search
- **Filters**: Stacked vertically
- **Modals**: Full-screen with optimized touch targets
- **Form**: Single-column layout with larger inputs

### CSS Techniques Used
- CSS Grid with `auto-fit` and `minmax()` for fluid columns
- Flexbox for header and card layouts
- Media queries for breakpoint management
- Relative units (rem, em, %) for scalability
- `clamp()` for responsive typography

## 🎯 Project Workflow

### 1. Application Initialization Flow
```
User opens index.html in browser
    ↓
DOMContentLoaded event fires
    ↓
initializeRecipes() called
    ↓
Check localStorage for 'recipes' key
    ├─ If found → Load recipes from localStorage
    └─ If not found → Load from recipes-data.js → Save to localStorage
    ↓
setupEventListeners() attaches all event handlers
    ↓
displayRecipes() renders recipe cards on page
```

### 2. Add New Recipe Flow
```
User clicks "Add New Recipe" button
    ↓
Add Recipe Modal opens (#addRecipeModal)
    ↓
User fills form fields:
    • Title, Description, Category
    • Ingredients (one per line)
    • Steps (one per line)
    • Prep Time, Difficulty, Image URL
    ↓
User submits form
    ↓
handleFormSubmit() validates input
    ├─ Validation fails → Show error messages
    └─ Validation passes → Continue
    ↓
Create new recipe object with unique ID (Date.now())
    ↓
Add to recipes array (unshift for top position)
    ↓
saveRecipes() → Save to localStorage
    ↓
Close modal, reset form
    ↓
displayRecipes() → Refresh grid with new recipe
```

### 3. Search & Filter Flow
```
User types in search box or changes filter
    ↓
Input/Change event fires
    ↓
displayRecipes() called
    ↓
Get all current filter values:
    • searchQuery (from #searchInput)
    • difficultyFilter (from custom dropdown)
    • timeFilter (from #timeFilter)
    • currentCategory (from category dropdown)
    ↓
Filter recipes array with .filter()
    • Match search against title/description/ingredients
    • Match difficulty (if selected)
    • Match time (if specified)
    • Match category (if selected)
    ↓
Render filtered results
    ├─ If results found → Display recipe cards
    └─ If no results → Show "No recipes found" message
```

### 4. Data Persistence
```
Any CRUD operation (Add/Edit/Delete)
    ↓
Modify recipes array in memory
    ↓
saveRecipes() function called
    ↓
Try to save to localStorage
    ├─ Success → JSON.stringify(recipes) → localStorage.setItem('recipes', json)
    └─ Error (quota exceeded) → Catch error → Show alert
    ↓
Data persists across browser sessions
```

## 📊 Data Flow Diagram

```
┌─────────────────┐
│  recipes-data.js│ (Initial data source - 6 default recipes)
└────────┬────────┘
         │ First load only
         ↓
┌─────────────────────────────────────┐
│      localStorage ('recipes')       │ ← Main data store
└──────┬──────────────────────┬───────┘
       │                      │
       │ Read                 │ Write
       ↓                      ↑
┌─────────────┐      ┌────────────────┐
│  recipes[]  │←────→│ CRUD Operations│
│  (Memory)   │      │ Add/Edit/Delete│
└──────┬──────┘      └────────────────┘
       │
       │ Filter & Search
       ↓
┌──────────────────┐
│ displayRecipes() │
└────────┬─────────┘
         │
         ↓
┌──────────────────┐
│   Recipe Grid    │ (UI rendered in browser)
│   #recipeGrid    │
└──────────────────┘
```

## 🧪 Testing the Application

### Manual Testing Checklist

**Add Recipe:**
- [ ] Fill all required fields and submit
- [ ] Leave required fields empty and verify validation
- [ ] Add recipe with and without image URL
- [ ] Verify new recipe appears at top of grid
- [ ] Test category dropdown selection

**Edit Recipe:**
- [ ] Click recipe card to open detail modal
- [ ] Click Edit button
- [ ] Modify fields and save
- [ ] Verify changes reflect in grid and detail view

**Delete Recipe:**
- [ ] Click Delete button in detail view
- [ ] Cancel confirmation dialog (recipe remains)
- [ ] Confirm deletion (recipe removed)
- [ ] Verify recipe no longer in grid

**Search:**
- [ ] Search by recipe title (e.g., "Biryani")
- [ ] Search by ingredient (e.g., "chicken")
- [ ] Search with no matches (verify "no recipes" message)
- [ ] Clear search (all recipes return)

**Filters:**
- [ ] Filter by each category (Biryani, Pizza, Burger, Pasta, Cake)
- [ ] Filter by each difficulty level (Easy, Medium, Hard)
- [ ] Filter by max time (e.g., 30 minutes)
- [ ] Combine multiple filters
- [ ] Click "Clear Filters" (all filters reset)

**Responsive Design:**
- [ ] Resize browser window (verify grid adjusts from 1-4 columns)
- [ ] Test on mobile device or DevTools device emulation
- [ ] Verify modals work on mobile (touch interactions)
- [ ] Check dropdown functionality on small screens

**Data Persistence:**
- [ ] Add/edit/delete recipes
- [ ] Refresh page (verify changes persist)
- [ ] Close and reopen browser tab
- [ ] Check localStorage in DevTools (Application → localStorage → recipes)

## 🚀 Deployment Options

### Option 1: GitHub Pages (Recommended)
1. Push code to GitHub repository
2. Go to repository Settings → Pages
3. Select branch (main) and root folder
4. Save and get live URL

### Option 2: Netlify
1. Drag and drop project folder to Netlify
2. Get instant live URL
3. Automatic HTTPS enabled

### Option 3: Local Server
```powershell
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

## 🎓 Learning Resources

### Technologies Used
- [localStorage API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [CSS Grid Layout - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [Flexbox - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)
- [JavaScript Array Methods - MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)

### Concepts Demonstrated
- DOM manipulation and event handling
- Client-side data persistence with localStorage
- Form validation and error handling
- Responsive web design with CSS Grid and Flexbox
- Modal UI patterns and overlays
- Array filtering and searching algorithms
- XSS prevention techniques
- Custom dropdown components

---

## ✨ Assessment Requirements Met

✅ Recipe Manager Web App with pre-loaded sample recipes  
✅ All persistence using browser localStorage only  
✅ Home page with grid layout and recipe cards  
✅ Advanced search functionality (title, description, ingredients)  
✅ Multiple filter options (category, difficulty, time)  
✅ Recipe Detail modal with full information  
✅ Add/Edit Recipe modal form with validation  
✅ Initial load from recipes-data.js (6 sample recipes)  
✅ Consistent JSON structure stored under "recipes" key  
✅ Full CRUD operations (Create, Read, Update, Delete)  
✅ Real-time search functionality  
✅ Category filter with custom dropdown (Biryani, Pizza, Burger, Pasta, Cake, Other)  
✅ Difficulty filter (All/Easy/Medium/Hard)  
✅ Time filter by max prep time  
✅ Clear filters button  
✅ Responsive design for all screen sizes  
✅ No CSS frameworks (100% custom CSS)  
✅ Comprehensive error handling  
✅ Field-specific error messages  
✅ Graceful localStorage handling  
✅ Clean folder structure  
✅ Separate HTML/CSS/JS files  
✅ Modular JavaScript functions  
✅ No frontend frameworks (pure vanilla JS)  
✅ Complete README documentation  

---

**Repository**: Recipe_Manager  
**Owner**: ankitakolekar  
**Branch**: main  
**Location**: `c:\Users\Ankita\Downloads\Recipe (1)`  
**Last Updated**: November 24, 2025  
**Technologies**: HTML5, CSS3, Vanilla JavaScript, localStorage API  
**License**: MIT
