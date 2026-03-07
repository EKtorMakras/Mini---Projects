<template>
  <nav>

    <v-snackbar 
      v-model="snackbar" 
      :timeout="4000"
      top
      color="success"
    >
       <span>Project added successfully</span>

        <template v-slot:action="{ attrs }">
          <v-btn
            color="white"
            text
            v-bind="attrs"
            @click="snackbar = false"
          >
            Close
          </v-btn>
        </template>
    </v-snackbar>
    
    <v-app-bar flat app>

        <!-- Hamburger Button -->
        <v-app-bar-nav-icon 
            class="grey--text"
            @click="drawer=!drawer"
            >
        </v-app-bar-nav-icon>

        <!-- Title -->
        <v-toolbar-title  class="text-uppercase grey--text">
            <span class="font-weight-light">Todo</span>
            <span>Ninja</span>
        </v-toolbar-title>

        <v-spacer></v-spacer>

        <!-- Dropdown -->
        <v-menu offset-y>
            <template v-slot:activator="{ on,attrs }">
                <v-btn
                    text
                    color="grey"
                    v-bind="attrs"
                    v-on="on"
                >
                    <v-icon left>mdi-chevron-down</v-icon>
                    <span>Menu</span>
                </v-btn>
            </template>

            <v-list>
                <v-list-item
                    v-for="link in links"
                    :key="link.text"
                    router
                    :to="link.route"
                    color="primary"
                >
                    <v-list-item-title>{{ link.text }}</v-list-item-title>
                </v-list-item>
            </v-list>

        </v-menu>

        <!-- Signup Button -->
        <v-btn text color="grey">
            <span>Sign Out</span>
            <v-icon right>mdi-exit-to-app</v-icon>
        </v-btn>
    </v-app-bar>


    <v-navigation-drawer
        v-model="drawer" 
        app 
        color="primary"
        class="sidebar"
     >

        <v-row class="flex-column align-center">

            <!-- Avatar -->
            <v-col cols="12" class="text-center my-5">
                <v-avatar size="100">
                    <img src="/avatar-1.png" alt="">
                </v-avatar>
                <p class="white--text subtitle-1">The Net Ninja</p>
            </v-col>

            <!-- Popup -->
            <v-col cols="12" class="text-center mb-8">
                <popup-form @project-added="handleProjectAdded"></popup-form>
            </v-col>
        </v-row>


      <!-- Links -->
        <v-list>

            <v-list-item 
                v-for="link in links"
                :key="link.text"
                router
                :to="link.route"
            >   
                <v-list-item-action>
                    <v-icon class="white--text">mdi-{{link.icon}}</v-icon>
                </v-list-item-action>

                <v-list-item-content>
                    <v-list-item-title
                        class="white--text"
                    >
                        {{ link.text }}
                    </v-list-item-title>
                </v-list-item-content>

            </v-list-item>

        </v-list>

    </v-navigation-drawer>

  </nav>
</template>

<script>
    import PopupForm from './PopupForm.vue'

    export default {

        components: {
          PopupForm
        },

        data(){
            return{
                drawer: false,

                links: [
                    { icon: 'view-dashboard', text: 'Dashboard', route: '/' },
                    { icon: 'folder', text: 'My Projects', route: '/projects' },
                    { icon: 'account-group', text: 'Team', route: '/team' },
                ],

                snackbar: false,
            }
        },

        methods:{
          handleProjectAdded(){
            this.snackbar = true
          }
        }
    }
</script>

<style scoped>
    .sidebar{
        z-index: 100;
    }
</style>