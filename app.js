const express = require('express');//importa módulo do Express pra usar suas funcionalidades
const app = express();//cria uma instância do Express
const PORT = 8081;
const fs = require("fs");//modulo fs para interagir com os arquivos

app.get("/livros", (req, res) => {

    try {
        const { titulo } = req.query;
        const { autor } = req.query;
        const { ano } = req.query;
        const data = fs.readFileSync('./livros.json', 'utf-8');
        let livros = JSON.parse(data);//conversão do json em objeto javascript

        //filtro o titulo dos livros
        if (titulo) {
            livros = livros.filter(
                livro => livro.titulo.toLowerCase()
                    .includes(titulo.toLowerCase()));

        };
        //filtrar o autor dos livros
        if (autor) {
            livros = livros.filter(
                livro => livro.autor.toLowerCase()
                    .includes(autor.toLowerCase()));

        };
        //filtrar o ano dos livros
        if (ano) {
            livros = livros.filter(
                livro => livro.ano === ano);

        };

        res.status(200).json(livros);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON");
        res.status(500).send("Erro interno no servidor")
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`)
})