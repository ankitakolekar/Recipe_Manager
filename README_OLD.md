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
   - Pav Bhaji (featured snack)
   - Chicken Biryani
   - Margherita Pizza
   - Creamy Alfredo Pasta
   - Chocolate Fudge Cake
   - Chicken Burger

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
- **Category Filter**: Filter by Biryani, Pizza, Burger, Pasta, Cake, or Other categories with custom dropdown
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
    "category": "snacks",                      // Category: biryani, pizza, burger, pasta, cake, other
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
    "image": "https://example.com/..."        // Image URL (string, can be empty or relative path)
  }
]
```

### Sample Recipe Categories
- **biryani**: Rice-based dishes (🍛)
- **pizza**: Pizza varieties (🍕)
- **burger**: Burger types (🍔)
- **pasta**: Pasta dishes (🍝)
- **cake**: Desserts and cakes (🍰)
- **snacks**: Snacks and street food
- **other**: Miscellaneous recipes (🧩)

## 🏗️ Technical Implementation

### File Structure
```
Recipe (1)/
├── index.html              # Main HTML structure with home view and modals
├── add-recipe-form.html    # Standalone add recipe form page
├── styles.css              # Main styling with responsive design and animations
├── add-recipe-form.css     # Specific styles for add recipe form
├── script.js               # Core JavaScript logic for CRUD, search, and UI
├── recipes-data.js         # Initial recipe data (6 pre-loaded recipes)
└── README.md               # Project documentation
```

### Key Technologies
- **HTML5**: Semantic markup, modal overlays, form validation attributes
- **CSS3**: Flexbox, Grid, custom dropdowns, animations, transitions, media queries
- **JavaScript (ES6+)**: 
  - localStorage API for data persistence
  - DOM manipulation and event handling
  - Dynamic content rendering
  - Array methods for filtering and searching
- **No frameworks**: Pure vanilla JavaScript, HTML, and CSS

### Modular JavaScript Structure (script.js)
- `initializeRecipes()`: Loads recipes from localStorage or initializes with default data from recipes-data.js
- `saveRecipes()`: Saves recipe array to localStorage with error handling
- `setupEventListeners()`: Attaches all event listeners for buttons, modals, forms, and filters
- `displayRecipes()`: Renders filtered recipe cards based on search and filter criteria
- `createRecipeCard()`: Generates HTML for individual recipe card
- `showRecipeDetail()`: Displays full recipe information in modal overlay
- `editRecipe()`: Populates form with existing recipe data for editing
- `deleteRecipe()`: Removes recipe with confirmation dialog
- `handleFormSubmit()`: Processes form data with validation for add/update operations
- `escapeHtml()`: Sanitizes user input to prevent XSS attacks

### Modal System
- **Recipe Detail Modal**: Full-screen overlay with recipe information
- **Add/Edit Recipe Modal**: Popup form with validation and dynamic title
- Click outside modal or close button to dismiss
- Body scroll locked when modal is open for better UX

### Custom Dropdown Components
- **Category Dropdown**: Custom-styled dropdown for filtering by dish category
- **Difficulty Dropdown**: Custom-styled dropdown for filtering by difficulty level
- Smooth animations and hover effects
- Click-outside detection to close dropdowns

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

1. **Image Loading**: External images may fail to load if URL is broken or blocked by CORS
   - Mitigation: Default placeholder image displays on error

2. **localStorage Quota**: Storing many large recipes may exceed browser storage limits
   - Mitigation: Try/catch blocks prevent app crashes; error messages displayed

3. **Data Loss Risk**: Clearing browser data or using incognito mode will lose all recipes
   - Mitigation: Users should manually backup important recipes (copy/paste)

4. **No Undo**: Deleting a recipe is permanent with no recovery option
   - Mitigation: Confirmation dialog before deletion

5. **Line Break Parsing**: Empty lines in ingredients/steps textarea are filtered out
   - Mitigation: Instructions indicate "one per line" format

6. **Browser Compatibility**: Older browsers (IE11) not fully supported
   - Mitigation: Modern browser required (noted in prerequisites)

## 🎨 Features Highlights

### User Experience
- ✅ Smooth animations and transitions
- ✅ Intuitive navigation between views
- ✅ Real-time search and filtering
- ✅ Visual feedback for all actions
- ✅ Responsive grid layout
- ✅ Color-coded difficulty badges
- ✅ Clear error messages
- ✅ Confirmation for destructive actions

### Code Quality
- ✅ Clean, organized folder structure
- ✅ Separate HTML, CSS, and JS files
- ✅ Modular JavaScript functions
- ✅ Comprehensive error handling
- ✅ Input sanitization (XSS prevention)
- ✅ Consistent naming conventions
- ✅ Comments for complex logic

## 📱 Responsive Breakpoints

- **Desktop**: > 768px (Multi-column grid)
- **Tablet**: 481px - 768px (Adjusted layout)
- **Mobile**: ≤ 480px (Single column, stacked elements)

## 🎯 Assessment Requirements Met

✅ Recipe Manager Web App with candidate's recipe as first record  
✅ All persistence using browser localStorage only  
✅ Home page with grid layout, recipe cards, search, and difficulty filter  
✅ Recipe Detail view with full information and edit/delete options  
✅ Add/Edit Recipe Form with client-side validation  
✅ Initial load inserts candidate's recipe + 3-5 sample recipes  
✅ Consistent JSON structure stored under "recipes" key  
✅ Full CRUD operations (Create, Read, Update, Delete)  
✅ Search by title functionality  
✅ Filter by difficulty (All/Easy/Medium/Hard)  
✅ Optional filter by max prep time  
✅ Responsive design for desktop and mobile  
✅ No CSS frameworks (custom CSS only)  
✅ Error handling and validation  
✅ Clear error messages  
✅ Graceful localStorage handling  
✅ Clean folder structure  
✅ Separate HTML/CSS/JS files  
✅ Modular JavaScript  
✅ No frontend frameworks  
✅ README with all required documentation  

---

**Developed as a Full-Stack Engineer Assessment Project**  
**Duration**: Designed to be completed within 10 hours  
**Technologies**: HTML5, CSS3, Vanilla JavaScript, localStorage API
