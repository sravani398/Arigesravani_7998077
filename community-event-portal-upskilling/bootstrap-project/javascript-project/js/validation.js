function validateForm(
name,
email
){

if(
name.trim()===""
){

return "Name Required";

}

if(
email.trim()===""
){

return "Email Required";

}

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(
!emailPattern.test(email)
){

return "Invalid Email";

}

return "";

}