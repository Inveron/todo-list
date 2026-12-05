class Todo {
    constructor(title, desc, duedate, priority, completed, childOf) {
        this.title = title;
        this.desc = desc;
        this.duedate = duedate;
        this.priority = priority;
        this.completed = completed;
        this.childOf = childOf;
    }

    setTitle(value) {
        this.title = value;
    }

    setDesc(value) {
        this.desc  = value;
    }
    
    setDueDate(value) {
        this.duedate = value;
    }

    setPriority(value) {
        this.priority = value;
    }

    setNotes(value) {
        this.notes = value;
    }

    setCompleted(value) {
        this.completed = value;
    }

    setChildOf(value) {
        this.childOf = value;
    }
}

export default Todo;