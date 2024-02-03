<template>
    <v-dialog width="500px" v-model="dialog">

      <!-- Button -->
        <template v-slot:activator="{ on, attrs }">
        <v-btn
          color="success"
          dark
          v-bind="attrs"
          v-on="on"
          elevation="0"
        >
          Add New Project
        </v-btn>
      </template>

      <!-- Content -->
        <v-card>
          <v-card-title>
            Add a new Project
          </v-card-title>

          <v-card-text>
            <v-form class="px-3" @submit.prevent="submit" ref="form">

                <v-text-field 
                  label="Title"
                  required
                  v-model="projectTitle"
                  prepend-icon="mdi-folder"
                  class="mb-4"
                  :rules="inputRules"
                >
                </v-text-field>

                <v-textarea
                  label="Information"
                  v-model="projectContent"
                  prepend-icon="mdi-pencil"
                  :rules="inputRules"
                  class="mb-3"
                >
                </v-textarea>


                <v-menu>

                  <template v-slot:activator="{ on,attrs }">
                      <v-text-field
                          v-bind="attrs"
                          v-on="on"
                          :value="formattedDate"
                          label="Due Date"
                          prepend-icon="mdi-calendar-range"
                      >
                      </v-text-field>
                   </template>

                   <v-date-picker v-model="dueDate">
                   </v-date-picker>

                </v-menu>

                <v-btn
                  text
                  class="success mx-0 mt-4"
                  type="submit"
                  :loading="loading"
                >
                  Add Project
                </v-btn>

            </v-form>
          </v-card-text>


        </v-card>


    </v-dialog>
</template>

<script>
  import { format, parseISO} from 'date-fns'
  import db from '@/fb'
  import { collection, addDoc } from "firebase/firestore"; 

  export default {

      data () {
        return {
          dialog: false,

          projectTitle: '',
          projectContent: '',
          dueDate: null,
          loading: false,

          inputRules : [
            v => v.length >= 3 || 'Minimum length is 3 characters'
          ]
        }
      },


      methods:{
        submit(){
          if(this.$refs.form.validate()){
              this.loading = true

              addDoc(collection(db,'Projects'),{
                title: this.projectTitle,
                content: this.projectContent,
                due: format(parseISO(this.dueDate), 'do MMM yyyy'),
                person: 'The Net Ninja',
                status: 'ongoing'
              })
              .then(() => {
                this.loading = false
                this.dialog = false
                this.projectTitle = ''
                this.projectContent = ''
                this.dueDate = null
                this.$refs.form.resetValidation()
                this.$emit('project-added')
              })
          }
        }
      },


      computed:{
        formattedDate(){
          return this.dueDate ? format(parseISO(this.dueDate), 'do MMM yyyy') : ''
        }
      },

      mounted(){
        console.log(collection(db, "Projects"))
      }

  }
</script>

<style>

</style>