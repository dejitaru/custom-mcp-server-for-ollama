import { initializeAgentExecutorWithOptions } from "langchain/agents";
import { DynamicTool } from "langchain/tools";
import { callOllama } from "./llmWrapper.js";
import { getUsers, getProducts, getSales } from "../src/tools.js";


const tools = [
  new DynamicTool({
    name: "listUsers",
    description: "Obtiene todos los usuarios",
    func: async () => JSON.stringify(await getUsers()),
  }),
  new DynamicTool({
    name: "listProducts",
    description: "Obtiene todos los productos",
    func: async () => JSON.stringify(await getProducts()),
  }),
  new DynamicTool({
    name: "listSales",
    description: "Obtiene todas las ventas",
    func: async () => JSON.stringify(await getSales()),
  }),
];

// Función que llama primero a Ollama, luego decide si usar tools
export async function runAgent(userPrompt) {
let toolContext = "";

  if (userPrompt.toLowerCase().includes("usuarios")) {
    const users = await getUsers();
    toolContext += `\nUsuarios disponibles:\n${JSON.stringify(users, null, 2)}`;
  }

  if (userPrompt.toLowerCase().includes("productos")) {
    const products = await getProducts();
    toolContext += `\nProductos disponibles:\n${JSON.stringify(products, null, 2)}`;
  }

  if (userPrompt.toLowerCase().includes("ventas")) {
    const sales = await getSales();
    toolContext += `\nVentas registradas:\n${JSON.stringify(sales, null, 2)}`;
  }

  // Construir un prompt enriquecido
  const finalPrompt = `
Responde al usuario usando el siguiente contexto si es relevante.

Contexto:
${toolContext || "No hay datos adicionales."}

Pregunta del usuario:
${userPrompt}
`;

  const response = await callOllama(finalPrompt);
  return response;
}
