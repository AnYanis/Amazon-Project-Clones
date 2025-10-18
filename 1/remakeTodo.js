

const todoList = [{
    name: 'Code',
    duedate: '11-03-2025'
}];

showTodoList();


function addTodo() {
    const inputElement = document.querySelector('.inputname');
    const inputdate = document.querySelector('.inputdate');


    const name = inputElement.value;
    const duedate = inputdate.value;

    if (name === '' & duedate === '') {
        alert('⚠️Please Enter Your Task and Date')
        return;
    }
    if (duedate === '') {
        alert('⚠️ Please Select a Due Date');
        return;
    }

    if (name === '') {
        alert('⚠️ Please Enter Your Task');
        return;
    }


    todoList.push({
        name: name,
        duedate: duedate
    });


    inputElement.value = '';
    inputdate.value = '';

    showTodoList();
}


function showTodoList() {
    let todolistHTML = '';

    for (let i = 0; i < todoList.length; i++) {
        const todo = todoList[i];

        todolistHTML += `<div class="todocells">${todo.name}</div>
                        <div class="todocells">${todo.duedate} </div>  
                        <button class="deletebutton todocells" onclick="todoList.splice(${i},1);showTodoList()">Delete</button>
                        `
    }

    document.querySelector('.numberoflist').innerHTML = todolistHTML
}

