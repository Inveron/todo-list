class ProjectList {
    constructor() {
        this.list = [];
    }
    
    getList() {
        return this.list;

    };

    addProject(project) {
        this.list.push(project);
        console.log("project added!");
    }
    removeProject(project) {
        for (let i = 0; i < (list.length -1); i++) {
            if(list[i].title = project.title) {
                list = list.slice(i);
            }
        }
    }


    
}

export default ProjectList;