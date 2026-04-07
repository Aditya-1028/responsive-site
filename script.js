function showWelcome() {
  document.getElementById("welcomeMsg").innerHTML = "Button clicked! JavaScript is working.";
}

function toggleMode() {
  document.body.classList.toggle("dark");
}

function toggleMenu() {
  var nav = document.getElementById("nav");
  if (nav.style.display === "block") nav.style.display = "none";
  else nav.style.display = "block";
}

function closeMenu() {
  // close menu on mobile after clicking link
  if (window.innerWidth <= 700) {
    document.getElementById("nav").style.display = "none";
  }
}

function validateForm() {
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  var nameErr = document.getElementById("nameErr");
  var emailErr = document.getElementById("emailErr");
  var msgErr = document.getElementById("msgErr");

  nameErr.innerHTML = "";
  emailErr.innerHTML = "";
  msgErr.innerHTML = "";

  var ok = true;

  if (name.length < 3) {
    nameErr.innerHTML = "Enter at least 3 characters.";
    ok = false;
  }

  var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    emailErr.innerHTML = "Enter valid email (name@domain.com).";
    ok = false;
  }

  if (message.length < 5) {
    msgErr.innerHTML = "Message must be at least 5 characters.";
    ok = false;
  }

  if (ok) {
    alert("Form submitted successfully!");
  }
  return ok;
}