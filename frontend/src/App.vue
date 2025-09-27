<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <aside class="w-64 bg-white shadow-xl flex flex-col p-4 border-r">
      <h2 class="text-xl font-bold mb-4">⚙️ Configuración</h2>

      <div class="space-y-3">
        <div>
          <label class="block text-sm font-medium">Backend URL</label>
          <input v-model="backendUrl" class="w-full border rounded-lg p-2" placeholder="http://localhost:4001/chat" />
        </div>
        <div>
          <label class="block text-sm font-medium">Usuario</label>
          <div class="border rounded-lg p-2 bg-gray-100">{{ currentUser }}</div>
        </div>
        <div>
          <button @click="clearHistory" class="w-full bg-red-500 text-white rounded-lg p-2 hover:bg-red-600">
            Limpiar historial
          </button>
        </div>
      </div>

      <h2 class="text-xl font-bold mt-6 mb-2">🛠 Tools</h2>
      <ul class="space-y-1 text-sm">
        <li v-for="tool in tools" :key="tool" class="bg-gray-100 rounded p-2">{{ tool }}</li>
      </ul>
    </aside>

    <!-- Chat area -->
    <div class="flex-1 flex flex-col">
      <div class="flex-1 overflow-y-auto p-6 space-y-4">
        <div v-for="(msg, idx) in history" :key="idx" class="space-y-1">
          <div class="font-semibold text-blue-700">Tú:</div>
          <div class="bg-blue-100 rounded-2xl p-3 inline-block">{{ msg.prompt }}</div>
          <div class="font-semibold text-gray-700 mt-2">Asistente:</div>
          <div class="bg-gray-200 rounded-2xl p-3 inline-block">{{ msg.reply }}</div>
        </div>
      </div>

      <!-- Input -->
      <div class="p-4 border-t bg-white flex gap-2">
        <input v-model="prompt" @keyup.enter="sendMessage" class="flex-1 border rounded-lg p-3" placeholder="Escribe tu mensaje..." />
        <button @click="sendMessage" class="bg-blue-600 text-white rounded-lg px-4 hover:bg-blue-700">Enviar</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const prompt = ref('')
const history = ref([])
const backendUrl = ref(localStorage.getItem('backendUrl') || 'http://localhost:4001/chat')
const currentUser = 'Usuario único'
const tools = ['getUsers', 'getWeather', 'getOrders']

onMounted(() => {
  const savedHistory = localStorage.getItem('chatHistory')
  if (savedHistory) history.value = JSON.parse(savedHistory)
})

const sendMessage = async () => {
  if (!prompt.value.trim()) return
  try {
    const response = await fetch(backendUrl.value, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: prompt.value })
    })
    const data = await response.json()
    const newEntry = { prompt: prompt.value, reply: data.reply || data.error || 'Sin respuesta' }
    history.value.push(newEntry)
    localStorage.setItem('chatHistory', JSON.stringify(history.value))
    localStorage.setItem('backendUrl', backendUrl.value)
    prompt.value = ''
  } catch (err) {
    history.value.push({ prompt: prompt.value, reply: '⚠️ Error: ' + err.message })
    localStorage.setItem('chatHistory', JSON.stringify(history.value))
  }
}

const clearHistory = () => {
  history.value = []
  localStorage.removeItem('chatHistory')
}
</script>

<style>
body {
  @apply bg-gray-50;
}
</style>