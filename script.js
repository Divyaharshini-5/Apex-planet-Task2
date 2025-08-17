// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (name === "") {
        alert("Name is required");
        e.preventDefault();
    } else if (!email.match(emailPattern)) {
        alert("Please enter a valid email address");
        e.preventDefault();
    }
});

// To-Do List
document.getElementById("add-task").addEventListener("click", function() {
    let taskInput = document.getElementById("task-input");
    let taskText = taskInput.value.trim();
    
    if (taskText !== "") {
        let li = document.createElement("li");
        li.textContent = taskText;
        
        let removeBtn = document.createElement("button");
        removeBtn.textContent = "❌";
        removeBtn.style.background = "red";
        removeBtn.style.border = "none";
        removeBtn.style.color = "white";
        removeBtn.style.cursor = "pointer";
        removeBtn.onclick = function() { li.remove(); };
        
        li.appendChild(removeBtn);
        document.getElementById("task-list").appendChild(li);
        
        taskInput.value = "";
    }
});
