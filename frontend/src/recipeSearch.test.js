import { describe, it, expect } from 'vitest'
import { filterRecipes } from './recipeSearch'

const recipes = [
  { id: 1, name: 'Spaghetti Bolognese', ingredients: 'Pasta\nGround beef\nTomato sauce' },
  { id: 2, name: 'Pancakes', ingredients: 'Flour\nEggs\nMilk' },
  { id: 3, name: 'Tomato Soup', ingredients: 'Tomatoes\nOnion\nCream' }
]

describe('filterRecipes', () => {
  it('returns all recipes when the search is empty', () => {
    expect(filterRecipes(recipes, '')).toHaveLength(3)
    expect(filterRecipes(recipes, '   ')).toHaveLength(3)
  })

  it('matches on the recipe name', () => {
    const result = filterRecipes(recipes, 'pancake')
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Pancakes')
  })

  it('matches on ingredients', () => {
    const result = filterRecipes(recipes, 'eggs')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe(2)
  })

  it('is not case sensitive', () => {
    expect(filterRecipes(recipes, 'SOUP')).toHaveLength(1)
  })

  it('can match more than one recipe', () => {
    expect(filterRecipes(recipes, 'tomato')).toHaveLength(2)
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterRecipes(recipes, 'sushi')).toEqual([])
  })
})