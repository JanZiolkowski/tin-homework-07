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

    res.render('registrationForm',{title: "Registration Form",header : "Fill out form:", errors : {}, credentials : {},path: ""})
}

const showRegistrationForm = (req,res) =>{
    let formPass = true;
    let errors = {}
    let credentials = {}

    const {email,name,surname,birth_date,password} = req.body;

    if(!validate_email(email)){
        errors['email']="Please provide email in proper format!!";
        formPass=false;
    }else{
        credentials['Email']=email;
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
        errors['password']="Please input password, which has at least two capital letters, small letters, digits and total of 8 characters.";
        formPass=false;
    }else{
        credentials['Password']=password;
        errors['password']=null;
    }


    if(formPass){
        //calculating the login

        const login = calcLogin()
        const credentials = {login,email,name,surname,birth_date,password}
        res.render('credentials',{title: "Registration Credentials", header : "Description", credentails : credentials},);
    }else{
        res.render('registrationForm',{title: "Registration Form",header : "Fill out form:", errors : errors, credentials : credentials,path: "/"})
}
}

const showPeriodical = (req,res)=>{

    res.render('registrationForm',{title: "Registration Form",header : "Fill out form:", errors : {}, credentials : {},path: "/periodical"})
}

const showFormPeriodical = (req,res) =>{
    let formPass = true;
    let errors = {}
    let credentials = {}

    const {email,name,surname,birth_date,password} = req.body;

    if(!validate_email(email)){
        errors['email']="Please provide email in proper format!!";
        formPass=false;
    }else{
        credentials['Email']=email;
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
        errors['password']="Please input password, which has at least two capital letters, small letters, digits and total of 8 characters.";
        formPass=false;
    }else{
        credentials['Password']=password;
        errors['password']=null;
    }


    if(formPass){
        //calculating the login

        const login = calcLogin()
        const sessionID = calcSessionID();
        const credentials = {login,email,name,surname,birth_date,password,sessionID}
        res.render('credentailsPeriodic',{title: "Registration Credentials", header : "Description", credentails : credentials});
    }else{
        res.render('registrationForm',{title: "Registration Form",header : "Fill out form:", errors : errors, credentials : credentials,path: "/periodical"})
    }
}

const showUpdate = (req,res) =>{
    const {login,email,name,surname,birth_date,password} = req.credentials;
    const newSessionID = calcSessionID();
    const credentials = {login,email,name,surname,birth_date,password,newSessionID}
    res.render('credentailsPeriodic',{title: "Registration Credentials", header : "Description", credentails : credentials});
    res.render()
}

function calcLogin(){
    let login =""
    for(let i=0;i<12;i++){
        login += String.fromCharCode(Math.floor(Math.random()*(125-33)+33));
    }
    return login;
}
function calcSessionID(){
    let login =""
    for(let i=0;i<20;i++){
        login += String.fromCharCode(Math.floor(Math.random()*(125)+33));
    }
    return login;
}
module.exports = {
    showPlainForm:showPlainRegistrationForm,
    showForm:showRegistrationForm,
    showPeriodical,
    showFormPeriodical,
    showFormReload : showUpdate
}