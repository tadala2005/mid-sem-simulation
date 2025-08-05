const todos = [
    {
        id: 1,
        description: "Buy groceries",
        dueDate: "2025-08-05",
        done: false,
        priority: "high",
        createdAt: "2025-08-01T09:00:00Z"
    },
    {
        id: 2,
        description: "Finish JavaScript assignment",
        dueDate: "2025-08-06",
        done: false,
        priority: "medium",
        createdAt: "2025-08-02T14:30:00Z"
    },
    {
        id: 3,
        description: "Call plumber for kitchen leak",
        dueDate: "2025-08-04",
        done: true,
        priority: "high",
        createdAt: "2025-08-01T16:45:00Z"
    },
    {
        id: 4,
        description: "Book doctor appointment",
        dueDate: "2025-08-08",
        done: false,
        priority: "low",
        createdAt: "2025-08-03T11:15:00Z"
    },
    {
        id: 5,
        description: "Clean the garage",
        dueDate: "2025-08-10",
        done: false,
        priority: "medium",
        createdAt: "2025-08-03T18:20:00Z"
    }
];


todos.forEach(element => {
    console.log(`Description: ${element.description}`);
    console.log(`Due Date: ${element.dueDate}`);
    
});

todos.filter(todo => todo.done).forEach(todo => {
    console.log(`Done Todo: ${todo.done = false}`);
})
