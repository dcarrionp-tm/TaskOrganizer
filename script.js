const taskForm= document.querySelector('#task-form');
const taskInput= document.querySelector('#task-input');
const taskList= document.querySelector('#task-list');


taskForm.addEventListener(
    'submit',
    function(event) {
        event.preventDefault();

        const taskText= taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        const listItem = document.createElement("li");

        const taskName = document.createElement("span");
        taskName.textContent = taskText;
        taskName.classList.add("task-name");

        taskName.addEventListener(
            "click",
            function() {
                taskName.classList.toggle("completed");
            }
        );

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            listItem.remove();
        });

        listItem.appendChild(taskName);
        listItem.appendChild(deleteButton);
        taskList.appendChild(listItem);

        taskInput.value = "";
        taskInput.focus();

        console.log("Testing ESLint custom rule: temp variable");
        const temp = "This is a temporary variable"; // This will trigger the custom ESLint rule
    }
);