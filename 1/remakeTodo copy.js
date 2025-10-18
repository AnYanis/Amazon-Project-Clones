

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

    if (name === '' && duedate === '') {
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

    todoList.forEach( (todoObject, index)=> {
       
        const {name, duedate}= todoObject;

        todolistHTML += `<div class="todocells">${name}</div>
                        <div class="todocells">${duedate} </div>  
                        <button class="deletebutton todocells" onclick="todoList.splice(${index},1);showTodoList()">Delete</button>`

    });
    document.querySelector('.numberoflist').innerHTML = todolistHTML;
}

