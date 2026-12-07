


let tasks = [
  {

    id: 1,
    title: "Launch beta version dashboard",
    dueDate: "2026-11-20",
    priority: "high",
    completed: false

  },

  {
    id: 2,
    title: "Review student array submissions",
    dueDate: "2026-11-15",
    priority: "medium",
    completed: true

  },

  {
    id: 3,
    title: "Optimize local storage synchronization",
    dueDate: "2026-11-15",
    priority: "low",
    completed: true
  }


];


let contacts = [
  {
    id: 1,
    fullName: "Jerry Jerry",
    email: "jerry@example.com",
    phone: "08112367899",
    category: "QA"
  },

  {
    id: 2,
    fullName: "Kemi Kemi",
    email: "kemi@example.com",
    phone: "08112367899",
    category: "Backend"

  }

];

let taskList = document.getElementById("taskList");

function renderTasks(taskArray = tasks) {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";
  taskArray.reverse().forEach(function (task) {
    taskList.innerHTML += `
  <div class="task-card">

    <div class="task-heading">

      <input type="checkbox"
      data-id="${task.id}"
      ${task.completed ? "checked" : ""}>
        <p class="${task.completed ? 'completed' : ''}">${task.title}</p>
        </div>
    <div class="task-details">
        <p>${task.dueDate}</p>
        <span class="priority ${task.priority.toLowerCase()}">
        ${task.priority}
        </span>
    <div class="icon">
         <img class='edit-icon' data-id="${task.id}" src='./images/edit.png'/>
        <img class='bin-icon' data-id="${task.id}" src='./images/bin.png'/>
    </div>  
        </div>    
    </div>
  
  `;

  });

}
renderTasks();

taskList.addEventListener("change", function (event) {

  if (event.target.type === "checkbox") {
    let task = tasks.find(t =>
      t.id === Number(event.target.dataset.id)
    );

    task.completed = event.target.checked;

    saveTasks();
    renderTasks();
    updateTaskCounter();

  }

});


let totalTasks = document.getElementById("totalTasks");
let completedTasks = document.getElementById("completedTasks");
let pendingTasks = document.getElementById("pendingTasks");

function updateTaskCounter() {
  totalTasks.textContent = tasks.length;
  completedTasks.textContent = tasks.filter(
    task => task.completed === true).length;
  pendingTasks.textContent = tasks.filter(
    task => task.completed !== true).length;
};
updateTaskCounter();



let contactList = document.getElementById("contactList");

function renderContacts(contactArray = contacts) {
  contactList.innerHTML = "";
  contactArray.reverse().forEach(function (contact) {
    contactList.innerHTML += `
  <div class="contact-card">
        <div class="contact-heading">
         <p>${contact.fullName}</p>
        <p>${contact.email}</p>
        </div>
        <div class="contact-details">
        <p>${contact.phone}</p>
        <span class="category-sp">${contact.category}</span>
    <div class="icon2">
        <img class='edit-icon2' data-id="${contact.id}" src='./images/edit.png'/>
         <img class='bin-icon2' data-id="${contact.id}" src='./images/bin.png'/>
         </div>
        </div>
      </div>
  `;
  });

};
renderContacts();

let totalContacts = document.getElementById("totalContacts");

function updateContactCounter() {
  totalContacts.textContent = contacts.length;
};
updateContactCounter();


//  how to dispaly one manager view at a time
let taskButton = document.getElementById("task-button");
let contactButton = document.getElementById("contact-button");

let taskForm = document.querySelector(".form-field1");
let contactForm = document.querySelector(".form-field2");

taskButton.addEventListener("click", function () {
  taskList.classList.remove("hidden");
  contactList.classList.add("hidden");

  taskForm.classList.remove("hidden");
  contactForm.classList.add("hidden");
  taskButton.classList.add("active");
  contactButton.classList.remove("active");

  searchInput.value = "";
  renderTasks();

});

contactButton.addEventListener("click", function () {
  contactList.classList.remove("hidden");
  taskList.classList.add("hidden");
  taskButton.classList.add("active");
  contactButton.classList.remove("active");

  contactForm.classList.remove("hidden");
  taskForm.classList.add("hidden");

  searchInput.value = "";
  renderContacts();
});


//  search input with validation
let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
  let searchText = searchInput.value.toLowerCase();

  if (contactList.classList.contains("hidden")) {

    let filteredTasks = tasks.filter(function (task) {
      return task.title.toLowerCase().includes(searchText.toLowerCase()) ||
        task.priority.toLowerCase().includes(searchText) ||
        task.dueDate.includes(searchText);
    });

    renderTasks(filteredTasks);
  } else {

    let filteredContacts = contacts.filter(function (contact) {
      return contact.fullName.toLowerCase().includes(searchText) ||
        contact.email.toLowerCase().includes(searchText) ||
        contact.phone.includes(searchText) ||
        contact.category.includes(searchText);
    });

    renderContacts(filteredContacts);
  }
});

// To create and submit task with validation
let taskFormElement = document.querySelector(".task-form");
let taskTitle = document.getElementById("task-title");
let dueDate = document.getElementById("due-date");
let priority = document.getElementById("priority");

