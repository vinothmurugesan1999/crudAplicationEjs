document.addEventListener("DOMContentLoaded", () => {
  const userForm = document.getElementById("user-form");
  const findUserForm = document.getElementById("find-user-form");
  const userTable = document
    .getElementById("user-table")
    .getElementsByTagName("tbody")[0];
  const jsonOutput = document.getElementById("json-output");
  const userIdField = document.getElementById("user-id");
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const formButton = userForm.querySelector("button");

  //adding/updating users
  userForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = userIdField.value;
    const name = nameField.value;
    const email = emailField.value;
    const url = id ? `/user/${id}` : "/user";
    const method = id ? "PATCH" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });
      const result = await response.json();
      jsonOutput.value = JSON.stringify(result, null, 2);

      if (response.ok) {
        if (id) {
          // Update existing row
          const row = userTable.querySelector(`tr[data-id='${id}']`);
          row.cells[0].textContent = name;
          row.cells[1].textContent = email;
        } else {
          // Add new row
          const newRow = userTable.insertRow();
          newRow.dataset.id = result._id;
          newRow.innerHTML = `
                        <td>${name}</td>
                        <td>${email}</td>
                        <td><button class="edit-btn" data-id="${result._id}" data-name="${name}" data-email="${email}">Edit</button></td>
                        <td><button class="delete-btn" data-id="${result._id}">Delete</button></td>
                    `;
        }
        userForm.reset();
        userIdField.value = "";
        formButton.textContent = "Add User";
      }
    } catch (error) {
      console.error("Error:", error);
      jsonOutput.value = JSON.stringify(
        { message: "An error occurred." },
        null,
        2
      );
    }
  });

  //find user form submission
  findUserForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("find-id").value;
    try {
      const response = await fetch(`/user/${id}`);
      const result = await response.json();
      jsonOutput.value = JSON.stringify(result, null, 2);
    } catch (error) {
      console.error("Error:", error);
      jsonOutput.value = JSON.stringify(
        { message: "User not found or error." },
        null,
        2
      );
    }
  });

  //edit and delete buttons
  userTable.addEventListener("click", async (e) => {
    if (e.target.classList.contains("edit-btn")) {
      const button = e.target;
      userIdField.value = button.dataset.id;
      nameField.value = button.dataset.name;
      emailField.value = button.dataset.email;
      formButton.textContent = "Update User";
    } else if (e.target.classList.contains("delete-btn")) {
      const button = e.target;
      const id = button.dataset.id;
      if (confirm("Are you sure you want to delete this user?")) {
        try {
          const response = await fetch(`/user/${id}`, {
            method: "DELETE",
          });
          const result = await response.json();
          jsonOutput.value = JSON.stringify(result, null, 2);
          if (response.ok) {
            button.closest("tr").remove();
          }
        } catch (error) {
          console.error("Error:", error);
          jsonOutput.value = JSON.stringify(
            { message: "An error occurred during deletion." },
            null,
            2
          );
        }
      }
    }
  });
});
