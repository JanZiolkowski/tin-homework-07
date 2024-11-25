function validate(){
    reset_errors()
    let general_flag  =true;
    const mail = document.getElementById('email').value;
    const validate_email = (email) => {return email.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);};
    if (!validate_email(mail)){
        document.getElementById("email").classList.add("current-error")
        document.getElementById("email_error").innerText="Please provide email in proper format!"
        general_flag=false
    }else{
        document.getElementById("email").classList.remove("current-error")
    }
    const validate_names = (name_variable) => { return name_variable.match(/^[A-Z][a-z]+$/);}; //Lambda expression for matching the fist name and surnames
    // this regex may be possible for polish /^[A-ZĄĆĘŁŃÓŚŻŹ][a-ząćęłńóśżź]+$/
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

    const password = document.getElementById("initial_password").value

    const validate_password = (potential_password) => {
        return potential_password.match(/^(?=(.*[A-Z]){2,})(?=(.*[a-z]){2,})(?=(.*\d){2,}).{5,}$/)
    }

    if(!validate_password(password)){
        document.getElementById("initial_password").classList.add("current-error")
        document.getElementById("initial_password_error").innerText="Please input password, which has at least two capital letters, small letters, digits and total of 8 characters."
        general_flag=false
    }else{
        document.getElementById("initial_password").classList.remove("current-error")
    }

    const repeated_password = document.getElementById("repeat_password").value
    if (password!==repeated_password){
        document.getElementById("repeat_password").classList.add("current-error")
        document.getElementById("repeat_password_error").innerText="Please repeat password properly, so it is the same one!"
        general_flag=false
    }else{
        document.getElementById("repeat_password").classList.remove("current-error")
    }
    if(!general_flag){
        document.getElementById('summary_error').innerText="Please provide proper input in the form!"
    }

    return general_flag;
}

function reset_errors(){
    const collection = document.getElementsByClassName("error-display")

    for (x of collection){
        x.innerText = ""
    }


}