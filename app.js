const express = require('express');//importa módulo do Express pra usar suas funcionalidades
const app = express();//cria uma instância do Express
const PORT = 8081;
const fs = require("fs");//modulo fs para interagir com os arquivos

app.get("/produtos/:paginas", (req, res) => {

    try {
        const { paginas } = req.params;
        let pagina;
        const data = fs.readFileSync('./produtos.json', 'utf-8');
        let produtos = JSON.parse(data);//conversão do json em objeto javascript

        if (paginas == 1) {
            pagina = produtos.slice(0,10);
            
        } else if (paginas == 2) {
            pagina = produtos.slice(10,20);
            
        } else if (paginas == 3) {
            pagina = produtos.slice(20,30);
            
        } else {
            return res.status(404).json("404: Página não encontrada!")
        }


        res.status(200).json(pagina);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON");
        res.status(500).send("Erro interno no servidor")
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`)
})