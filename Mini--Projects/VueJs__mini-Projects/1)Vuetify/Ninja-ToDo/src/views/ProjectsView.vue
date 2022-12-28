<template>
  <div class="projects pa-3">
      <h1 class="subheading grey--text">Projects</h1>

      <v-container class="my-5">

            <v-expansion-panels>
                <v-expansion-panel
                  v-for="project in filteredProjects"
                  :key="project.id"
                >
                    
                    <v-expansion-panel-header>
                      {{ project.title }}
                    </v-expansion-panel-header>

                    <v-expansion-panel-content class="px-4 grey--text">
                        <div class="font-weight-bold">
                          {{ project.due }}
                        </div>
                        <div>
                          {{ project.content }}
                        </div>
                    </v-expansion-panel-content>

                </v-expansion-panel>
            </v-expansion-panels>

      </v-container>
  </div>
</template>

<script>

  export default {
    name: 'Projects',

    props : ['projects'],

    computed: {
      
      filteredProjects(){
        return this.projects.filter(project => project.person === 'The Net Ninja')
      }
    },

    mounted(){
      console.log(this.projects)
    }
  }
</script>
