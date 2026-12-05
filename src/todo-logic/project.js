class Project {
    constructor(title) {
        this.title = title;
        this.todos = [];
    }

    setTitle(value) {
        this.title = String(value);
    }

    addTodo(todo) {
        todo.childOf = this.title;
        this.todos.push(todo);
    }

    removeTodo(todo) {
        for (let i = 0; i < (this.todos.length -1); i++) {
            if(todos[i].title = todo.title) {
                this.todos = this.todos.slice(i);
            }
        }
    }
}

export default Project;