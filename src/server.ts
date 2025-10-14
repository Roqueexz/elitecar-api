import express from 'express';
import cors from 'cors';
import { router } from './routes.js';

const server = express(); // Create an HTTP server using Express
server.use(cors()); // Enable CORS for all routes
server.use(express.json()); // Enable JSON body parsing for incoming requests
server.use(router); // Use the imported router for handling routes

export { server }; // Export the server instance

