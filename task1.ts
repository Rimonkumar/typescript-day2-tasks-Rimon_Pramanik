
// Object & Array Manipulation


interface User {
    id: number;
    name: string;
    active: boolean;
}

function filterActiveUser(users: User[]): User[] {
    const activeUsers: User[] =[];
    for (const user of users) {
        if (user.active) {
            activeUsers.push(user);
        }
    }
    return activeUsers;
}

const users : User[] = [
    {id:1, name: "Rimon", active: true},
    {id:2, name: "Rafikul", active: false},
    {id:3, name: "Amin Khan", active: true},
    {id:4, name: "Torit khan", active: true}
];

const activeUsers = filterActiveUser(users);
console.log(activeUsers);