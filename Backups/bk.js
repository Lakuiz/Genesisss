//register.js
const form= document.getElementById('form');
form.addEventListener('submit', (e)=>{
    e.preventDefault();
const username= document.getElementById('username').value;
const password= document.getElementById('password').value;
const email= document.getElementById('email').value;
if(username === "" || password === "" || email === ""){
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
    alert(
        "Registration is successful!"
    )
}
});
//