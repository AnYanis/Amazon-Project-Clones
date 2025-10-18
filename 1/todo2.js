const todoList = [
    { name: 'make dinner', dueDate: '10-3-2025' },
    { name: 'wash dishes', dueDate: '10-3-2025' }
];



renderTodoList()

function renderTodoList() {
    let todoListHTML = '';

    for (let i = 0; i < todoList.length; i++) {
        const todo = todoList[i];

        todoListHTML += `
          <div class="todo-cell">${todo.name}</div>
          <div class="todo-cell">${todo.dueDate}</div>
          <button class="todo-cell deletebutton" onclick="todoList.splice(${i},1); renderTodoList()">Delete</button>
        `;
    }

    document.querySelector('.numberoflist').innerHTML = todoListHTML;
}

function addTodo() {
    const inputElement = document.querySelector('.inputname');
    const dateElement = document.querySelector('.inputdate');

    const dueDate = dateElement.value;


    const name = inputElement.value;

    if (name === '' || dueDate === '') {
        alert('Please enter both task and date!');
        return;
    }

    todoList.push({
        name: name,
        dueDate: dueDate
    });

    
    inputElement.value = '';
    dateElement.value = '';

    renderTodoList();

}

