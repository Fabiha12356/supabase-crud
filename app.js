const supabaseUrl = "https://wmflitippmldqpfvxixt.supabase.co";
const supabaseKey = "sb_publishable_0VvRE72u8ZALMxvFXcuC5w_vAFO97BS";



const { createClient } = supabase;
const client = createClient(supabaseUrl, supabaseKey);


//getting;-

let Name = document.querySelector("#naam");
let Course = document.querySelector("#cou_name");
let Email = document.querySelector("#email");
let subBtn = document.querySelector("#btn");
let form_div = document.querySelector("#parent")
let  btndiv= document.querySelector("#btndiv")
console.log(btndiv)
console.log(form_div);


//creating:-
let button = document.createElement("button");
let div1 = document.createElement("div");
let div2 = document.createElement("div");
let h1 = document.createElement("h1");


//Events:-

subBtn.addEventListener("click", async (e) => {
  if (Name.value === "" || Course.value === "" || Email.value === "") {
    Swal.fire({
      icon: "error",
      title: "Please! fill All fields",
    });
    return;
  }
  else {
    try {
      e.preventDefault();
      //data insert :-
      const { error } = await client
        .from('Student-data')
        .insert([{
          name: Name.value,
          course: Course.value,
          email: Email.value,
        }])
         //sweets alerts:-
         Swal.fire({
      title: "successfully!",
      icon: "success",
      draggable: true
    });
    button.innerHTML = "Organize Data !"
     btndiv.append(button);
    }
    catch (error) {
      console.log(error);
    }
  }
  //input fileds:-
  Name.value = "";
  Course.value = "";
  Email.value = "";
})

button.addEventListener("click", async (e) => {
  e.preventDefault();
  try {
    const { data, error } = await client
      .from('Student-data')
      .select()
    form_div.className = "hide";
    h1.innerHTML = "User's Data !"
    h1.style.textAlign= "center"
    h1.style.color = "white"
    document.body.append(h1)
    div1.className = "center"
    document.body.append(div1);
   data.forEach((student)=>{
         div2.innerHTML += `
         <div class="card usersUi my-2" style="width: 18rem;">
  <div class="card-body">
    <h5 class="card-title">${student.name}</h5>
    <h6 class="card-title">${student.course}</h6>
    <h6 class="card-title">${student.email}</h6>
     <button type="button" class="btn btn-primary btn-lg px-4 gap-3 editbtn" fdprocessedid="yzcxo8" >Edit</button>
     <button type="button" class="btn btn-outline-secondary btn-lg px-4 delbtn" fdprocessedid="f77nnp" >Delete</button>
  </div>
         </div>`
   })
div2.className = "mid";
    div1.append(div2);




let editbtn = document.querySelectorAll(".editbtn");
let delbtn = document.querySelectorAll(".delbtn");


editbtn.forEach((btn,index) => {
  btn.addEventListener("click" , async (e) =>{
       form_div.style.display = "none";
    button.style.display = "none"
    e.preventDefault();
  //sweet alerts
  let student = data[index];

  const { value: formValues } = await Swal.fire({
  title: "Multiple inputs",
  html: `
    <input id="swal-input1" class="swal2-input" placeholder="Name" value="${student.name}">
    <input id="swal-input2" class="swal2-input" placeholder="Course" value="${student.course}">
    <input id="swal-input3" class="swal2-input" placeholder="Email" value="${student.email}">
  `,
  focusConfirm: false,
  preConfirm: () => {
    return [document.getElementById("swal-input1").value,
       document.getElementById("swal-input2").value,
       document.getElementById("swal-input3").value];
  }
});
console.log(formValues);
//updated:-

const updateDta ={
  name : formValues[0],
  course: formValues[1],
  email : formValues[2],
}
const { error } = await client
  .from('Student-data')
  .update(updateDta)
  .eq('id', student.id);

})
});


delbtn.forEach((btn,index)=>{
  btn.addEventListener("click", async (e)=>{
          form_div.style.display = "none";
    button.style.display = "none"
    e.preventDefault();
  let student = data[index];
  console.log(student.id);
  // deleted
  const response = await client
  .from('Student-data')
  .delete()
  .eq('id', student.id);
  })
})








  }
  catch (error) {
    console.log("ok");
  }

  

})






