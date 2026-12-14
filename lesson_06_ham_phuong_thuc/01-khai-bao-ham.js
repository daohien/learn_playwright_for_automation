function login(username, password) {
    if (username === 'admin' && password === '123456') {
        return true;
    } else {
        return false;
    }
}

login('admin', '12345699'); // false

console.log(login('admin', '1236456')); // true