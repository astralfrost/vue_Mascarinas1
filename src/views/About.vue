<template>
<div>
<h1>About</h1>
<contact-form @submitted="onContactSubmitted" />
</div>
</template>

<script>
import ContactForm from '../components/ContactForm.vue'

export default {
name: 'AboutView',
components: { ContactForm },
methods: {
onContactSubmitted (payload) {
alert('Contact submitted: ' + JSON.stringify(payload))
}
}
}
</script>
