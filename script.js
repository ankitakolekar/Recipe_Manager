let recipes = [];
let currentCategory = '';
let currentDifficulty = '';
let editingRecipeId = null;

// Favorite functionality
const STORAGE_FAVORITES = 'favoriteRecipes';

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_FAVORITES) || '[]';
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveFavorites(arr) {
  localStorage.setItem(STORAGE_FAVORITES, JSON.stringify(arr));
  updateFavoriteCount();
}

function isFavorite(recipeId) {
  const favorites = loadFavorites();
  return favorites.some(f => f.id === recipeId);
}

function toggleFavorite(recipe) {
  const favorites = loadFavorites();
  const index = favorites.findIndex(f => f.id === recipe.id);
  
  if (index >= 0) {
    // Remove from favorites
    favorites.splice(index, 1);
    saveFavorites(favorites);
    return false;
  } else {
    // Add to favorites
    favorites.push(recipe);
    saveFavorites(favorites);
    return true;
  }
}

function updateFavoriteCount() {
  const favCount = document.getElementById('favCount');
  if (favCount) {
    const favorites = loadFavorites();
    favCount.textContent = favorites.length;
    favCount.style.display = favorites.length > 0 ? 'inline-flex' : 'none';
  }
}

// Cart functionality
const STORAGE_CART = 'recipeCart';

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART) || '[]';
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = loadCart();
  const totalItems = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  
  const countElements = document.querySelectorAll('.cart-count');
  countElements.forEach(el => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? 'flex' : 'none';
  });
}

function addToCart(recipe) {
  const cart = loadCart();
  const existing = cart.find(item => item.id === recipe.id);
  
  if (existing) {
    existing.quantity = (Number(existing.quantity) || 1) + 1;
  } else {
    cart.push({
      ...recipe,
      quantity: 1,
      price: recipe.price || Math.floor(Math.random() * 300) + 100 // Random price if not set
    });
  }
  
  saveCart(cart);
  showCartNotification(recipe.title);
}

function showCartNotification(recipeName) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
    z-index: 1000;
    animation: slideIn 0.3s ease;
    max-width: 300px;
  `;
  notification.innerHTML = `
    <div style="font-weight: 600; margin-bottom: 0.25rem;">✅ Added to Cart!</div>
    <div style="font-size: 0.9rem; opacity: 0.9;">${recipeName}</div>
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}


// Initialize application
document.addEventListener('DOMContentLoaded', () => {
  initializeRecipes();
  setupEventListeners();
  displayRecipes();
  updateFavoriteCount();
  updateCartCount(); // Initialize cart count
  
  // Check if we need to open a specific recipe (from favorites page)
  const viewRecipeId = localStorage.getItem('viewRecipeId');
  if (viewRecipeId) {
    localStorage.removeItem('viewRecipeId');
    setTimeout(() => showRecipeDetail(viewRecipeId), 100);
  }
});

// Load recipes from localStorage or default data
function initializeRecipes() {
  try {
    const stored = localStorage.getItem('recipes');
    if (stored) {
      recipes = JSON.parse(stored);
    } else if (typeof recipesData !== 'undefined' && Array.isArray(recipesData)) {
      recipes = JSON.parse(JSON.stringify(recipesData));
      saveRecipes();
    } else {
      recipes = [];
    }
  } catch (err) {
    console.error('Failed to initialize recipes:', err);
    recipes = [];
  }
}

// Save recipes to localStorage
function saveRecipes() {
  try {
    localStorage.setItem('recipes', JSON.stringify(recipes));
  } catch (err) {
    console.error('Failed to save recipes:', err);
    alert('Failed to save recipes. Storage might be full.');
  }
}

