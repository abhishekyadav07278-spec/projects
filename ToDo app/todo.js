const addTask=document.querySelector(".addtask");
const inputtask=document.querySelector("#textaria");
const list=document.querySelector(".list-item");
const deletebtn=document.querySelector(".delete");
const Addtasks=()=>{
    let listdiv=document.createElement("div");
     let hr=document.createElement("hr");
     let checkBox=document.createElement("input");
     let span=document.createElement("span");
     let div=document.createElement("div");
     let icon=document.createElement("i");
      checkBox.type="checkbox";
    icon.classList.add("fa-regular");
    icon.classList.add("fa-trash-can");
    div.classList.add("delete");
    listdiv.classList.add("list-items");
      listdiv.appendChild(checkBox);
      listdiv.appendChild(span);
      listdiv.appendChild(div);
      div.appendChild(icon);
    list.appendChild(listdiv);
    listdiv.append(hr);
    span.innerText=inputtask.value;
    inputtask.value="";
}


addTask.addEventListener("click",()=>{
    if (inputtask.value!=""){
        Addtasks();
    }
})

list.addEventListener("click",(event)=>{
    let item=event.target.parentElement.parentElement; 
    // event.target = icon (I) , event.target.parentElement= first parent (div)
    // event.target.parentElement.parentElement = parent ka parent (list-items vala div)
    if(event.target.nodeName=="I"){
        item.remove();
    }
    
})