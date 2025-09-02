const express = require('express');//importa módulo do Express pra usar suas funcionalidades
const app = express();//cria uma instância do Express
const PORT = 8081;
const fs = require("fs");//modulo fs para interagir com os arquivos

app.get("/eventos", (req, res) => {

    try {
        const { dataEvento } = req.query;
        const data = fs.readFileSync('./eventos.json', 'utf-8');
        let eventos = JSON.parse(data);//conversão do json em objeto javascript

        //filtro das datas, data menor e igual
        if (dataEvento) {
            eventos = eventos.filter(evento => evento.data <= dataEvento);

        };

        res.status(200).json(eventos);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON");
        res.status(500).send("Erro interno no servidor")
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`)
})