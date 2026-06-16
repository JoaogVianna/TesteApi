const express = require("express");

const app = express();
const PORT = 3000;

// Libera acesso do frontend
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    next();
});

// Rota principal
app.get("/", (req, res) => {
    res.send("API funcionando!");
});

// Rota da mensagem
app.get("/mensagem", (req, res) => {
    res.send("Isso é uma bela mensagem que veio da minha linda API. Supimpa fera.");
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});