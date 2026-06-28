require('dotenv').config()
const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('running twitter')
})

app.get('/login', (req, res) => {
    res.send('<h1>This is a login page</h1>')
})

app.get('/dashboard', (req, res) => {
    res.send('<b><i>Italics font on dashboard</i></b>')
})

app.get('/www.youtube.com', (req, res) => {
    res.send('<b>Shlok Bhoyar sahi banda hai!</b>')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})