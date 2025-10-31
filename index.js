let todoList = 
JSON.parse(localStorage.getItem('todoList')) || [
  
  
  {
    item:'Buy Milk',
    duedate: '4/10/2025',
    },
  {
    item: 'Go to College',
    duedate: '4/10/2025',
  
  }
];
displayItems();



function addTodo(){
  let inputElement = document.querySelector('#todo-input');
  let dateElement = document.querySelector('#todo-input2');
  let todoItem = inputElement.value;
  let dateitem = dateElement.value;
  todoList.push({item: todoItem, 
    duedate: dateitem}
  );
  localStorage.setItem('todoList',JSON.stringify(todoList));
  inputElement.value = ' ';
  dateElement.value = ' ';

  displayItems();
};

function displayItems(){
  let containerElement = document.querySelector('.todo-container');
  let newHtml = '';
  for(let i =0; i < todoList.length; i++){
    let {item, duedate} = todoList[i];
    newHtml +=  `
          <span>${item}</span>
          <span>${duedate}</span>
          <button class="btn-delete" onclick="deleteItem(${i})">Delete</button>
      `;
  }

  containerElement.innerHTML = newHtml;

};
function deleteItem(index){
  todoList.splice(index, 1);
  localStorage.setItem('todoList',JSON.stringify(todoList));
  displayItems()
}