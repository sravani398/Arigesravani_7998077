console.log(
"Welcome to the Community Portal"
);

window.onload = () => {

alert(
"Community Portal Loaded"
);

fetchEvents();

};

document
.getElementById(
"categoryFilter"
)
.onchange=function(){

const filtered =
filterEventsByCategory(
this.value
);

renderEvents(filtered);

};

document
.getElementById(
"searchBox"
)
.addEventListener(
"keydown",
function(){

const result =
searchEvents(
this.value
);

renderEvents(result);

}
);

document
.getElementById(
"registrationForm"
)
.addEventListener(
"submit",
function(event){

event.preventDefault();

console.log(
"Form Submitted"
);

const form =
event.target;

const username =
form.elements.username.value;

const email =
form.elements.email.value;

const selectedEvent =
form.elements.eventName.value;

const error =
validateForm(
username,
email
);

if(error){

document
.getElementById(
"error"
)
.textContent =
error;

return;

}

document
.getElementById(
"error"
)
.textContent="";

const payload = {

username,
email,
selectedEvent

};

console.log(payload);

setTimeout(() => {

fetch(
"https://jsonplaceholder.typicode.com/posts",
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify(payload)

}
)

.then(response =>
response.json())

.then(data => {

console.log(data);

alert(
"Registration Submitted"
);

})

.catch(error => {

console.error(error);

});

},2000);

});