class TaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
    }

    bindEvents() {
        document.getElementById('addBtn').addEventListener('click', () => this.addTask());
        document.getElementById('taskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        document.getElementById('clearCompleted').addEventListener('click', () => this.clearCompleted());
    }

    addTask() {
        const input = document.getElementById('taskInput');
        const text = input.value.trim();
        
        if (text) {
            this.tasks.unshift({
                id: Date.now(),
                text: text,
                completed: false,
                createdAt: new Date().toLocaleDateString()
            });
            input.value = '';
            this.save();
            this.render();
        }
    }

    toggleTask(id) {
        this.tasks = this.tasks.map(task => 
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        this.save();
        this.render();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.save();
        this.render();
    }

    clearCompleted() {
        this.tasks = this.tasks.filter(task => !task.completed);
        this.save();
        this.render();
    }

    save() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    render() {
        const taskList = document.getElementById('taskList');
        const totalSpan = document.getElementById('totalTasks');
        const completedSpan = document.getElementById('completedTasks');
        const clearBtn = document.getElementById('clearCompleted');

        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;

        totalSpan.textContent = `${total} tasks total`;
        completedSpan.textContent = `${completed} completed`;

        if (total === 0) {
            taskList.innerHTML = '<div class="empty-state">No tasks yet. Add one above! 🎯</div>';
            clearBtn.style.display = 'none';
            return;
        }

        taskList.innerHTML = this.tasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                       onchange="taskManager.toggleTask(${task.id})">
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <button class="delete-btn" onclick="taskManager.deleteTask(${task.id})" title="Delete task">×</button>
            </div>
        `).join('');

        clearBtn.style.display = completed > 0 ? 'block' : 'none';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
});
