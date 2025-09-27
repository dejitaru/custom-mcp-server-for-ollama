import fetch from "node-fetch";

async function fetchJSON(url) {
  const res = await fetch(url);
  const text = await res.text();

  try {
    // try to parse ad JSON
    return JSON.parse(text);
  } catch {
    //if not JSON, extract json inside HTML
    const match = text.match(/\[.*\]/s); // search JSON array inside content
    if (!match) throw new Error(`No se pudo extraer JSON de ${url}`);
    return JSON.parse(match[0]);
  }
}

export async function getUsers() {
  const res = await fetch("http://localhost:3000/users");
  if (!res.ok) throw new Error("Error obteniendo usuarios");
  return res.json();
}

export async function getProducts() {
  const res = await fetch("http://localhost:3000/products");
  if (!res.ok) throw new Error("Error obteniendo productos");
  return res.json(); 
}

export async function getSales() {
  const res = await fetch("http://localhost:3000/sales");
  if (!res.ok) throw new Error("Error obteniendo sales");
  return res.json(); 
}

export const tools = [
  { 
    name: "listUsers", 
    description: "Obtiene todos los usuarios del sistema",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    },
    handler: async (args) => getUsers()
  },
  { 
    name: "listProducts", 
    description: "Obtiene todos los productos disponibles",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    },
    handler: async (args) => getProducts()
  },
  { 
    name: "listSales", 
    description: "Obtiene todas las ventas registradas",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    },
    handler: async (args) => getSales()
  }
];