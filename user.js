async function displayData() {
    let res= await fetch("http://localhost:3000/students")

    try{
        if(!res.ok){
            throw new Error("data not getting");
        }
        let data= await res.json()
        show(data)
    }catch(error){
        console.log(error.message)
    }

}
async function show(data) {
    let container=document.getElementById("container")
    let item= document.createElement("div")
    item.innerHTML=data.map(students=>{
        return `
        <p> :${students.name}</p>
       <img src='${students.image}'>
        `
    }).join("")
  container.append(item)
    
}
displayData()