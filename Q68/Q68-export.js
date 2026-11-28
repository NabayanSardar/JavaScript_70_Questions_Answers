let users = [];

export function addUser(name, email) {
    users.push({
        name: name,
        email: email
    });
}

export function getUsers() {
    return users;
}

export function deleteUser(email) {
    users = users.filter(function(user) {
        return user.email !== email;
    });
}

export function updateUser(email, newName) {
    users.forEach(function(user) {
        if (user.email === email) {
            user.name = newName;
        }
    });
}