function registrationCounter(){

let total = 0;

return function(){

total++;
return total;

};

}

const countRegistration =
registrationCounter();

function registerUser(id){

try{

const event =
events.find(
e => e.id === id
);

if(!event){
throw new Error(
"Event Not Found"
);
}

if(event.seats <= 0){
throw new Error(
"No Seats Available"
);
}

event.seats--;

alert(
`Registered Successfully.
Remaining Seats: ${event.seats}`
);

renderEvents(events);

}
catch(error){

console.error(error.message);
alert(error.message);

}

}