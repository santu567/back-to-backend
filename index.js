const express = require('express');
// import express from 'express'
const app = express();
require('dotenv').config()

const port = 4000


app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/portfolio' , (req,res) => {
    const ui = "https://santu567.github.io/UI-UX-Portfolio/";
    res.redirect(ui)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});