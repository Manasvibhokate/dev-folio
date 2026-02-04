document.getElementById("contactForm")
.addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let msg=document.getElementById("msg").value;

let valid=true;

document.getElementById("nameErr").innerText="";
document.getElementById("emailErr").innerText="";
document.getElementById("msgErr").innerText="";

if(name==""){
document.getElementById("nameErr").innerText="Name is required";
valid=false;
}

if(!email.match(/.+@.+\..+/)){
document.getElementById("emailErr").innerText="Enter valid email";
valid=false;
}

if(msg.length<10){
document.getElementById("msgErr").innerText="Message must be 10 characters";
valid=false;
}

if(valid){
alert("Form submitted successfully!");
console.log("Form submitted successfully!");
}

});
