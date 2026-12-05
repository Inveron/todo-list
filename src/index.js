import "./styles.css";
import { defaultPage } from "./page-populators/defaultPage.js";
import Project from "./todo-logic/project.js";
import ProjectList from "./todo-logic/projectList.js";
import Todo from "./todo-logic/todo.js";
import createPage from "./page-populators/createPage.js";

let projects = new ProjectList();
let main = document.getElementById("page-content");

let home = document.getElementById("home");
home.addEventListener("click", function(){
    main.innerHTML = "";
    defaultPage(projects);
})
let due = document.getElementById("due-soon");
due.addEventListener("click", function(){
    main.innerHTML = "";
})
let completed = document.getElementById("completed");
completed.addEventListener("click", function(){
    main.innerHTML = "";
})
let create = document.getElementById('create');
create.addEventListener("click", function(){
    main.innerHTML = "";
    createPage(projects);
})

main.innerHTML = "";
defaultPage(projects);