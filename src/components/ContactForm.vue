<template>
<div class="card p-3">
<h5>Contact Us</h5>
<form @submit.prevent="onSubmit">
<div class="mb-2">
<label class="form-label">Name</label>
<input v-model="form.name" class="form-control" required />
</div>
<div class="mb-2">
<label class="form-label">Email</label>
<input v-model="form.email" type="email" class="form-control" required />
</div>
<div class="mb-2">
<label class="form-label">Message</label>
<textarea v-model="form.message" class="form-control" rows="4" required></textarea>
</div>
<div class="d-flex gap-2">
<button type="submit" class="btn btn-primary">Send</button>
<button type="button" class="btn btn-outline-secondary" @click="reset">Reset</button>
</div>
</form>
</div>
</template>

<script>
export default {
  name: 'ContactForm',
  data() {
    return {
      form: {
        name: '',
        email: '',
        message: ''
      }
    }
  },
  methods: {
    onSubmit() {
      this.$emit('submitted', { ...this.form, sentAt: new Date().toISOString() })
      const key = 'uni-class-contacts'
      try {
        const existing = JSON.parse(localStorage.getItem(key) || '[]')
        existing.unshift({
          ...this.form,
          id: Date.now().toString(),
          createdAt: new Date().toISOString()
        })
        localStorage.setItem(key, JSON.stringify(existing))
      } catch (e) {
        console.error('contact save error', e)
      }

      this.reset()
    },
    reset() {
      this.form.name = ''
      this.form.email = ''
      this.form.message = ''
    }
  }
}
</script>


<style scoped>
.card { max-width: 720px; }
</style>
