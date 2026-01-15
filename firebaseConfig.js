// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAQDu52zmTr6TslUs9VUEY-30jra1ddcGY",
  authDomain: "my-todo-af882.firebaseapp.com",
  projectId: "my-todo-af882",
  storageBucket: "my-todo-af882.firebasestorage.app",
  messagingSenderId: "899020496918",
  appId: "1:899020496918:web:2e1c2a038239c598811537",
  measurementId: "G-52772WFV4Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default firebaseConfig