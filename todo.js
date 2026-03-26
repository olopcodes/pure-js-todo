console.log("todos...");
alert(`
        Instructions:
        'add' - add todo
        'list' - list todos
        'remove' - remove todos
        'quit' - to quit app
    `);
let choice;
let todos = [];

while (choice !== "quit") {
    choice = prompt("Enter your decision...");

    if (choice === "add") {
        let todo = prompt("Enter new todo...");
        if (todo.length >= 3 && typeof todo === "string") {
            todos.push(todo);
        } else {
            alert("Invalid todo...");
        }
    } else if (choice === "list") {
        if (todos.length >= 1) {
            console.log("Current todos:.....");
            for (let i = 0; i < todos.length; i++) {
                console.log(`${i + 1}: ${todos[i]}`);
            }
        } else {
            console.log("Todo list is empty...");
            break;
        }
    } else if (choice === "remove") {
        if (todos.length > 0) {
            let index = parseInt(
                prompt("Enter the number of the todo to delete...."),
            );
            todos.splice(index - 1, 1);
        }
    } else {
        console.log("Invalid decision");
    }
}

if (choice === "quit") {
    console.log("You have quit the app...");
}
