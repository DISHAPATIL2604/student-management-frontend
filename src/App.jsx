import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

// copied from main.jsx

function App() {
  const BASE_URL = 'https://student-management-79sh.onrender.com'

  const [students, setStudents] = useState([])
  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [update , setUpdate] = useState(false)

   async function getStudents() {
    const response = await axios.get(BASE_URL + '/students')
    setStudents(response.data)
  }
  
  useEffect(() => {
  getStudents()
}, [])// Arrow function

  // useState is a hook that allows us to add state to functional components.
  // It returns an array with two elements: the current state value and a function to update it.
  // conventionally, we use array destructuring to assign these two elements to variables.
function handleId(event){
  setId(event.target.value)
}
function handleName(event){
  setName(event.target.value)
}
function handleCourse(event){
  setCourse(event.target.value)
}
// async function sendData(){
//   const response = await axios.post(BASE_URL + '/students' , {
//     id: id,
//     name: name,
//     course: course
//     ---it is the pair of key : vairiable pair inside object, so javascript donet confuse bet anything
//   })
//   ---response by data is oject and message is key in that object
//   alert(response.data.message)
  
// }

async function sendData(){
  if(update == false){ 
    const response = await axios.post(BASE_URL + '/students',{

     id : id,
     name : name,
     course : course
    })
    alert(response.data.message)
  } else { //call put method
    await axios.put(BASE_URL + '/students/' + id,{
      id:id,
      name:name,
      course:course
    })
    alert(response.data.message)
  }
}

function editStudent(student){
  setId(student.id)
  setName(student.name)
  setCourse(student.course)
  setUpdate(true)

}

async function deleteStudent(id){
  const response = await axios.delete(BASE_URL + '/students/' + id)
  alert(response.data.message)
  getStudents()
}

  return (
    // if you have multiple components then have a wrapper i.e div
    // always used className not class as babel will get confused bet the class name
    // Browsers do not understand JSX markup natively.
    // Babel converts tags like <h1>Hello</h1> into standard function calls like React.createElement('h1', null, 'Hello')
    <div className='container'>
      <h1>Student ERP</h1>
   {/* // inout box */}
      <form className='student-form'>
        {/* student-form it creates a form for app.css student-form that styles the form and take info */}
        <input type="number" placeholder="Student ID" onChange={handleId} value={id} />
        <input type="text" placeholder="Student Name" onChange={handleName} value={name} />
        <input type="text" placeholder="Student Course" onChange={handleCourse} value ={course} />
        <button onClick={sendData}>{update?"Update":"Submit"}</button>
        {/* use ternary operator to change Submit button to update when clicked on update...
        if update is a boolen variable which is initally false => submit
        if update is true => update */}
      </form>

      <table>
        <thead>
          <tr>
            {/* table header */}
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Student Course</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
           {students.map((student) => {
            return (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td><button className="edit-btn" onClick={() => {editStudent(student)}}>Edit</button></td>
              {/* //editStudent() is calling..editStudent is name , onClick call the function.
              // when student clicks pass detail , editStudent(student) method passes the student row to the function n it will be called directly
              // onClick={() => {}} this is called call tags */}
              <td><button className="delete-btn" onClick={() => {deleteStudent(student.id)}}>Delete</button></td>
              </tr>
              )
            })}
        </tbody>
      </table>
    </div>
  )
}

export default App