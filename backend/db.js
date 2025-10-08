const sqlite3 = require('sqlite3').verbose()
const db = new sqlite3.Database('./drinks.db')

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS drinks (
      id INTEGER PRIMARY KEY,
      name TEXT,
      front TEXT,
      back TEXT,
      ingredients TEXT,
      steps TEXT,
      mocktail TEXT,
      glassware TEXT
    )
  `)
})

module.exports = db