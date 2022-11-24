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
        <button>Add Project</button>
  </form>

</template>


<script>
export default {

    data(){
        return{
            title:'',
            details:''
        }
    },

    methods:{

        handleSubmit(){
            let project = {
                title: this.title,
                details: this.details,
                complete: false,
            }

            fetch('http://localhost:3000/projects',{
                method: 'POST',
                headers:{
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    project
                )
            })
            .then(() => {
                this.$router.push('/')
            })
            .catch(err =>console.log(err))
        }


    }
}
</script>


<style>
 form {
    background: white;
    padding: 20px;
    border-radius: 10px;
  }
  .form-group{
    margin-bottom: 3rem;
  }
  label {
    display: block;
    color: #bbb;
    text-transform: uppercase;
    font-size: 14px;
    font-weight: bold;
    letter-spacing: 1px;
    margin: 20px 0 10px 0
  }
  input {
    padding: 10px;
    border: 0;
    border-bottom: 1px solid #ddd;
    width: 100%;
    box-sizing: border-box;
    color: #555;
  }
  textarea {
    border: 1px solid #ddd;
    padding: 10px;
    width: 100%;
    box-sizing: border-box;
    height: 100px;
    color: #555;
  }
  input:focus,textarea:focus{
    outline: 1px solid #00ce89;
    border-color: transparent;
  }
  form button {
    display: block;
    margin: 20px auto 0;
    background: #00ce89;
    color: white;
    padding: 10px;
    border: 0;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
  }
</style>