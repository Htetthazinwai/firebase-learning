import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {getFirestore,collection,addDoc,getDocs} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA3U7EdGXsvuk9Ld9yDLBCQkyZk9pygnKw",
  authDomain: "fir-learning-33cc4.firebaseapp.com",
  projectId: "fir-learning-33cc4",
  storageBucket: "fir-learning-33cc4.firebasestorage.app",
  messagingSenderId: "565869540145",
  appId: "1:565869540145:web:2d9675929b0b87fa1ef610",
  measurementId: "G-14QZQET9C4"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const saveBtn = document.getElementById("save-btn");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const studentUl = document.getElementById("student-list");

saveBtn.addEventListener("click", () => {
    const userData = {
      name: nameInput.value,
      age: parseInt(ageInput.value)
      
    };
    console.log(userData);
      
    
    addDoc(collection(db, "users"), userData);
    
    nameInput.value = "";
    ageInput.value = "";
    
});

async function getUsers() {
    const docs = await getDocs(collection(db, "users"));
    docs.forEach((doc) => {
        const user = doc.data();
        studentUl.innerHTML += `<li>${user.name} - ${user.age}</li>`;
        
    });
}
getUsers();


