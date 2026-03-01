function register() {
  localStorage.setItem("user",
    JSON.stringify({
      email: document.getElementById("regEmail").value,
      password: document.getElementById("regPass").value
    })
  );
  alert("Registered Successfully");
}

function login() {
  let user = JSON.parse(localStorage.getItem("user"));
  if (
    user &&
    user.email === document.getElementById("email").value &&
    user.password === document.getElementById("password").value
  ) {
    alert("Login Successful");
    window.location.href = "index.html";
  } else {
    alert("Invalid Credentials");
  }
}
