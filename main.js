const inputTask = document.getElementById('inputtask')
const btnButton = document.getElementById('btn')
const todoList = document.getElementById('todolist')


btnButton.addEventListener('click', ()=>{
    if(inputTask.value ===""){
        alert("please write something...")
    }else{
        let li = document.createElement('li')
        li.textContent = inputTask.value
        todoList.appendChild(li)
        
        let span = document.createElement('span')
        span.textContent = '\u00d7'
        li.appendChild(span)
    }
    inputTask.value = ''
})


todoList.addEventListener('click', (e) =>{
    if(e.target.tagName ==="SPAN"){
        e.target.parentElement.remove()
    }
})