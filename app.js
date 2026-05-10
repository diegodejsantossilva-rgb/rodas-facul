const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));

// Página de Login
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// Página de Cadastro
app.get('/cadastro', (req, res) => {
    res.sendFile(path.join(__dirname, 'cadastro.html'));
});

// Ação de Login -> Vai para Dashboard
app.post('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// Ação de Cadastro
app.post('/cadastrar', (req, res) => {
    res.send('<h1>Cadastro OK!</h1><a href="/">Voltar para Login</a>');
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});