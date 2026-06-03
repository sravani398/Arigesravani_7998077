class Event {

constructor(
id,
name,
category,
location,
date,
seats
){
this.id=id;
this.name=name;
this.category=category;
this.location=location;
this.date=date;
this.seats=seats;
}

}

Event.prototype.checkAvailability =
function(){
return this.seats > 0;
};

let events = [];