// Setup all event listeners
function setupEventListeners() {
  // Search
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', displayRecipes);
  }

  // Filters
  const difficultyFilter = document.getElementById('difficultyFilter');
  const timeFilter = document.getElementById('timeFilter');
  if (difficultyFilter) difficultyFilter.addEventListener('change', displayRecipes);
  if (timeFilter) timeFilter.addEventListener('input', displayRecipes);

  // Difficulty dropdown
  const difficultyBtn = document.getElementById('difficultyDropdownBtn');
  const difficultyMenu = document.getElementById('difficultyDropdownMenu');
  const difficultyDropdown = difficultyBtn?.closest('.category-dropdown');
  
  if (difficultyBtn && difficultyMenu && difficultyDropdown) {
    difficultyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      difficultyMenu.classList.toggle('show-menu');
    });

    // Difficulty menu items
    const difficultyItems = difficultyMenu.querySelectorAll('.category-menu-item');
    difficultyItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        // Get difficulty and update filter
        const difficulty = item.dataset.difficulty || '';
        currentDifficulty = difficulty;
        
        // Update hidden select if it exists
        if (difficultyFilter) {
          difficultyFilter.value = difficulty;
        }
        
        // Hide dropdown
        difficultyMenu.classList.remove('show-menu');
        
        // Display filtered recipes
        displayRecipes();
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!difficultyBtn.contains(e.target) && !difficultyMenu.contains(e.target)) {
        difficultyMenu.classList.remove('show-menu');
      }
    });
  }

 

  // Category dropdown
  const categoryBtn = document.getElementById('categoryDropdownBtn');
  const categoryMenu = document.getElementById('categoryDropdownMenu');
  const categoryDropdown = categoryBtn?.closest('.category-dropdown');
  
  if (categoryBtn && categoryMenu && categoryDropdown) {
    categoryBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      categoryMenu.classList.toggle('show-menu');
    });

    // Category menu items
    const categoryItems = categoryMenu.querySelectorAll('.category-menu-item');
    categoryItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        // Get category and update filter
        const category = item.dataset.dish || '';
        currentCategory = category;
        
        // Hide dropdown
        categoryMenu.classList.remove('show-menu');
        
        // Display filtered recipes
        displayRecipes();
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!categoryBtn.contains(e.target) && !categoryMenu.contains(e.target)) {
        categoryMenu.classList.remove('show-menu');
      }
    });
  }

  // Clear filters
  const clearBtn = document.getElementById('clearFilters');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (difficultyFilter) difficultyFilter.value = '';
      if (timeFilter) timeFilter.value = '';
      currentCategory = '';
      currentDifficulty = '';
      displayRecipes();
    });
  }

  // Add recipe button
  const addBtn = document.getElementById('addRecipeBtn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const modal = document.getElementById('addRecipeModal');
      if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
    });
  }

  // Close modal buttons
  const closeModal = document.getElementById('closeFormModal');
  const cancelModal = document.getElementById('cancelFormModal');
  
  if (closeModal) {
    closeModal.addEventListener('click', () => {
      const modal = document.getElementById('addRecipeModal');
      if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('recipeForm')?.reset();
      }
    });
  }

  if (cancelModal) {
    cancelModal.addEventListener('click', () => {
      const modal = document.getElementById('addRecipeModal');
      if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('recipeForm')?.reset();
      }
    });
  }

  // Close modal when clicking outside
  const modal = document.getElementById('addRecipeModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('recipeForm')?.reset();
      }
    });
  }

  // Close detail modal buttons
  const closeDetailModal = document.getElementById('closeDetailModal');
  const detailModal = document.getElementById('recipeDetailModal');
  
  if (closeDetailModal && detailModal) {
    closeDetailModal.addEventListener('click', () => {
      detailModal.style.display = 'none';
      document.body.style.overflow = 'auto';
    });

    // Close detail modal when clicking outside
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) {
        detailModal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  }

  // Back buttons
  const backFromDetail = document.getElementById('backToHomeFromDetail');
  const backFromForm = document.getElementById('backToHomeFromForm');
  if (backFromDetail) backFromDetail.addEventListener('click', showHome);
  if (backFromForm) backFromForm.addEventListener('click', showHome);

  // Form submission
  const recipeForm = document.getElementById('recipeForm');
  if (recipeForm) {
    recipeForm.addEventListener('submit', handleFormSubmit);
  }
}

// Display filtered recipes
function displayRecipes() {
  const searchQuery = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const difficultyFilter = currentDifficulty || document.getElementById('difficultyFilter')?.value || '';
  const timeFilter = parseInt(document.getElementById('timeFilter')?.value) || Infinity;

  const filtered = recipes.filter(recipe => {
    // normalize values to avoid calling methods on undefined
    const title = (recipe.title || '').toString();
    const description = (recipe.description || '').toString();
    const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];

    const matchesSearch = !searchQuery ||
      title.toLowerCase().includes(searchQuery) ||
      description.toLowerCase().includes(searchQuery) ||
      ingredients.some(i => (i || '').toLowerCase().includes(searchQuery));
    
    const matchesDifficulty = !difficultyFilter || recipe.difficulty === difficultyFilter;
    const recipeTime = (typeof recipe.times === 'number') ? recipe.times : parseInt(recipe.times) || 0;
    const matchesTime = recipeTime <= timeFilter;
    const matchesCategory = !currentCategory || recipe.category === currentCategory;

    return matchesSearch && matchesDifficulty && matchesTime && matchesCategory;
  });

  const recipeGrid = document.getElementById('recipeGrid');
  if (!recipeGrid) return;

  if (filtered.length === 0) {
    recipeGrid.innerHTML = '<div class="no-recipes"><p>No recipes found. Try adjusting your filters!</p></div>';
    return;
  }

  recipeGrid.innerHTML = filtered.map(recipe => createRecipeCard(recipe)).join('');

  // Add click listeners to cards
  recipeGrid.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't trigger card click if clicking the View button
      if (!e.target.classList.contains('btn-view')) {
        const recipeId = card.dataset.id;
        showRecipeDetail(recipeId);
      }
    });
  });
}

