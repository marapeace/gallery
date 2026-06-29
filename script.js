const gallery = document.getElementById("gallery");
const loadMoreBtn = document.getElementById("loadMore");
const spinner = document.getElementById("spinner");
const errorMessage = document.getElementById("errorMessage");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");

let users = [];

async function fetchUsers() {
  spinner.classList.remove("hidden");
  errorMessage.textContent = "";
  try {
    const response = await fetch("https://randomuser.me/api/?results=5");

    if (!response.ok) {
      throw new Error("Failed to fetch users.");
    }
    const data = await response.json();
    users = [...users, ...data.results];
    return data.results;
  } catch (error) {
    errorMessage.textContent =
      "Unable to load users. Please check your internet connection and try again.";

    return [];
  } finally {
    spinner.classList.add("hidden");
  }
}

function displayUsers(userList) {
  gallery.innerHTML = "";
  userList.forEach((user) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
            <img src="${user.picture.large}" alt="${user.name.first}">
            <h2>${user.name.first} ${user.name.last}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Location:</strong> ${user.location.city}, ${user.location.country}</p>
        `;

    gallery.appendChild(card);
  });
}
function appendUsers(userList) {
  userList.forEach((user) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
            <img src="${user.picture.large}" alt="${user.name.first}">
            <h2>${user.name.first} ${user.name.last}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Location:</strong> ${user.location.city}, ${user.location.country}</p>
        `;

    gallery.appendChild(card);
  });
}
searchInput.addEventListener("input", async function () {
  if (users.length === 0) {
    await fetchUsers();
  }
  const searchText = this.value.trim().toLowerCase();
  const filteredUsers = users.filter((user) => {
    const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();

    return fullName.includes(searchText);
  });

  displayUsers(filteredUsers);
});

sortSelect.addEventListener("change", function () {
  let sortedUsers = [...users];
  if (this.value === "name") {
    sortedUsers.sort((a, b) => {
      const first = `${a.name.first} ${a.name.last}`;
      const second = `${b.name.first} ${b.name.last}`;

      return first.localeCompare(second);
    });
  }

  if (this.value === "location") {
    sortedUsers.sort((a, b) => {
      const first = `${a.location.country} ${a.location.city}`;
      const second = `${b.location.country} ${b.location.city}`;
      return first.localeCompare(second);
    });
  }

  displayUsers(sortedUsers);
});

loadMoreBtn.addEventListener("click", async function () {
  const newUsers = await fetchUsers();
  appendUsers(newUsers);
});
