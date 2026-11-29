const router = require('express').Router();

const todos = []
let idCounter = 0;
router.get('/', (req, res) => { 
    res.json(todos);
});

router.get('/:id', (req, res) => {
    const todoId = Number(req.params.id);
    const todo = todos.find(t => t.id === todoId);  
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    res.json(todo);
});

router.post('/', (req , res) => {
    const { title, description } = req.body;
    const newTodo = { id: idCounter++, title, description };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});
router.patch('/:id' , (req, res) => {
    const  todoId = Number(req.params.id);
    const {title, description } = req.body;
    const todo = todos.find(t => t.id === todoId);
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    res.json(todo);
});
router.delete('/:id', (req, res) => {
    const  todoId = Number(req.params.id);
    const todo = todos.find(t => t.id === todoId);
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    todos.splice(todos.indexOf(todo), 1);
    res.json({ message: 'Todo deleted' });
});

module.exports = router;