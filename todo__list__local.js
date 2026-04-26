let list = document.querySelector(".todolist");
let form__add = document.querySelector(".addtodo");
let btn__select = document.querySelector(".btn__select");
let btn__clearCpl = document.querySelector(".clear");

let SelectMod = false;
let todo__list = JSON.parse(localStorage.getItem("todoList")) || [];

function display() {
  list.innerHTML = "";

  if (todo__list.length == 0) {
    SelectMod = false;
    btn__select.textContent = "Chọn";
    btn__clearCpl.innerHTML = "Clear checked";
    number__all();
    number__active();
    number__completed();
    return;
  }

  todo__list.forEach((todo) => {
    let li = document.createElement("li");
    li.innerHTML = `
            <input type="checkbox" 
            class="done-checkbox" 
            data-id="${todo.id__todo}">

            <input type="checkbox" 
            class="delete-checkbox hidden"
            data-id="${todo.id__todo}"> 
            
            <span>${todo.input__todo}</span>
    `;
    let doneCb = li.querySelector(".done-checkbox");
    let deleteCb = li.querySelector(".delete-checkbox");

    if (SelectMod == true) {
      doneCb.classList.add("hidden");
      deleteCb.classList.remove("hidden");
      btn__select.textContent = "Hủy";
      btn__clearCpl.innerHTML = "Xóa";
    } else {
      btn__select.textContent = "Chọn";
      btn__clearCpl.innerHTML = "Clear checked";
    }

    deleteCb.checked = todo.selected;
    doneCb.checked = todo.done;

    list.appendChild(li);
  });
  number__all();
  number__active();
  number__completed();
}

function saveToLocal(){
  localStorage.setItem("todoList",JSON.stringify(todo__list));
}

function add__todo(e) {
  let input = document.querySelector(".addtodo input");
  let input__todo = input.value.trim();
  let id__todo = Date.now();

  let todo = {
    id__todo,
    input__todo,
    done: false,
    selected: false,
  };
  if(input__todo == ""){
    alert("Cần nhập việc làm");
    return;
  }
  todo__list.push(todo);
  form__add.reset();
  saveToLocal();
  display();
}

function SelectModFalse() {
  todo__list = todo__list.map((cancel) => {
    cancel.selected = false;
    return cancel;
  });
}

function number__all() {
  let number = document.querySelector(".tab__all");
  number.innerHTML = `${todo__list.length}`;
}

function number__active() {
  let number = document.querySelector(".tab__active");
  let dem = todo__list.filter((Todo__active) => !Todo__active.done);
  number.innerHTML = `${dem.length}`;
}

function number__completed() {
  let number = document.querySelector(".tab__completed");
  let dem = todo__list.filter((completed) => completed.done);
  number.innerHTML = `${dem.length}`;
}

btn__select.addEventListener("click", () => {
  SelectMod = !SelectMod;
  if(!SelectMod){
    SelectModFalse();
  }
  display();
});

list.addEventListener("change", (todo) => {
  if (todo.target.classList.contains("done-checkbox") && SelectMod == false) {
    let id = Number(todo.target.dataset.id);
    //js thuần thì cách này gọn hơn
    let t = todo__list.find((t) => t.id__todo == id);
    if (t) t.done = !t.done;

    //cách này học react cần dùng vì react cần state mới:
    // todo__list = todo__list.map((t) => {
    //   if (t.id__todo == id ) {
    //     t.done = !t.done;
    //   }
    //   return t;
    // });
    saveToLocal();
    display();
  }

  if (todo.target.classList.contains("delete-checkbox") && SelectMod == true) {
    let id = Number(todo.target.dataset.id);
    let t = todo__list.find((dcb) => dcb.id__todo == id);
    if(t) t.selected = !t.selected;
    display();
  }
});

form__add.addEventListener("submit", (e) => {
  e.preventDefault();
  add__todo(e);
  number__all();
});

btn__clearCpl.addEventListener("click", (c) => {
  if (btn__clearCpl.textContent.includes("Clear checked")) {
    todo__list = todo__list.map((todo) => {
      if (todo.done == true) {
        todo.done = false;
      }
      return todo;
    });
  } else if (btn__clearCpl.textContent.includes("Xóa")) {
    todo__list = todo__list.filter((todo) => !todo.selected);
    SelectMod = false;
  }
  saveToLocal();
  display();
});

display();