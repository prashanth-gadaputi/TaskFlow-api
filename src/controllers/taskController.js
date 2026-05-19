let tasks = [];
let currentId = 1;

// Get all tasks
export const getTasks = (req, res) => {
    res.status(200).json(tasks);
};

// Create task
export const createTask = (req, res) => {

    const { text } = req.body;

    if (!text || text.trim() === '') {
        return res.status(400).json({
            error: 'Task text required'
        });
    }

    const newTask = {
        id: currentId++,
        text: text,
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
};

// Update task
export const updateTask = (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            error: 'Task not found'
        });
    }

    task.completed = req.body.completed;

    res.status(200).json(task);
};

// Delete task
export const deleteTask = (req, res) => {

    const id = parseInt(req.params.id);

    tasks = tasks.filter(task => task.id !== id);

    res.status(204).end();
};