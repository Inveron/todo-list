import Todo from "../todo-logic/todo.js";
import Project from "../todo-logic/project.js";
import ProjectList from "../todo-logic/projectList.js";
import { todoPopulator } from "./todoPopulator.js";

export function defaultPage(projects) {
    let list = projects.list;
    console.log(projects.list);

    let main = document.getElementById("page-content");

    let title = document.createElement("h1");
    title.innerHTML = "Welcome to the to-do list!";
    
    main.appendChild(title);
    console.log(list.length)
    if (list.length > 0) {
        let projectList = document.createElement("div");
        projectList.id = "project-list";

        let subtitle = document.createElement("h3");
        subtitle.innerHTML = "Heres your current projects!";
        projectList.appendChild(subtitle);

        for (let i = 0; i < list.length; i++) {
            let projTitle = document.createElement("h4");
            projTitle.innerHTML = list[i].title;
            projectList.appendChild(projTitle);
            let projInfo = document.createElement("div");
            projInfo.id = "project-info";
            
            for(let j = 0; j < list[i].todos.length; j++) {
                let todo = document.createElement("h5");
                todo.classList.add("info-text");
                todo.innerHTML = list[i].todos[j].title;

                let todoInfo = document.createElement("div");
                todoInfo.classList.add("todo-info");
                todoPopulator(todoInfo, list[i].todos[j]);
                todoInfo.style.display = "none";
                todo.appendChild(todoInfo);


                todo.addEventListener("click", function() {
                    if (todoInfo.style.display == "block") {
                        todoInfo.style.display = "none";
                    } else {
                        todoInfo.style.display = "block";
                    }
                })

                projInfo.appendChild(todo);
            }

            projectList.appendChild(projInfo);
        }

        main.appendChild(projectList);
    } else {
        let subtitle = document.createElement("h3");
        subtitle.innerHTML = "This place is way too empty, add a project from the create page!";
        let blankIcon = document.createElement("div");
        blankIcon.id = "blank-icon";
        blankIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M4,19q-0.42,0-0.71-0.29Q3,18.43 3,18t0.29-0.71T4,17H14q0.43,0 0.71,0.29T15,18t-0.29,0.71T14,19H4Zm14,0q-0.43,0-0.71-0.29Q17,18.43 17,18t0.29-0.71T18,17h2q0.43,0 0.71,0.29T21,18t-0.29,0.71T20,19H18ZM4,15q-0.42,0-0.71-0.29T3,14t0.29-0.71T4,13H6q0.43,0 0.71,0.29T7,14T6.71,14.71T6,15H4Zm6,0q-0.42,0-0.71-0.29T9,14t0.29-0.71Q9.58,13 10,13H20q0.43,0 0.71,0.29T21,14t-0.29,0.71T20,15H10ZM4,11q-0.42,0-0.71-0.29Q3,10.43 3,10Q3,9.57 3.29,9.29T4,9H15q0.43,0 0.71,0.29T16,10t-0.29,0.71T15,11H4Zm15,0q-0.43,0-0.71-0.29Q18,10.43 18,10q0-0.43 0.29-0.71T19,9h1q0.43,0 0.71,0.29T21,10t-0.29,0.71T20,11H19ZM4,7Q3.58,7 3.29,6.71Q3,6.43 3,6T3.29,5.29T4,5H9Q9.43,5 9.71,5.29T10,6T9.71,6.71T9,7H4Zm9,0q-0.42,0-0.71-0.29Q12,6.43 12,6t0.29-0.71T13,5h7q0.43,0 0.71,0.29T21,6T20.71,6.71T20,7H13Z"/></svg>'
        
        
        main.appendChild(subtitle);
        main.appendChild(blankIcon);
    }


}

export default defaultPage