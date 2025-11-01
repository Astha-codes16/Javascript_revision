// {/* <input type="text" id="Input" placeholder="Add the task">
//     <button id="Add">Add task</button>
//     <ul id="List"></ul>
//     <script src="script_my_todo.js"></script> */}
const input=document.getElementById("Input");
const addbtn=document.getElementById("Add");
const list=document.getElementById("List");
addbtn.addEventListener("click",()=>{
const task=input.value.trim();
if(task=="")
{
    return;
}
const li=document.createElement("li");
li.textContent=task;
const deletebtn=document.createElement("button");
deletebtn.textContent="Delete";
deletebtn.className="deletebtn";
deletebtn.addEventListener("click",()=>{
    list.removeChild(li);

})
li.appendChild(deletebtn);
list.appendChild(li);
input.value="";
})