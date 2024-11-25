async function fetchNewSessionID(){

    const form = document.createElement('form')
    form.method = 'POST'
    form.action = '/periodicalReload'
    let login = document.getElementById('login').textContent;
    let email = document.getElementById('email').textContent;
    let name = document.getElementById('name').textContent;
    let surname = document.getElementById('surname').textContent;
    let birth_date = document.getElementById('birth_date').textContent;
    let password = document.getElementById('password').textContent;

    let credentials = {
        login,
        email,
        name,
        surname,
        birth_date,
        password,
    };
    for (const key in credentials) {
        if (credentials.hasOwnProperty(key)) {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = credentials[key];
            form.appendChild(input);
        }
    }
    document.body.appendChild(form);
    form.submit();
}

setInterval(fetchNewSessionID, 5000);