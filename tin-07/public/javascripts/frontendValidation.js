
const validate_email = (email) => {
    return email.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
};
const validate_names = (name_variable) => { return name_variable.match(/^[A-Z][a-z]+$/);}; //Lambda expression for matching the fist name and surnames
// this regex may be possible for polish /^[A-ZĄĆĘŁŃÓŚŻŹ][a-ząćęłńóśżź]+$/
const validate_birthDate = (birthDate)=> {
    return birthDate.match(/^\d\d\d\d-\d\d-\d\d$/);
}
const validate_password = (potential_password) => {
    return potential_password.match(/^(?=(.*[A-Z]){2,})(?=(.*[a-z]){2,})(?=(.*\d){2,}).{5,}$/)
}
function validate_form(){
    reset_errors()
    let general_flag  =true;
    const mail = document.getElementById('email').value;

    if (!validate_email(mail)){
        document.getElementById("email").classList.add("current-error")
        document.getElementById("email_error").innerText="Please provide email in proper format!"
        general_flag=false
    }else{
        document.getElementById("email").classList.remove("current-error")
    }


    const firstName = document.getElementById('name').value;

    if(!validate_names(firstName)){
        document.getElementById("name").classList.add("current-error")
        document.getElementById("name_error").innerText="Please provide first name starting with capital letter!"
        general_flag=false
    }else{
        document.getElementById("name").classList.remove("current-error")
    }

    const secondName = document.getElementById('surname').value;
    if(!validate_names(secondName)){
        document.getElementById("surname").classList.add("current-error")
        document.getElementById("surname_error").innerText="Please provide surname starting with capital letter!"
        general_flag=false
    }else{
        document.getElementById("surname").classList.remove("current-error")
    }

    const birth_date = document.getElementById('birth_date').value;
    if (!validate_birthDate(birth_date)){
        document.getElementById("birth_date").classList.add("current-error")
        document.getElementById("birth_date_error").innerText="Please provide email in proper format!"
        general_flag=false
    }else{
        document.getElementById("birth_date").classList.remove("current-error")
    }
    const password = document.getElementById("password").value;

    if(!validate_password(password)){
        document.getElementById("password").classList.add("current-error")
        document.getElementById("password_error").innerText="Please input password, which has at least two capital letters, small letters, digits and total of 8 characters."
        general_flag=false
    }else{
        document.getElementById("password").classList.remove("current-error")
    }
    console.log(general_flag)
    return general_flag;
}

function reset_errors(){
    const collection = document.getElementsByClassName("error-display")

    for (x of collection){
        x.innerText = ""
    }


}
