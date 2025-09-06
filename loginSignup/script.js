// SIGNUP FORM HANDLING
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();
    const confirmPassword = document
      .getElementById("confirmPassword")
      .value.trim();
    const errorDiv = document.getElementById("signup-error");

    // Validate password match
    if (password !== confirmPassword) {
      errorDiv.textContent = "Passwords do not match!";
      return;
    }

    // Save user to localStorage
    const user = { fullName, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Sign Up Successful! You can now log in.");
    window.location.href = "login.html";
  });
}

// LOGIN FORM HANDLING
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const errorDiv = document.getElementById("login-error");

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      errorDiv.textContent = "No account found. Please sign up first.";
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      alert("Login Successful!");
      window.location.href = "../home/home.html"; // or dashboard page
    } else {
      errorDiv.textContent = "Invalid email or password!";
    }
  });
}
