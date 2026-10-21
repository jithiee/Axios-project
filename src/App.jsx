import { useEffect, useState } from "react"
import api from "./api/axios"


function App() {

  const [datas , setDatas] = useState([])
  const [formData , setFormData ] = useState({
    name :'',
    email :'',
    course :''
  })

  const [editId , setEditID] = useState(null)
  

  const fetchData = async()=>{
      const res = await api.get("/students")
      setDatas(res.data) 
  }


  
useEffect(()=>{
  fetchData()
},[datas])


const deleteData =async(id)=>{
  try{
      const is_confirm = window.confirm("Are you sure this data delete ?")
    
      if(is_confirm){
          await api.delete(`/students/${id}`)
          // fetchData()
      }
      
  }catch(err){
    console.log("Error :" , err);
    
  }
 
}


const handleChange =(e)=>{
    const {name , value} = e.target ;
      setFormData({...formData , [name] : value})
}


// console.log(formData);

const handleSubmit= async(e)=>{
    e.preventDefault()

    if(editId){
      await api.put(`/students/${editId}`, formData)
      setEditID(null)

       setFormData({
          name : '',
          email :'',
          course :''
        })

        alert("data updated ...")
      // fetchData()
    }else{
         const res =  await api.post("/students" , formData)
        setFormData({
          name : '',
          email :'',
          course :''
        })

   console.log(res);
   

    alert('new student created succussfuly!')
    // fetchData()
}

    }

    

const editData =(student)=>{
   setFormData({
    name : student.name,
    email : student.email ,
    course :student.course
   })

   setEditID(student.id)
}


  return (
    <>
   
   <form  onSubmit={handleSubmit} >
    {/* name  */}
      <label htmlFor="">Name : </label>
      <input 
        type="text"
        placeholder="Enter your name"
        name="name"
        value={formData.name}
        onChange={handleChange}

        /> <br /> <br />
      
      {/* email  */}
      <label htmlFor="">Email : </label>
      <input 
        type="email"
        placeholder="Enter your email"
        name="email"
        value={formData.email}
        onChange={handleChange}

        /> <br /> <br />
       
       {/* course  */}
      <label htmlFor="">Course : </label>
      <input 
        type="text"
        placeholder="Enter your course"
        name="course"
        value={formData.course}
        onChange={handleChange}

        /> <br /> <br />

     <button type="submit">{editId ? "update" : 'create'}</button>

  <hr />
   </form>




    <ul>
      {
        datas.map((item)=>(
          <li key={item.id}>
            <p>{item.id}</p>
            <p>{item.name}</p>
            <p>{item.email}</p>
            <p>{item.course}</p>
            <button onClick={()=>deleteData(item.id)} >delete</button>
            <button onClick={()=> editData(item)} >edit</button>
            <hr />
          
          </li>
        ))
      }
    </ul>
 
     
    </>
  )
}

export default App
