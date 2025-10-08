const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const db = require('./db')

const app = express()
app.use(cors())
app.use(bodyParser.json())

app.get('/api/drinks', (req, res) => {
  db.all('SELECT * FROM drinks', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    const drinks = rows.map(r => ({
      ...r,
      ingredients: JSON.parse(r.ingredients),
      steps: JSON.parse(r.steps),
      images: { front: r.front, back: r.back }
    }))
    res.json({ drinks })
  })
})

app.get('/api/drinks/:id', (req, res) => {
  db.get('SELECT * FROM drinks WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message })
    if (!row) return res.status(404).json({ error: 'Drink not found' })
    const drink = {
      ...row,
      ingredients: JSON.parse(row.ingredients),
      steps: JSON.parse(row.steps),
      images: { front: row.front, back: row.back }
    }
    res.json(drink)
  })
})

app.post('/api/drinks', (req, res) => {
  const { name, images, ingredients, steps, mocktail, glassware } = req.body
  db.run(
    `INSERT INTO drinks (name, front, back, ingredients, steps, mocktail, glassware)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      name,
      images.front,
      images.back,
      JSON.stringify(ingredients),
      JSON.stringify(steps),
      mocktail,
      glassware
    ],
    function (err) {
      if (err) return res.status(500).json({ error: err.message })
      res.json({ id: this.lastID })
    }
  )
})

app.put('/api/drinks/:id', (req, res) => {
  const { name, images, ingredients, steps, mocktail, glassware } = req.body
  db.run(
    `UPDATE drinks SET name = ?, front = ?, back = ?, ingredients = ?, steps = ?, mocktail = ?, glassware = ? WHERE id = ?`,
    [
      name,
      images.front,
      images.back,
      JSON.stringify(ingredients),
      JSON.stringify(steps),
      mocktail,
      glassware,
      req.params.id
    ],
    function (err) {
      if (err) return res.status(500).json({ error: err.message })
      res.json({ changes: this.changes })
    }
  )
})

app.delete('/api/drinks/:id', (req, res) => {
  db.run('DELETE FROM drinks WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ changes: this.changes })
  })
})

const PORT = 3000
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))