const form = document.getElementById("registerForm");
form.addEventListener("submit", function(event){
    event.preventDefault();
    console.log("Form submitted!");
const phonePattern = /^[0-9]+$/;
const username = document.getElementById("username").value.trim();
const email = document.getElementById("email").value.trim();
const phone = document.getElementById("phone").value.trim();
const password = document.getElementById("password").value.trim();
const confirmPassword = document.getElementById("confirmPassword").value.trim();
if(username === "" || password === "" || email === "" || phone ===""){
    alert("Please fill in all fields.");
}
else if (
    !email.includes("@") || !email.includes(".")
){
    alert("Please enter a valid email address.");
}
else if( phone.length <10){
    alert( "Phone number must be 10 digits")
}
else if (!phonePattern.test(phone)) {
    alert("Phone number should contain only digits.");
}
else if(password.length < 8){
    alert("Password must be at least 8 characters long.");
}
else if(password !== confirmPassword){
    alert("Passwords must match!")
}
else{
    alert(
        "Registration is successful!"
    )
}
});