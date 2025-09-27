import fetch from "node-fetch";

export async function callOllama(prompt) {
  const res = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "qwen2.5",
      prompt,
      stream: false,
    }),
  });

  const data = await res.json();
  return data.response;
}
