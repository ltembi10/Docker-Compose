// Returns the recipes whose name or ingredients contain the search text.
// The match is not case sensitive, and an empty search returns every recipe.
export function filterRecipes(recipes, searchTerm) {
  const term = (searchTerm || '').trim().toLowerCase()
  if (term === '') return recipes

  return recipes.filter((recipe) =>
    (recipe.name || '').toLowerCase().includes(term) ||
    (recipe.ingredients || '').toLowerCase().includes(term)
  )
}