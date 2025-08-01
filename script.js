const events = [];

function filterEvents() {
const type = document.getElementById("orgEventType").value;
const access = document.getElementById("orgAccess").value;
 const list = document.getElementById("eventList");

  list.innerHTML = "";

  const filtered = events.filter(ev => {
    return (!type || ev.type.includes(type)) &&
           (!access || ev.access.includes(access));
  });

  if (filtered.length === 0) {
    list.innerHTML = "<p>No events found.</p>";
  } else {
    filtered.forEach(ev => {
      const item = document.createElement("div");
      item.innerHTML = `<h3>${ev.type}</h3><p>By: ${ev.organizer}</p><p>Accessibility: ${ev.access}</p>`;
      list.appendChild(item);
    });
  }
}
function submitEvent(e) {
  e.preventDefault();

  const organizer = document.getElementById("orgName").value;
  const email = document.getElementById("orgEmail").value;
  const phone = document.getElementById("orgPhone").value;
  const type = document.getElementById("orgEventType").value;
  const access = document.getElementById("orgAccess").value;

  if (organizer && email && phone && type && access) {
    fetch("http://localhost:5000/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ organizer, email, phone, type, access })
    })
    .then(res => res.json())
    .then(data => {
      alert("✅ Event saved to database!");
      document.querySelector("form").reset();
    })
    .catch(err => {
      alert("❌ Failed to save event.");
      console.error(err);
    });
  } else {
    alert("❌ Please fill out all fields.");
  }
}


  // Simulate admin moderation (simple approval logic)
  if (type && access) {
    events.push({ organizer, type: type.toLowerCase(), access: access.toLowerCase() });
    alert("Event submitted and approved by admin!");
    document.querySelector("form").reset();
    filterEvents();
  } else {
    alert("Please fill out all fields.");
  }

function submitEvent(e) {
  e.preventDefault();
  alert("Form submitted trigger works!");

}

function loginUser(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      document.getElementById("loginPage").style.display = "none";
      document.getElementById("mainApp").style.display = "block";
    } else {
      document.getElementById("loginError").textContent = data.message || "Login failed.";
    }
  })
  .catch(() => {
    document.getElementById("loginError").textContent = "Something went wrong.";
  });
}
localStorage.setItem("loggedIn", "true");
window.onload = () => {
  if (localStorage.getItem("loggedIn") === "true") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
  }
};
function toggleAuth(view) {
  document.getElementById("loginPage").style.display = view === "login" ? "block" : "none";
  document.getElementById("signupPage").style.display = view === "signup" ? "block" : "none";
}

function signupUser(event) {
  event.preventDefault();
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  fetch("http://localhost:5000/api/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert("Signup successful! Please log in.");
      toggleAuth("login");
    } else {
      document.getElementById("signupError").textContent = data.message || "Signup failed.";
    }
  })
  .catch(() => {
    document.getElementById("signupError").textContent = "Something went wrong.";
  });
}
function logout() {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("role");
  location.reload();
}
function loginUser(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      document.getElementById("loginPage").style.display = "none";
      document.getElementById("mainApp").style.display = "block";
      localStorage.setItem("loggedIn", "true");
    } else {
      document.getElementById("loginError").textContent = data.message || "Login failed.";
    }
  })
  .catch(() => {
    document.getElementById("loginError").textContent = "Something went wrong.";
  });
}

window.onload = () => {
  if (localStorage.getItem("loggedIn") === "true") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
  }
};
function loginUser(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      document.getElementById("loginPage").style.display = "none";
      document.getElementById("mainApp").style.display = "block";
    } else {
      document.getElementById("loginError").textContent = data.message || "Login failed.";
    }
  })
  .catch(() => {
    document.getElementById("loginError").textContent = "Server error.";
  });
}
localStorage.setItem("loggedIn", "true");
window.onload = () => {
  if (localStorage.getItem("loggedIn") === "true") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
  }
};
function loginUser(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      document.getElementById("loginPage").style.display = "none";
      document.getElementById("mainApp").style.display = "block";
    } else {
      document.getElementById("loginError").textContent = data.message || "Login failed.";
    }
  })
  .catch((err) => {
    console.error("Login error:", err);
    document.getElementById("loginError").textContent = "Server error.";
  });
}
