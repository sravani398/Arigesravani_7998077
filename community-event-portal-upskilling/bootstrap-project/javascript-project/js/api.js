function fetchEvents(){

document
.getElementById("loader")
.style.display="block";

fetch("data/events.json")

.then(response =>
response.json())

.then(data => {

events = data;

renderEvents(events);

})

.catch(error => {

console.error(error);

})

.finally(() => {

document
.getElementById("loader")
.style.display="none";

});

}

async function fetchEventsAsync(){

try{

document
.getElementById("loader")
.style.display="block";

const response =
await fetch(
"data/events.json"
);

events =
await response.json();

renderEvents(events);

}
catch(error){

console.error(error);

}
finally{

document
.getElementById("loader")
.style.display="none";

}

}