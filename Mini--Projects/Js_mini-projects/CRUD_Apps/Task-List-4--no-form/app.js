//* ======================  DOM Elements ====================== //

const list = document.querySelector('#list');
const clearBtn = document.querySelector('.clear');
const inputEl = document.querySelector('#input');
const addBtn = document.querySelector('.fa-plus-circle');


// Dynamic Elements
const checkBtn = 'fa-check-circle';
const unCheckBtn = 'fa-circle-thin';
const textLineThrough = 'line-through';


//* ======================  Other Variables ====================== //

// let taskContainer = []
// let id = 0;

let taskContainer, id;

let taskData = localStorage.getItem('task-item')

if (taskData) {
    taskContainer = JSON.parse(taskData);
    id = taskContainer.length;
    loadTaskContainer(taskContainer);
} else {
    taskContainer = [];
    id = 0;
}

//* ======================  Event Listeners ====================== //
// Add task when enter key is pressed
document.addEventListener('keyup', displayTask)

// Add task when plus icon is pressed
addBtn.addEventListener('click', displayTask)


// Targeting the dynamically created items
list.addEventListener('click', (evt) => {
    if (evt.target.attributes.status) {
        const clickedEl = evt.target
        const status = clickedEl.attributes.status.value


        if (status === 'complete') {
            completeTask(clickedEl)
        } else if (status === 'delete') {
            deleteTask(clickedEl)
        }
    }

    // Local Storage
    localStorage.setItem('task-item', JSON.stringify(taskContainer))
})

// Clear
clearBtn.addEventListener('click', clearTasks)



//* ======================  Functions ====================== //

function addTask(task, id, done, trash) {

    if (trash) return;

    const toDoDone = done ? checkBtn : unCheckBtn;
    const toDoLine = done ? textLineThrough : '';

    const item = `
        <li class = "item">
            <i class="fa ${toDoDone} complete"  status = "complete" id ="${id}"></i>
            <p class = "text ${toDoLine}">${task}</p>
            <i class = "fa fa-trash-o delete" status="delete" id="${id}"></i>
        </li>
    `

    list.insertAdjacentHTML('beforeend', item);
}



function displayTask(evt) {
    if (evt.keyCode === 13 || evt.target.classList.contains('fa-plus-circle')) { //enter key
        const task = inputEl.value;
        if (task) {
            addTask(task, id, false, false)
            taskContainer.push({
                name: task,
                id: id,
                done: false,
                trash: false,
            })

            // Local Storage
            localStorage.setItem('task-item', JSON.stringify(taskContainer))

            id++;
        }
        inputEl.value = '';
    }
}


function completeTask(item) {
    item.classList.toggle(checkBtn);
    item.classList.toggle(unCheckBtn);

    const parentEl = item.closest('.item');
    const para = parentEl.querySelector('.text');

    para.classList.toggle(textLineThrough);

    // taskContainer[ item.id ]
    taskContainer[item.id].done = taskContainer[item.id].done ? false : true;
}


function deleteTask(item) {
    const parent = item.closest('.item');
    taskContainer[item.id].trash = true;
    parent.remove();
}


function loadTaskContainer(array) {

    array.forEach(item => {
        addTask(item.name, item.id, item.done, item.trash)
    });
}

function clearTasks() {
    localStorage.clear()
    location.reload()
}


//* ======================  Local Storage  ====================== //    