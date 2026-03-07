<template>
  <v-app>

      <main-nav></main-nav>
  
      <v-main class="grey lighten-3">
        <router-view :projects="projects"/>
      </v-main>

  </v-app>
</template>

<script>
import db from '@/fb'
import { collection, query, where, onSnapshot , doc } from "firebase/firestore";
import MainNav from '../src/components/MainNav.vue'

export default {
  name: 'App',

  components:{
    MainNav
  },

  data(){
    return{
      projects: []
    }
  },

  created(){

    const q = query(collection(db, 'Projects'))

    const un = onSnapshot(q , (snapShot) =>{

        snapShot.docChanges().forEach(change => {
            if (change.type === "added") {
              this.projects.push({
                ...change.doc.data(),
                id: change.doc.id
              })
                console.log("New project: ", change.doc.data());
            } 
            if (change.type === "modified") {
                console.log("Modified project: ", change.doc.data());
            }
            if (change.type === "removed") {
                console.log("Removed project: ", change.doc.data());
            }
        });
    })  

      //  onSnapshot(doc(db , 'Projects' ,'SF'), (res) =>{
      //   console.log(res.docChanges)
      // })
  }
};
</script>
