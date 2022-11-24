<template>
  <div class="home">
    <filter-nav @filterChange="handleFilterChange" :current="current"></filter-nav>
    <div v-if="projects.length">
      <div v-for="project in filteredProjects" :key="project.id">
        <single-project :project="project" @delete="handleDelete" @complete="handleComplete"></single-project>
      </div>
    </div>
  </div>
</template>

<script>
import SingleProject from '../components/SingleProject.vue'
import FilterNav from '../components/FilterNav.vue'

export default {
  name: 'HomeView',
  
  components: {
    SingleProject,
    FilterNav
  },

  data(){
    return{
      projects:[],
      current: 'all'
    }
  },

  methods:{

    handleDelete(id){
      this.projects = this.projects.filter(project =>{
        return project.id !== id
      })
    },

    handleComplete(id){
    let project = this.projects.find(project =>{
      return project.id === id;
    })

    project.complete = !project.complete;
    },

    handleFilterChange(evtData){
    this.current = evtData
    }
  },

computed:{

  filteredProjects(){
    if(this.current === 'completed'){
      return this.projects.filter(project => project.complete)
    }
    if(this.current === 'ongoing'){
      return this.projects.filter(project => !project.complete)
    }

    return this.projects
  }
},

  mounted(){
    fetch('http://localhost:3000/projects')
    .then(res => res.json())
    .then(data => this.projects = data)
    .catch(err => console.log(err.message))
  }
}
</script>
