async function fetchData() {
    let res= await fetch("http://localhost:3000/students")
    try{
        if(!res.ok){

            throw new Error("something went wrong")
        }
       let data= await res.json()
       showData(data);
    }
    catch(error){
        console.log(error.message)
    }
}
async function showData(data) {
    let container=document.getElementById("container")
    let item=document.createElement("div")
    item.innerHTML=data.map((students)=>{
        return `
        <p>Id:${students.id}</p>
        <p>Name:${students.name}</p>
        <button id='deletebtn${students.id}'>Delete</button>
        <button id='editbtn${students.id}'>Edit</button>
        
        `
    }).join("")
    container.appendChild(item)

    data.forEach(students=>{
        let delbtn=document.getElementById(`deletebtn${students.id}`)
        let editbtn=document.getElementById(`editbtn${students.id}`)
        delbtn.onclick=()=>{
            deleteData(students.id);
        }
         editbtn.onclick = () => {
            editData(students.id)
        }
    });
    
}

//delete data
async function deleteData(id) {
    let res= await fetch(`http://localhost:3000/students/${id}`,{"method":"DELETE"})
    try{
        if(!res.ok){
            throw new Error("something went wrong...")
        }
        alert("data deleted successfully...")

    }catch(error){
        console.log(error.message)
    }
}
//edit data

async function editData(id) {
    let studentsId=document.getElementById("id")
    let studentsName=document.getElementById("name")
    let image=document.getElementById("image")

    let res=await fetch(`http://localhost:3000/students/${id}`)
    try{
        if(!res.ok){
            throw new Error("Data is not getting into input fields");
        }
         let data=await res.json()
         studentsId.value=data.id
         studentsName.value=data.name
         image.value=data.image
    }
    catch(error){
        console.log(error.message)
    }
    
}
async function saveData() {
    let studentsId=document.getElementById("id").value
    let studentsName=document.getElementById("name").value
    let image=document.getElementById("image").value
    let obj={
        "name":studentsName,
        "image":image
    }
    let stmethod=studentsId?"PUT":"POST";
    const URL=studentsId?`http://localhost:3000/students/${studentsId}`:"http://localhost:3000/students"
    let res=await fetch(URL,{
        "method":stmethod,
        "headers":{
            "Content-Type":"application/json"
        },
        "body":JSON.stringify(obj)
    })
    try{
        if(!res.ok){
            throw new Error("Data is not found")
        }
        alert("data updated sucessfulyy...")
    }catch(error){
        console.log(error.message)
    }
}
document.addEventListener("DOMContentLoaded", fetchData)