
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

module.exports = {
    validate_email,validate_names,validate_birthDate,validate_password
}
