const inputElement = document.getElementById("taskinput");
const tasklist = document.getElementById("task-list");
const errormessage =document.getElementById("errormessage")

function Todonow(){
    if (inputElement.value===""){
        errormessage.textContent = "You Must Write Something";
        return;
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputElement.value;
        tasklist.appendChild(li);
        let span=document.createElement("span")
        span.innerHTML = "\u00d7";
        li.appendChild(span)
    }

    inputElement.value="";
    savedata()

    setTimeout(() => {errormessage.textContent=' '},300);
}

tasklist.addEventListener("click",(event)=>{
    if(event.target.tagName ==="LI"){
        event.target.classList.toggle("checked");
        savedata()
    }
    else if(event.target.tagName==="SPAN"){
        event.target.parentElement.remove();
        savedata()
    }
},false);

function savedata(){
    localStorage.setItem("data", tasklist.innerHTML);
}

function showingTask(){
    tasklist.innerHTML = localStorage.getItem("data")
}
showingTask();