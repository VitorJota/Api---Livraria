//import http from "http";
import app from "./src/app.js"; // Importando o módulo app
const PORT = 3000; // Definindo a porta do servidor

app.listen(PORT, () => {
    console.log("Server escutando");
});

