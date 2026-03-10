let input = document.querySelector("#input");
let arr = [];
let tasks = document.querySelector(".tasks .newTasks");

function addNewTask() {

    let val = input.value;

    if (val.length == 0) {
        alert("please enter the Task");
        return;
    }

    arr.push(val);

    input.value = "";

    renderr();
}

function renderr() {

    tasks.innerHTML = "";

    arr.forEach((el, index) => {

        tasks.innerHTML += `
        <li>
        ${el}
        <button onclick="deleteTask(${index})">Delete</button>
        </li>
        `;
    });
}

function deleteTask(i){

    arr = arr.filter((task,index)=> index !== i);

    renderr();
}
