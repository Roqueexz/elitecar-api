import { server } from "./server.js"; // Import the server instance
import { DatabaseModel} from "./model/DatabaseModel.js"
const port: number = 3333; // Define the port number

new DatabaseModel().testeConexao().then((resbd) => {
    if(resbd) {
        server.listen(port, () => {
            console.log(`Servidor rodando em http://localhost:${port}`);
        })
    } else {
        console.log('Não foi possível conectar ao banco de dados');
    }
})