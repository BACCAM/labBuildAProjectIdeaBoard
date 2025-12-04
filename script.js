const projectStatus = {
    "PENDING": {description: "Pending Execution"},
    "SUCCESS": {description: "Executed Successfully"},
    "FAILURE": {description: "Execution Failed"}
  }
  
  class ProjectIdea {
    constructor(title, description) {
      this.title = title;
      this.description = description;
      this.status = projectStatus.PENDING;
    }
  
    updateProjectStatus(newStatus) {
      this.status = newStatus;
    }
  
    formatToString() {
      return `${this.title} (${this.status.description}) - ${this.description}\n`;
    }
  };
  
  class ProjectIdeaBoard {
    constructor(title) {
      this.title = title;
      this.ideas = [];
    }
  
    pin(projectIdea) {
      this.ideas.push(projectIdea);
    }
  
    unpin(projectIdea) {
      this.ideas.pop();
    }
  
    count() {
      return this.ideas.length;
    }
  
    formatToString() {
      let output = `${this.title} has ${this.count()} idea(s)\n`;
  
      for(let idea of this.ideas) {
        output+= idea.formatToString();
      }
      return output;
    }
  }
  
  