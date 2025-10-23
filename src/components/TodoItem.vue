<template>
<li :class="itemClass" class="list-group-item">
<div class="d-flex align-items-center gap-2 grow">
<input type="checkbox" :checked="todo.done" @change="$emit('toggle', todo.id)" />

<div class="grow">
<div v-if="!editing">
<span :class="textClasses">{{ todo.title }}</span>
</div>
<div v-else>
<input v-model="localTitle" class="form-control" />
</div>
</div>

<small class="text-muted">{{ todo.priority }}</small>
</div>

<div class="btn-group ms-3" role="group">
<button v-if="!editing" class="btn btn-sm btn-outline-secondary" @click="startEdit">Edit</button>
<button v-if="editing" class="btn btn-sm btn-outline-success" @click="saveEdit">Save</button>
<button class="btn btn-sm btn-outline-danger" @click="$emit('delete', todo.id)">Delete</button>
</div>
</li>
</template>

<script>
export default {
name: 'TodoItem',
props: {
todo: { type: Object, required: true }
},
data () {
return {
editing: false,
localTitle: this.todo.title,
}
},
computed: {
itemClass () {
return {
'completed': this.todo.done,
'high-priority': this.todo.priority === 'high'
}
},
textClasses () {
return {
'fw-bold': !this.todo.done,
'text-decoration-line-through': this.todo.done
}
}
},
methods: {
startEdit () {
this.localTitle = this.todo.title
this.editing = true
},
saveEdit () {
this.editing = false
this.$emit('update-title', { id: this.todo.id, title: this.localTitle.trim() })
}
}
}
</script>

<style scoped>
.completed {
background-color: #f8f9fa;
}
.high-priority {
box-shadow: inset 0 0 0 3px rgba(220,53,69,0.06);
}
</style>
