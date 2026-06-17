

const taskForm = document.querySelector("#task-form");

taskForm.addEventListener("submit", saveTask);

function saveTask(event){
    event.preventDefault();

    console.log("lagrte trykket")
}