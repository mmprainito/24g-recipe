const db = require('./db')
const drinksData = require('./drinks.json').drinks

drinksData.forEach(drink => {
  db.run(
    `INSERT OR REPLACE INTO drinks 
      (id, name, front, back, ingredients, steps, mocktail, glassware) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      drink.id,
      drink.name,
      drink.images.front,
      drink.images.back,
      JSON.stringify(drink.ingredients),
      JSON.stringify(drink.steps),
      drink.mocktail,
      drink.glassware
    ]
  )
})
console.log('Database seeded!')