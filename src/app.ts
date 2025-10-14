import { server } from "./server.js"; // Import the server instance
const port: number = 3333; // Define the port number

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`); // server URL and turn on the server
});