<template>
<div class="card p-3">
<form @submit.prevent="addTodo" class="mb-3 d-flex gap-2">
<input v-model="newTitle" placeholder="New todo title" class="form-control" />
<select v-model="newPriority" class="form-select w-auto">
<option value="normal">Normal</option>
<option value="high">High</option>
</select>
<button class="btn btn-success" type="submit">Add</button>
</form>


<div v-if="loading" class="text-center py-3">Loading initial items...</div>


<ul class="list-group">
<todo-item
v-for="todo in todos"
:key="todo.id"
:todo="todo"
@toggle="toggleTodo"
@delete="deleteTodo"
@update-title="updateTitle"
/>
</ul>


<div class="mt-3">
<button class="btn btn-outline-primary me-2" @click="fetchFromAPI">Refetch sample from API</button>
<button class="btn btn-outline-secondary" @click="clearAll">Clear all (localStorage)</button>
</div>
</div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import TodoItem from './TodoItem.vue'
import { useLocalStorage } from '../composables/useLocalStorage.js'

const LOCAL_KEY = 'uni-class-manager-todos'
const ls = useLocalStorage(LOCAL_KEY, [])

const todos = ref([])
const newTitle = ref('')
const newPriority = ref('normal')
const loading = ref(false)

const init = async () => {
const persisted = ls.read()
if (persisted && persisted.length) {
todos.value = persisted
} else {
await fetchFromAPI()
}
}

const persist = () => ls.write(todos.value)

onMounted(() => {
init()
})

async function fetchFromAPI () {
loading.value = true
try {
const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
const data = await res.json()
const seed = data.map(item => ({ id: 'api-' + item.id, title: item.title, done: item.completed, priority: 'normal' }))
todos.value = [...seed]
persist()
} catch (e) {
console.error('fetch error', e)
} finally {
loading.value = false
}
}

function addTodo () {
if (!newTitle.value.trim()) return
const id = Date.now().toString()
todos.value.unshift({ id, title: newTitle.value.trim(), done: false, priority: newPriority.value })
newTitle.value = ''
newPriority.value = 'normal'
persist()
}

function toggleTodo (id) {
const t = todos.value.find(x => x.id === id)
if (t) t.done = !t.done
persist()
}

function deleteTodo (id) {
todos.value = todos.value.filter(x => x.id !== id)
persist()
}

function updateTitle ({ id, title }) {
const t = todos.value.find(x => x.id === id)
if (t) t.title = title
persist()
}

function clearAll () {
todos.value = []
persist()
}
</script>

<style scoped>
.list-group-item {
display: flex;
align-items: center;
justify-content: space-between;
}
</style>
