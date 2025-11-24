# 🍳 Recipe Manager Web Application

A modern, responsive Recipe Manager built with vanilla HTML, CSS, and JavaScript. Manage recipes with full CRUD functionality, advanced search, category filters, and localStorage persistence.

## 🚀 Quick Start

1. Navigate to: `c:\Users\Ankita\Downloads\Recipe (1)`
2. Open `index.html` in your browser
3. Start managing your recipes!

**Pre-loaded with 6 sample recipes**: Pav Bhaji, Chicken Biryani, Margherita Pizza, Creamy Alfredo Pasta, Chocolate Fudge Cake, Chicken Burger

## ✨ Features

- ✅ **CRUD Operations** - Create, Read, Update, Delete recipes
- ✅ **Real-Time Search** - Search by title, description, or ingredients
- ✅ **Smart Filters** - Category, difficulty level, and prep time filters
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **localStorage** - All data persists locally in browser
- ✅ **No Backend Required** - 100% client-side application

## 📁 Project Structure

```
Recipe (1)/
├── index.html              # Main application
├── styles.css              # Global styling
├── script.js               # Core logic
├── recipes-data.js         # Default recipes (6 samples)
├── add-recipe-form.html    # Standalone form page
├── add-recipe-form.css     # Form styling
├── pavbhaji.webp          # Local image example
└── README.md              # This file
```

## 🎨 Customization

### Change Default Recipes
Edit `recipes-data.js`:
```javascript
const recipesData = [
  {
    id: "recipe_001",
    title: "Your Recipe",
    category: "pasta", // biryani, pizza, burger, pasta, cake, snacks, other
    ingredients: ["Item 1", "Item 2"],
    steps: ["Step 1", "Step 2"],
    times: 30,
    difficulty: "Easy", // Easy, Medium, Hard
    image: "./your-image.jpg"
  }
];
```

### Change Colors
Edit `styles.css`:
```css
:root {
  --primary-color: #e23744;    /* Main color */
  --primary-hover: #c72a35;    /* Hover color */
}
```

### Add New Category
1. Update dropdown in `index.html`
2. Update form in `add-recipe-form.html`
3. Add recipes with new category in `recipes-data.js`

## 💾 Data Structure

```javascript
{
  "id": "recipe_001",
  "title": "Recipe Name",
  "description": "Brief description",
  "category": "pasta",
  "ingredients": ["2 cups flour", "1 cup water"],
  "steps": ["Mix ingredients", "Cook for 20 minutes"],
  "times": 30,              // minutes
  "difficulty": "Easy",
  "image": "./image.jpg"
}
```

**Storage Key**: `recipes` (localStorage)

## 🔧 Technologies

- **HTML5** - Semantic markup, modals, form validation
- **CSS3** - Grid, Flexbox, animations, responsive design
- **JavaScript (ES6+)** - localStorage, DOM manipulation, event handling
- **No Frameworks** - Pure vanilla code, no dependencies

## 📱 Responsive Breakpoints

- **Desktop Large**: > 1200px (4 columns)
- **Desktop**: 769-1200px (3 columns)
- **Tablet**: 481-768px (2 columns)
- **Mobile**: ≤ 480px (1 column)

## 🚀 Deployment

**GitHub Pages:**
```bash
git add .
git commit -m "Deploy Recipe Manager"
git push origin main
# Enable in Settings → Pages
```

**Local Server:**
```powershell
python -m http.server 8000
# or
npx serve
```

## 🐛 Known Issues

1. **Image Loading** - External URLs may fail (CORS). Use Unsplash or local images.
2. **Data Loss** - Clearing browser data deletes recipes. Backup via DevTools → localStorage.
3. **Browser Support** - Requires modern browser (Chrome, Firefox, Safari, Edge).

## 📝 License

MIT License - Free to use and modify

---

**Repository**: Recipe_Manager | **Owner**: ankitakolekar | **Updated**: November 2025
