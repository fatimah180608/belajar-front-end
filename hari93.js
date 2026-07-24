class TodoApp {
    constructor() {
        this.todos = JSON.parse(localStorage.getItem("todos")) || [];
        this.filter = "all";
        this.init();
    }

    init() {
        this.form.addEventListener("submit", e => this.addTodo(e));
        this.render();
    }

    addTodo(e) {
        e.preventDefault();
        const text = this.input.value.trim();
        if (!text) return;
        this.todos.push({ id: Date.now(), text, done: false });
        this.save();
        this.render();
    }

    save() {
        localStorage.setItem("todos", JSON.stringify(this.todos));
    }
}