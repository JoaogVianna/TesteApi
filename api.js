const express = require("express");

const app = express();
const PORT = 3000;


app.get("/", (req, res) => {
    res.send("API funcionando!");
});


app.get("/mensagem", (req, res) => {
    res.send("Isso é uma bela mensagem que veio da minha linda API. Supimpa fera.");
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});