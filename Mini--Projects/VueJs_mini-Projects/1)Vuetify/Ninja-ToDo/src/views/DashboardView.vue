<template>
  <div class="dashboard pa-3">
      <h1 class="subheading grey--text">Dashboard</h1>

      <v-container class="my-5">

          <v-row
            class="mb-3"
          >

            <!-- Sort by Title -->
              <v-tooltip top>
                <template v-slot:activator="{ on, attrs }">
                    <v-btn
                      small
                      text
                      v-bind="attrs"
                      v-on="on"
                      color="grey"
                      class="mr-4"
                      @click="sortBy('title')"
                      >
                        <v-icon left small class="mr-1"> mdi-folder </v-icon>
                        <span class="caption text-capitalize">By Project Name</span>
                    </v-btn>
                  </template>
                <span>Sort by Project title</span>
              </v-tooltip>

            <!-- Sort by Author Name -->
              <v-tooltip top>
                <template v-slot:activator="{ on, attrs }">
                  <v-btn
                    small
                    text
                    v-bind="attrs"
                    v-on="on"
                    color="grey"
                    class="mr-4"
                    @click="sortBy('person')"
                  >
                      <v-icon left small class="mr-1"> mdi-account </v-icon>
                      <span class="caption text-capitalize">By Person Name</span>
                  </v-btn>
                </template>
                <span>Sort by Person Name</span>
              </v-tooltip>
          </v-row>
          
          <v-card 
              flat 
              v-for="project in projects" 
              :key="project.title" 
              :class="`pa-3 pb-0 project ${project.status}`"
            >

              <v-row >

                  <v-col cols="12" md="6">
                      <p class="text-caption grey--text">Project Title</p>
                      <p class="grey--text text--darken-2">{{ project.title }}</p>
                  </v-col>

                  <v-col cols="6" sm="4" md="2">
                      <p class="text-caption grey--text">Person</p>
                      <p class="grey--text text--darken-2">{{ project.person }}</p>
                  </v-col>

                  <v-col cols="6" sm="4" md="2">
                      <p class="text-caption grey--text">Due by</p>
                      <p class="grey--text text--darken-2">{{ project.due}}</p>
                  </v-col>

                  <v-col cols="6" sm="4" md="2">
                      <div 
                        class="d-flex justify-center align-center chip-wrapper"
                      >
                          <v-chip
                            small
                            :class="`${project.status} white--text caption my-2`"
                          >
                            {{ project.status }}
                          </v-chip>
                      </div>
                  </v-col>
              </v-row>

              <v-divider class="divider"></v-divider>

          </v-card>
          

      </v-container>
  </div>
</template>

<script>

  export default {
    name: 'Dashboard',

    props : ['projects'],


    methods:{
      sortBy(prop){
        this.projects.sort((a,b) => a[prop] < b[prop] ? -1 : 1)
      }
    }
}
</script>


<style scoped>

  .project.complete{
  border-left: 4px solid #3CD1C2;
  }

  .project.ongoing{
    border-left: 4px solid orange
  }

  .project.overdue{
    border-left: 4px solid tomato;
  }

  .project p {
    margin-bottom: 10px !important;
  }

  .chip-wrapper{
    height: 100%;
  }

  .v-chip.complete{
  background: #3cd1c2;
  }
  .v-chip.ongoing{
    background: #ffaa2c;
  }
  .v-chip.overdue{
    background: #f83e70;
  }

  .divider{
    position: relative;
    z-index: 10;
    border-color: rgb(210, 210, 210);
    width: 100%;
  }
</style>