taskFormElement.addEventListener("submit", function (event) {
  event.preventDefault();
  if (taskTitle.value === "") {
    alert("Please enter a task title");
    return;

  } else if (dueDate.value === "") {
    alert("Please enter date");
    return;

  };

  let today = new Date();
  let selectedDate = new Date(dueDate.value);

  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    alert("Due date cannot be in the past");
    return;
  };
  let newTask = {
    id: Date.now(),
    title: taskTitle.value,
    dueDate: dueDate.value,
    priority: priority.value,
    completed: false
  };
  if (editTaskId === null) {
    tasks.push(newTask);
} else {
    let taskToUpdate = tasks.find(function(task) {
        return task.id === editTaskId;
    });

    taskToUpdate.title = taskTitle.value;
    taskToUpdate.dueDate = dueDate.value;
    taskToUpdate.priority = priority.value;
}
  saveTasks()
  renderTasks();
  updateTaskCounter();
  taskFormElement.reset();
  editTaskId = null;
updateTaskBtn.textContent = "Create Task";

});

// To create and submit contact with validation
let contactFormElement = document.querySelector(".contact-form");
let fullName = document.getElementById("full-name");
let contactEmail = document.getElementById("contact-email");
let contactPhone = document.getElementById("contact-phone");
let contactCategory = document.getElementById("contact-category");


contactFormElement.addEventListener("submit", function (event) {
  event.preventDefault();
  if (fullName.value.trim() === "") {
    alert("Please enter contact name");
    return;
  } else if (contactEmail.value.trim() === "") {
    alert("Please enter email");
    return;

  } else if (!contactEmail.value.includes("@") ||
    !contactEmail.value.includes(".com")
  ) {
    alert("Please enter a valid email");
    return;

  } else if (contactPhone.value.trim() === "") {
    alert("Please enter phone number");
    return;

  } else if (contactPhone.value.length !== 11) {
    alert("Phone number must be exactly 11 digits");
    return;
  }
  let newContact = {
    id: Date.now(),
    fullName: fullName.value,
    email: contactEmail.value,
    phone: contactPhone.value,
    category: contactCategory.value
  };

if (editContactId === null) {
    contacts.push(newContact);
} else {
    let contactToUpdate = contacts.find(function(contact) {
        return contact.id === editContactId;
    });

    contactToUpdate.fullName = fullName.value;
    contactToUpdate.email = contactEmail.value;
    contactToUpdate.phone = contactPhone.value;
    contactToUpdate.category = contactCategory.value;

    updateContactBtn.textContent = "Create Contact";

}  
renderContacts();
  saveContacts();
  updateContactCounter();
  contactFormElement.reset();
  editContactId = null;
  updateContactBtn.textContent = "Create Contact";
});

// To save tasks and contacts to local storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

let savedTasks = JSON.parse(localStorage.getItem("tasks"));

if (savedTasks !== null) {
  tasks = savedTasks;
}

renderTasks();
updateTaskCounter();


function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
};


let savedContacts = JSON.parse(localStorage.getItem("contacts"));

if (savedContacts !== null) {
  contacts = savedContacts;
};

renderContacts();
updateContactCounter();

// To delete a task and contact
taskList.addEventListener("click", function(event) {
    if (event.target.classList.contains("bin-icon")) {

       itemToDelete = {
    type: "task",
    id: Number(event.target.dataset.id)
};
        deleteMessage.textContent = "Are you sure you want to delete this task?";
        deleteModal.classList.remove("hidden");
    }
});




contactList.addEventListener("click", function(event) {
    if (event.target.classList.contains("bin-icon2")) {

        itemToDelete = {
            type: "contact",
            id: Number(event.target.dataset.id)
        };
        deleteMessage.textContent = "Are you sure you want to delete this contact?";
        deleteModal.classList.remove("hidden");
    }
});


// editing submitted tasks
let editTaskId = null;
let updateTaskBtn = document.getElementById("create-task");

taskList.addEventListener("click", function(event) {
  if (event.target.classList.contains('edit-icon')) {
    let taskId = Number(event.target.dataset.id);

    editTaskId = taskId;

     taskToEdit = tasks.find(function(task) {
    return task.id === editTaskId;
});
taskTitle.value = taskToEdit.title;
dueDate.value = taskToEdit.dueDate;
priority.value = taskToEdit.priority;

updateTaskBtn.textContent = "Update Task";

  }
  
});

let editContactId = null;
let updateContactBtn = document.getElementById("create-contact")

contactList.addEventListener("click", function(event) {
  if(event.target.classList.contains('edit-icon2')) {
    let contactId = Number(event.target.dataset.id);
    
     editContactId = contactId;
    let contactToEdit = contacts.find(function(contact) {

      return contact.id === editContactId;
    });
    fullName.value = contactToEdit.fullName;
    contactEmail.value = contactToEdit.email;
    contactPhone.value = contactToEdit.phone;
    contactCategory.value = contactToEdit.category;
  }
  updateContactBtn.textContent = "Update Contact";
});
 

let deleteModal = document.getElementById("deleteModal");
let cancelDelete = document.getElementById("cancelDelete");
let confirmDelete = document.getElementById("confirmDelete");

let itemToDelete = null;

confirmDelete.addEventListener("click", function() {

    if (itemToDelete === null) return;

    if (itemToDelete.type === "task") {

        tasks = tasks.filter(function(task) {
            return task.id !== itemToDelete.id;
        });

        saveTasks();
        renderTasks();
        updateTaskCounter();

    } else if (itemToDelete.type === "contact") {

        contacts = contacts.filter(function(contact) {
            return contact.id !== itemToDelete.id;
        });
         updateContactBtn.textContent = "Create Contact";

        saveContacts();
        renderContacts();
        updateContactCounter();
    }

    deleteModal.classList.add("hidden");
    itemToDelete = null;
});

cancelDelete.addEventListener("click", function() {

    deleteModal.classList.add("hidden");

     itemToDelete = null;

     return updateContactBtn.textContent = "Create Contact";

     


});

let deleteMessage = document.getElementById("deleteMessage");


if (itemToDelete.type === "task") {

} else if (itemToDelete.type === "contact") {
  
}