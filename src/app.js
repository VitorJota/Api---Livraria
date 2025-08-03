import express from 'express';
const app = express();
app.use(express.json()); // Middleware para analisar JSON

// Como metodo funciona com rotas

const livros =[
    {
        id:1,
        titulo: "Aprenda Node.js",
        autor: "João Vitor",
    },
    {
        id:2,
        titulo: "Aprenda Java",
        autor: "João Simões",
    }
]

function buscaLivros(id) {
    return livros.findIndex(livro => {
        // Verifica se o ID do livro corresponde ao ID fornecido
        // O Number() é usado para garantir que a comparação seja feita entre números
        return livro.id === Number(id);
    })
}
app.get("/", (req, res) => {
    res.status(200).send("Curso de Node.js");
});

// Requisição para obter todos os livros
app.get("/livros", (req, res) => {
    res.status(200).json(livros);
});

app.post("/livros", (req, res) => {
    livros.push(req.body);
    res.status(201).send("Livro adicionado com sucesso");
});

// Busca livro por ID
app.get("/livros/:id", (req, res) => {
    const index = buscaLivros(req.params.id);
    res.status(200).json(livros[index]);
});

// Alterar registro de livro
app.put("/livros/:id", (req, res) => {
    const index = buscaLivros(req.params.id);
    livros[index].titulo = req.body.titulo;
    //livros[index].autor = req.body.autor;
    res.status(200).json(livros);
});

// Deletar registro
app.delete("/livros/:id", (req, res) => {
    const index = buscaLivros(req.params.id);
    livros.splice(index, 1); // remove só um livro do array
    res.status(200).send("Livro removido com sucesso"); // poderia ser 204
});
//modulo app conversar com servidor 
export default app;

