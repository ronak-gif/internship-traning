const api = "https://jsonplaceholder.typicode.com/users";
const output = document.getElementById("output");

// GET
async function getUsers() {
  try {
    const response = await fetch(api);

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await response.json();
    output.textContent = JSON.stringify(data, null, 2);

  } catch (error) {
    console.log(error);
  }
}

// POST
async function createUser() {
  const newUser = {
    name: "Ronak Adhikari",
    username: "ronak",
    email: "ronak@gmail.com"
  };

  try {
    const response = await fetch(api, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newUser)
    });

    if (!response.ok) {
      throw new Error("Failed to create user");
    }

    const data = await response.json();
    output.textContent = JSON.stringify(data, null, 2);

  } catch (error) {
    console.log(error);
  }
}

// PUT (Update)
async function updateUser() {
  const updatedUser = {
    id: 1,
    name: "Ronak Adhikari",
    username: "ronak_updated",
    email: "ronak.updated@gmail.com"
  };

  try {
    const response = await fetch(`${api}/1`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedUser)
    });

    if (!response.ok) {
      throw new Error("Failed to update user");
    }

    const data = await response.json();
    output.textContent = JSON.stringify(data, null, 2);

  } catch (error) {
    console.log(error);
  }
}

// DELETE
async function deleteUser() {
  try {
    const response = await fetch(`${api}/1`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Failed to delete user");
    }

    output.textContent = "User deleted successfully.";

  } catch (error) {
    console.log(error);
  }
}