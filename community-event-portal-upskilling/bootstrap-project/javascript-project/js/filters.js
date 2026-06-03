function filterEventsByCategory(
category
){

if(category==="All"){
return events;
}

return events.filter(
event =>
event.category===category
);

}

function searchEvents(keyword){

return events.filter(
event =>
event.name
.toLowerCase()
.includes(
keyword.toLowerCase()
)
);

}