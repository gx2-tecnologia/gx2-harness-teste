<script setup>
import { ref, onMounted } from 'vue';

const tarefas = ref([]);
const titulo = ref('');
const erro = ref('');

async function carregar() {
  const r = await fetch('/api/tarefas');
  if (!r.ok) throw new Error('falha ao carregar');
  tarefas.value = await r.json();
}

async function adicionar() {
  if (!titulo.value.trim()) return;
  const r = await fetch('/api/tarefas', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ titulo: titulo.value }),
  });
  if (!r.ok) {
    erro.value = 'Não foi possível adicionar.';
    return;
  }
  titulo.value = '';
  await carregar();
}

async function concluir(id) {
  const r = await fetch(`/api/tarefas/${id}`, { method: 'PATCH' });
  if (!r.ok) {
    erro.value = 'Não foi possível concluir.';
    return;
  }
  await carregar();
}

onMounted(() => carregar().catch(() => (erro.value = 'Não foi possível carregar.')));
</script>

<template>
  <main>
    <h1>Tarefas</h1>
    <p v-if="erro">{{ erro }}</p>
    <form @submit.prevent="adicionar">
      <input v-model="titulo" data-testid="tarefa-titulo" placeholder="Título da tarefa" />
      <button type="submit" data-testid="tarefa-adicionar">Adicionar</button>
    </form>
    <ul>
      <li v-for="t in tarefas" :key="t.id">
        <span :data-testid="'tarefa-item-' + t.id">{{ t.titulo }} ({{ t.situacao }})</span>
        <button
          :data-testid="'tarefa-concluir-' + t.id"
          @click="concluir(t.id)"
        >
          Concluir
        </button>
      </li>
    </ul>
  </main>
</template>
