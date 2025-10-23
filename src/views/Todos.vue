<template>
<div>
<h1>Todos (Composition API)</h1>
<p class="text-muted">The Todo list fetches initial data from a public API and persists changes to <code>localStorage</code>.</p>
<todo-list />
</div>
</template>

<script>
import TodoList from '../components/TodoList.vue'

export default {
name: 'TodosView',
components: { TodoList },
}
</script>
