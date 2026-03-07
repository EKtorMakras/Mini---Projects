import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDDGC-pldj2XAteIl_S8hP1hBac0XW5Kjc",
  authDomain: "todo-ninja-vuetify-dab55.firebaseapp.com",
  projectId: "todo-ninja-vuetify-dab55",
  storageBucket: "todo-ninja-vuetify-dab55.appspot.com",
  messagingSenderId: "491673116546",
  appId: "1:491673116546:web:8144400204e20950b3399b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);    
const db = getFirestore(app);

export default db