// favourite.js — Favorite Recipes UI
const STORAGE_FAVORITES = 'favoriteRecipes';

const favoriteGrid = document.getElementById('favoriteGrid');
const emptyMsg = document.getElementById('empty-msg');

// Filter state
let currentDifficulty = '';
let currentCategory = '';

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_FAVORITES) || '[]';
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveFavorites(arr) {
  localStorage.setItem(STORAGE_FAVORITES, JSON.stringify(arr));
}

function viewRecipeDetail(recipe) {
  // Redirect to home page with recipe detail
  localStorage.setItem('viewRecipeId', recipe.id);
  window.location.href = 'index.html';
}

function removeFromFavorites(id) {
  const list = loadFavorites();
  const updated = list.filter(r => r.id !== id);
  saveFavorites(updated);
  render();
}

function createIcon(type) {
  // returns small inline SVGs
  if (type === 'view') {
    return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
  } else { // trash
    return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6"/></svg>`;
  }
}

function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[s]);
}

function render() {
  const recipes = loadFavorites();
  
  // Apply filters
  const searchQuery = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const timeFilter = parseInt(document.getElementById('mainTimeFilter')?.value) || Infinity;
  
  const filtered = recipes.filter(recipe => {
    const title = (recipe.title || '').toString().toLowerCase();
    const description = (recipe.description || '').toString().toLowerCase();
    
    const matchesSearch = !searchQuery || title.includes(searchQuery) || description.includes(searchQuery);
    const matchesDifficulty = !currentDifficulty || recipe.difficulty === currentDifficulty;
    const recipeTime = parseInt(recipe.times) || 0;
    const matchesTime = recipeTime <= timeFilter;
    const matchesCategory = !currentCategory || recipe.category === currentCategory;
    
    return matchesSearch && matchesDifficulty && matchesTime && matchesCategory;
  });
  
  favoriteGrid.innerHTML = '';

  if (!filtered.length) {
    emptyMsg.style.display = 'block';
    emptyMsg.textContent = recipes.length === 0 
      ? 'No favorite recipes yet. Start adding your favorites from the home page!'
      : 'No recipes match your filters. Try adjusting them!';
    return;
  } else {
    emptyMsg.style.display = 'none';
  }

  filtered.forEach(recipe => {
    const img = escapeHtml(recipe.image || "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600");
    const title = escapeHtml(recipe.title || 'Untitled Recipe');
    const description = escapeHtml(recipe.description || '');
    const time = recipe.times || 0;
    const difficulty = recipe.difficulty || 'Medium';
    const difficultyClass = difficulty.toLowerCase();

    const card = document.createElement('article');
    card.className = 'recipe-card';
    card.innerHTML = `
      <img src="${img}" alt="${title}" class="recipe-img" onerror="this.src='https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600'" loading="lazy" />
      <div class="recipe-card-body">
        <h3 class="recipe-title">${title}</h3>
        <p class="recipe-desc">${description.substring(0, 80)}${description.length > 80 ? '...' : ''}</p>
        <div class="recipe-meta">
          <span class="time-badge">⏱️ ${time} min</span>
          <span class="difficulty-badge ${difficultyClass}">${difficulty}</span>
        </div>
        <div class="recipe-actions">
          <button class="btn-view">${createIcon('view')} View Recipe</button>
          <button class="btn-remove">${createIcon('trash')} Remove</button>
        </div>
      </div>
    `;

    // attach events
    card.querySelector('.btn-view').addEventListener('click', () => viewRecipeDetail(recipe));
    card.querySelector('.btn-remove').addEventListener('click', () => {
      if (confirm(`Remove "${recipe.title}" from favorites?`)) removeFromFavorites(recipe.id);
    });

    favoriteGrid.appendChild(card);
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  render();
  
  // Difficulty dropdown
  const difficultyBtn = document.getElementById('mainDifficultyBtn');
  const difficultyMenu = document.getElementById('mainDifficultyMenu');
  
  if (difficultyBtn && difficultyMenu) {
    difficultyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      difficultyMenu.classList.toggle('show-menu');
    });
    
    const difficultyItems = difficultyMenu.querySelectorAll('.category-menu-item');
    difficultyItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        currentDifficulty = item.dataset.difficulty || '';
        difficultyMenu.classList.remove('show-menu');
        render();
      });
    });
    
    document.addEventListener('click', (e) => {
      if (!difficultyBtn.contains(e.target) && !difficultyMenu.contains(e.target)) {
        difficultyMenu.classList.remove('show-menu');
      }
    });
  }
  
  // Category dropdown
  const categoryBtn = document.getElementById('mainCategoryBtn');
  const categoryMenu = document.getElementById('mainCategoryMenu');
  
  if (categoryBtn && categoryMenu) {
    categoryBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      categoryMenu.classList.toggle('show-menu');
    });
    
    const categoryItems = categoryMenu.querySelectorAll('.category-menu-item');
    categoryItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        currentCategory = item.dataset.dish || '';
        categoryMenu.classList.remove('show-menu');
        render();
      });
    });
    
    document.addEventListener('click', (e) => {
      if (!categoryBtn.contains(e.target) && !categoryMenu.contains(e.target)) {
        categoryMenu.classList.remove('show-menu');
      }
    });
  }
  
  // Time filter
  const timeFilter = document.getElementById('mainTimeFilter');
  if (timeFilter) {
    timeFilter.addEventListener('input', () => render());
  }
  
  // Search filter
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => render());
  }
  
  // Search button
  const searchBtn = document.querySelector('.btn-search');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => render());
  }
  
  // Clear filters
  const clearBtn = document.getElementById('mainClearFilters');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      currentDifficulty = '';
      currentCategory = '';
      if (timeFilter) timeFilter.value = '';
      if (searchInput) searchInput.value = '';
      render();
    });
  }
});
