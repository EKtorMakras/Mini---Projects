<template>
  <form @submit.prevent="handleSubmit">
        <div class="form-group">
            <label for="title">Title:</label>
            <input type="text" required id="title" v-model="title">
        </div>
        <div class="form-group">
            <label for="details">Details:</label>
            <textarea v-model="details" id="details" required></textarea>
        </div>
        <button>Update Project</button>
  </form>
</template>

<script>
export default {

    props:['id'],

    data(){
        return{
            title: '',
            details: '',
            uri: `http://localhost:3000/projects/${this.id}`
        }
    },

    methods:{
        handleSubmit(){
            fetch(this.uri,{
            method: 'PATCH',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: this.title,
                details: this.details
            })
        })
        .then(() => {
                this.$router.push('/')
            })
        .catch(err =>console.log(err))
        }
    },

    mounted(){
        fetch(this.uri)
        .then(res => res.json())
        .then(data => {
            this.title = data.title
            this.details = data.details
        })
    }
}
</script>

<style>

</style>