// Create recipe card HTML
function createRecipeCard(recipe) {
  const defaultImage = 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600';
  const difficultyClass = recipe.difficulty ? recipe.difficulty.toLowerCase() : 'medium';
  const isFav = isFavorite(recipe.id);
  const heartIcon = isFav ? '❤️' : '🤍';
  const price = recipe.price || Math.floor(Math.random() * 300) + 100;
  
  return `
    <article class="recipe-card" data-id="${recipe.id}">
      <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavoriteCard('${recipe.id}')" title="${isFav ? 'Remove from favorites' : 'Add to favorites'}">
        ${heartIcon}
      </button>
      <img src="${recipe.image || defaultImage}" alt="${escapeHtml(recipe.title)}" class="recipe-img" onerror="this.src='${defaultImage}'">
      <div class="recipe-card-body">
        <h3 class="recipe-title">${escapeHtml(recipe.title)}</h3>
        <p class="recipe-desc">${escapeHtml(recipe.description || 'No description available')}</p>
        <div class="recipe-info-row">
          <span class="time-badge">⏱️ ${recipe.times || 0} min</span>
          <span class="difficulty-badge ${difficultyClass}">${recipe.difficulty || 'Medium'}</span>
          <div class="recipe-price">₹${price}</div>
        </div>
        <div class="recipe-actions">
          <button class="btn-view" onclick="event.stopPropagation(); showRecipeDetail('${recipe.id}')">View Recipe</button>
          <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart({id:'${recipe.id}', title:'${escapeHtml(recipe.title)}', price:${price}, image:'${recipe.image || defaultImage}', category:'${recipe.category || 'other'}', difficulty:'${recipe.difficulty || 'Medium'}', times:${recipe.times || 0}})">🛒 Add</button>
        </div>
      </div>
    </article>
  `;
}

// Toggle favorite from card
function toggleFavoriteCard(recipeId) {
  const recipe = recipes.find(r => r.id === recipeId);
  if (recipe) {
    toggleFavorite(recipe);
    displayRecipes(); // Refresh to update heart icon
  }
}

