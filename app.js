const express = require('express');//importa módulo do Express pra usar suas funcionalidades
const app = express();//cria uma instância do Express
const PORT = 8081;
const fs = require("fs");//modulo fs para interagir com os arquivos

app.get("/usuarios", (req, res) => {

    try {
        const { nome } = req.query;
        const data = fs.readFileSync('./usuarios.json', 'utf-8');
        let usuarios = JSON.parse(data);//conversão do json em objeto javascript

        //filtro dos nomes, independente de ser maiuscula ou minuscula, não necessariamente pega o começo das palavras
        if (nome) {
            usuarios = usuarios.filter(
                usuario =>
                    usuario.nome.toLowerCase()
                        .includes(nome.toLowerCase())
            )
        };

        res.status(200).json(usuarios);


    } catch (error) {
        console.error("Erro ao ler o arquivo JSON");
        res.status(500).send("Erro interno no servidor")
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`)
})