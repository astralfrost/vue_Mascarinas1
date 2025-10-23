<template>
<div class="container py-4">
<nav class="navbar navbar-expand-lg navbar-light bg-light rounded mb-4">
<div class="container-fluid">
<a class="navbar-brand" href="#">Class Manager</a>
<div class="collapse navbar-collapse">
<ul class="navbar-nav me-auto mb-2 mb-lg-0">
<li class="nav-item"><router-link class="nav-link" to="/">Home</router-link></li>
<li class="nav-item"><router-link class="nav-link" to="/todos">Todos</router-link></li>
<li class="nav-item"><router-link class="nav-link" to="/about">About</router-link></li>
</ul>
</div>
</div>
</nav>

<router-view />

<footer class="mt-5 text-center text-muted small">Class Manager — App for Semi-Final Exam</footer>
</div>
</template>

<script>
export default {
name: 'App',
}
</script>

<style>
.completed {
text-decoration: line-through;
opacity: 0.6;
}
.high-priority {
border-left: 4px solid #dc3545;
}
</style>