// Show recipe detail
function showRecipeDetail(recipeId) {
  const recipe = recipes.find(r => r.id === recipeId);
  if (!recipe) {
    alert('Recipe not found!');
    return;
  }

  const defaultImage = 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600';
  const difficultyClass = recipe.difficulty ? recipe.difficulty.toLowerCase() : 'medium';
  const isFav = isFavorite(recipe.id);

  const detailContent = document.getElementById('recipeDetailContent');
  const detailModal = document.getElementById('recipeDetailModal');
  
  if (!detailContent || !detailModal) return;

  detailContent.innerHTML = `
    <div class="detail-header">
      <img src="${recipe.image || defaultImage}" alt="${escapeHtml(recipe.title)}" class="detail-img" onerror="this.src='${defaultImage}'">
      <div class="detail-header-content">
        <h2>${escapeHtml(recipe.title)}</h2>
        <p class="detail-desc">${escapeHtml(recipe.description || 'A delicious recipe to try')}</p>
        <div class="detail-meta">
          <span class="time-badge" style="background: rgba(255,255,255,0.25); padding: 8px 16px; border-radius: 20px; font-weight: 600;">⏱️ ${recipe.times || 0} min</span>
          <span class="difficulty-badge ${difficultyClass}" style="padding: 8px 16px; border-radius: 20px; font-weight: 600;">${recipe.difficulty || 'Medium'}</span>
          ${recipe.category ? `<span class="category-badge" style="background: rgba(255,255,255,0.25); padding: 8px 16px; border-radius: 20px; font-weight: 600; text-transform: capitalize;">${escapeHtml(recipe.category)}</span>` : ''}
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h3>🥗 Ingredients</h3>
      <ul>
        ${recipe.ingredients ? recipe.ingredients.map(ing => `<li>${escapeHtml(ing)}</li>`).join('') : '<li>No ingredients listed</li>'}
      </ul>
    </div>

    <div class="detail-section">
      <h3>👨‍🍳 Instructions</h3>
      <ol>
        ${recipe.steps ? recipe.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('') : '<li>No instructions provided</li>'}
      </ol>
    </div>

    <div class="detail-actions">
      <button class="btn btn-favorite-detail ${isFav ? 'active' : ''}" onclick="toggleFavoriteDetail('${recipe.id}')">
        ${isFav ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
      </button>
      <button class="btn btn-edit" onclick="editRecipe('${recipe.id}')">✏️ Edit Recipe</button>
      <button class="btn btn-delete" onclick="deleteRecipe('${recipe.id}')">🗑️ Delete Recipe</button>
    </div>
  `;

  detailModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

// Toggle favorite from detail modal
function toggleFavoriteDetail(recipeId) {
  const recipe = recipes.find(r => r.id === recipeId);
  if (recipe) {
    toggleFavorite(recipe);
    showRecipeDetail(recipeId); // Refresh modal
  }
}

// Show add recipe form
function showAddRecipeForm() {
  editingRecipeId = null;
  const form = document.getElementById('recipeForm');
  if (form) {
    form.reset();
    form.querySelector('h2').textContent = 'Add New Recipe';
  }

  document.getElementById('homeView').style.display = 'none';
  document.getElementById('recipeDetail').style.display = 'none';
  document.getElementById('addRecipeForm').style.display = 'block';
}

// Edit recipe
function editRecipe(recipeId) {
  const recipe = recipes.find(r => r.id === recipeId);
  if (!recipe) return;

  editingRecipeId = recipeId;
  const form = document.getElementById('recipeForm');
  if (!form) return;

  // Close detail modal
  const detailModal = document.getElementById('recipeDetailModal');
  if (detailModal) {
    detailModal.style.display = 'none';
  }

  // Open add recipe modal with existing data
  const addModal = document.getElementById('addRecipeModal');
  const formTitle = document.getElementById('formTitle');
  
  if (formTitle) formTitle.textContent = 'Edit Recipe';
  
  document.getElementById('recipeTitle').value = recipe.title || '';
  document.getElementById('recipeDescription').value = recipe.description || '';
  document.getElementById('recipeCategory').value = recipe.category || '';
  document.getElementById('recipeIngredients').value = recipe.ingredients ? recipe.ingredients.join('\n') : '';
  document.getElementById('recipeSteps').value = recipe.steps ? recipe.steps.join('\n') : '';
  document.getElementById('recipeTimes').value = recipe.times || '';
  document.getElementById('recipeDifficulty').value = recipe.difficulty || '';
  document.getElementById('recipeImage').value = recipe.image || '';

  if (addModal) {
    addModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

// Delete recipe
function deleteRecipe(recipeId) {
  if (!confirm('Are you sure you want to delete this recipe?')) return;

  recipes = recipes.filter(r => r.id !== recipeId);
  saveRecipes();
  
  // Close the detail modal
  const detailModal = document.getElementById('recipeDetailModal');
  if (detailModal) {
    detailModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
  
  displayRecipes();
  alert('Recipe deleted successfully!');
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();
  
  const title = document.getElementById('recipeTitle')?.value.trim();
  const description = document.getElementById('recipeDescription')?.value.trim();
  const category = document.getElementById('recipeCategory')?.value;
  const ingredients = document.getElementById('recipeIngredients')?.value.trim();
  const steps = document.getElementById('recipeSteps')?.value.trim();
  const time = document.getElementById('recipeTimes')?.value;
  const difficulty = document.getElementById('recipeDifficulty')?.value;
  const image = document.getElementById('recipeImage')?.value.trim();

  if (!title || !description || !category || !ingredients || !steps || !time || !difficulty) {
    alert('Please fill in all required fields');
    return;
  }

  if (editingRecipeId) {
    // Update existing recipe
    const index = recipes.findIndex(r => r.id === editingRecipeId);
    if (index !== -1) {
      recipes[index] = {
        ...recipes[index],
        title,
        description,
        category,
        ingredients: ingredients.split('\n').filter(i => i.trim()),
        steps: steps.split('\n').filter(s => s.trim()),
        times: parseInt(time),
        difficulty,
        image: image || recipes[index].image
      };
      alert('Recipe updated successfully!');
    }
    editingRecipeId = null;
  } else {
    // Create new recipe
    const newRecipe = {
      id: Date.now().toString(),
      title,
      description,
      category,
      ingredients: ingredients.split('\n').filter(i => i.trim()),
      steps: steps.split('\n').filter(s => s.trim()),
      times: parseInt(time),
      difficulty,
      image: image || 'https://via.placeholder.com/400x300?text=No+Image'
    };
    recipes.unshift(newRecipe);
    alert('Recipe added successfully!');
  }

  saveRecipes();
  displayRecipes();
  
  // Close modal
  const modal = document.getElementById('addRecipeModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
  
  // Reset form
  e.target.reset();
  document.getElementById('formTitle').textContent = 'Add New Recipe';
}

// Show home view
function showHome() {
  document.getElementById('homeView').style.display = 'block';
  document.getElementById('recipeDetail').style.display = 'none';
  document.getElementById('addRecipeForm').style.display = 'none';
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}