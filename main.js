let users=[]

const form=document.getElementById('userform')
const tablebody=document.getElementById('tablebody')
const editIndexInput=document.getElementById('editIndex')

// add entry to users
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    // get name and email
    const name=document.getElementById('name').value
    const email=document.getElementById('email').value
    if(editIndexInput.value==""){
       // add name and email to users
    users.push({name,email}) 
    }else{
        users[editIndexInput.value]={name,email}
        editIndexInput.value=""
    }
    
    form.reset()
    console.log(users);
    displayusers()
})

// sers should be listed table body
const displayusers=()=>{
    tablebody.innerHTML=""
    users.forEach((user,index)=>{
        tablebody.innerHTML +=`
        <tr>
        <td>${index+1}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>
        <div class="d-flex">
        <button onclick="editUser(${index})" class="btn btn-warning">Edit</button>
                        <button onclick="deleteuser(${index})" class="btn btn-danger ms-3">Delete</button>

                    </div>
                </td>
            </tr>
        `
    })
}

const editUser=(index)=>{
 document.getElementById('name').value=   users[index].name
  document.getElementById('email').value=   users[index].email
  editIndexInput.value=index



}

// delete
const deleteuser=(index)=>{
    if(confirm("Are you sure you want to delete the data?")){
        users.splice(index,1)
        displayusers()
    }
}

