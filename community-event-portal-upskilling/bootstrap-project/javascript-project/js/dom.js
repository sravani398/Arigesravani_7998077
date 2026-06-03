function renderEvents(eventList){

const container =
document.querySelector(
"#eventContainer"
);

container.innerHTML="";

eventList.forEach(event=>{

const card =
document.createElement("div");

card.classList.add(
"event-card"
);

card.innerHTML = `
<h3>${event.name}</h3>

<p>
Category:
${event.category}
</p>

<p>
Location:
${event.location}
</p>

<p>
Date:
${event.date}
</p>

<p>
Seats:
${event.seats}
</p>

<button onclick=
"registerUser(${event.id})">
Register
</button>
`;

container.appendChild(card);

});

populateEventDropdown();

}

function populateEventDropdown(){

const dropdown =
document.getElementById(
"eventSelect"
);

dropdown.innerHTML="";

events.forEach(event=>{

const option =
document.createElement(
"option"
);

option.value =
event.name;

option.textContent =
event.name;

dropdown.appendChild(
option
);

});

}