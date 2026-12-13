
import { initializeApp } from 'firebase/app'
import {
  getFirestore, collection, onSnapshot,
  addDoc, deleteDoc, doc,
  query, where
} from 'firebase/firestore'

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC12FTCLsSXrqnNz1T5v2PLSTd8fz9-PG8",
  authDomain: "tinker1-da185.firebaseapp.com",
  projectId: "tinker1-da185",
  storageBucket: "tinker1-da185.firebasestorage.app",
  messagingSenderId: "290903351514",
  appId: "1:290903351514:web:01d2894f3bd85c43d145e3",
  measurementId: "G-BMLJY8HR17"
};


// init firebase
initializeApp(firebaseConfig)

// init services

const db = getFirestore()

// collection ref

const colRef = collection(db, 'books')

// queries 

const q = query(colRef, where("author", "==", "muneyuki kaneshiro")) // says search in specific collection & `where` helps sort out info like by a specific author(example: muneyuki kaneshiro)


// real time collection data
onSnapshot(colRef, (snapshot) => { // Runs once first, the runs everytime there is change and send new snapshot
  let books = [] // adds new object to the books array
  snapshot.docs.forEach((doc) => { 
  books.push({...doc.data(), id: doc.id}) // get data and id
  })
  console.log(books)
}) 
 

// adding documents

const addBookForm = document.querySelector('.add') // stores the add form we made into a constant
addBookForm.addEventListener('submit', (e) => { // fires function when form is submited
  e.preventDefault()

  addDoc(colRef, {  // first argument is collection which is stored in the 'colRef' const
    title: addBookForm.title.value, // second argument we get the inputs from the form and value
    author: addBookForm.author.value,})
  .then(() => { // after form is completed, it resets it 
    addBookForm.reset()
  })
})


// deleting documents

const deleteBookForm = document.querySelector('.delete') // stores the delete form we made into a constant
deleteBookForm = document.addEventListener('submit', (e) => { // fires function when form is submited
  e.preventDefault()

  const docRef = doc(db, 'books', deleteBookForm.id.value) // the function searches the database, collection, and ID

  deleteDoc(docRef)
   .then(() => { // after form is completed, it resets it 
    deleteBookForm.reset()
  })
})
 