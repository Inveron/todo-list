import Todo from "../todo-logic/todo.js";
import Project from "../todo-logic/project.js";
import ProjectList from "../todo-logic/projectList.js";


function createPage(projects) {
    let main = document.getElementById("page-content");
    let title = document.createElement("h1");
    title.innerHTML = "Create a to-do!";
    main.appendChild(title);

    let form = document.createElement("form");
    form.id = "createForm";

    let titleLabel = document.createElement("label");
    titleLabel.htmlFor = "titleInput";
    titleLabel.innerHTML = "To-do Title: ";
    form.appendChild(titleLabel);
    let titleInput = document.createElement("input");
    titleInput.id = "titleInput";
    titleInput.required;
    form.appendChild(titleInput);

    let descLabel = document.createElement("label");
    descLabel.htmlFor = "descInput";
    descLabel.innerHTML = "Description: ";
    form.appendChild(descLabel);
    let descInput = document.createElement("input");
    descInput.id = "descInput";
    form.appendChild(descInput);

    let dueLabel = document.createElement("label");
    dueLabel.htmlFor = "dueInput";
    dueLabel.innerHTML = "Due Date: ";
    form.appendChild(dueLabel)
    let dueInput = document.createElement("input");
    dueInput.type = "date";
    dueInput.id = "dueInput";
    form.appendChild(dueInput);

    let priorityLabel = document.createElement("label");
    priorityLabel.htmlFor = "priorityInput";
    priorityLabel.innerHTML = "Priority level: ";
    form.appendChild(priorityLabel);
    let priorityInput = document.createElement("input");
    priorityInput.id = "priorityInput";
    form.appendChild(priorityInput);

    let childLabel = document.createElement("label");
    childLabel.htmlFor = "childInput";
    childLabel.innerHTML = "Project (creates a new one if it doesnt already exist): ";
    form.appendChild(childLabel)
    let childInput = document.createElement("input");
    childInput.id = "childInput";
    form.appendChild(childInput);


    let submit = document.createElement("button");
    submit.type = "button";
    submit.innerHTML = "Add To-do!";
    submit.formTarget = "createForm";
    
    submit.addEventListener("click", function() {
        let newTodo = new Todo(titleInput.value, descInput.value, dueInput.value, priorityInput.value, false, childInput.value);
        let projectCounter = 0;
        
        console.log(newTodo.childOf);
        for (let i = 0; i < projects.list.length; i++) {
            if (newTodo.childOf == projects.list[i].title) {
                
                projectCounter++;
            }
            
        }

        if (projectCounter > 0) {
            projects.list[i].addTodo(newTodo);
            
        } else {
            let newProject = new Project(newTodo.childOf);
            newProject.addTodo(newTodo);

            projects.addProject(newProject);
            console.log("bruh");
        }
    })
    

    form.appendChild(submit);

    main.appendChild(form);
}

export default createPage