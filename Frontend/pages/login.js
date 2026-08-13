const form = document.getElementById("loginForm");
form.addEventListener("submit", function(event){
    event.preventDefault();
    console.log("Form submitted!");
const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value.trim();
if(email === "" || password === "") {
    alert("Please fill in all fields.");
}
else if (
    !email.includes("@") || !email.includes(".")
){
    alert("Please enter a valid email address.");
}
else if(password.length < 8){
    alert("Password must be at least 8 characters long.");
}
else{
    alert(  "You are logged in!" )
}
const savedEmail = "user1@financefam.com";
const savedPassword = "user@12345";
if( email === savedEmail && password === savedPassword){
    alert("Login successful!");
}else{
    alert("Incorrect email or password");
}
});
const passwordInput = document.getElementById('password');
  const toggle = document.getElementById('togglePassword');

  toggle.addEventListener('change', () => {
    passwordInput.type = toggle.checked ? 'text' : 'password';
  });