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

const showPlainRegistrationForm = (req,res)=>{

    res.render('registrationForm',{title: "Registration Form",header : "Fill out form:", errors : {}, credentials : {}})
}

const showRegistrationForm = (req,res) =>{
    let formPass = true;
    let errors = {}
    let credentials = {}

    console.log(req.body)
    const {email,name,surname,birth_date,password} = req.body;

    if(!validate_email(email)){
        errors['email']="Please provide email in proper format!!";
        formPass=false;
    }else{
        credentials['Email']=name;
        errors['name']=null;
    }

    if(!validate_names(name)){
        errors['name']="Please provide first name starting with capital letter!";
        formPass=false;
    }else{
        credentials['Name']=name;
        errors['name']=null;
    }

    if(!validate_names(surname)){
        errors['surname']="Please provide surname starting with capital letter!";
        formPass=false;
    }else{
        credentials['Surname']=surname;
        errors['surname']=null;
    }

    if(!validate_birthDate(birth_date)){
        errors['birth_date']="Please provide valid date format!";
        formPass=false;
    }else{
        credentials['BirthDate']=birth_date;
        errors['birth_date']=null;
    }
    if(!validate_password(password)){
        errors['password']="Please provide pesel number containing 11 digits!";
        formPass=false;
    }else{
        credentials['Password']=password;
        errors['pesel']=null;
    }


    if(formPass){
        res.body = {email,name,surname,birth_date,password}
        res.render('credentials',{title: "Registration Credentials", header : "Description", credentails : {email,name,surname,birth_date,password}},);
    }else{
        res.render('registrationForm',{title: "Registration Form",header : "Fill out form:", errors : errors, credentials : credentials})
}
}

module.exports = {
    showPlainForm:showPlainRegistrationForm,
    showForm:showRegistrationForm
}