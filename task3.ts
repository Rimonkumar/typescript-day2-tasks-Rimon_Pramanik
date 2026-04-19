

interface User {
  name: string;
  email: string;
}


function fetchUsers(): Promise<User[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: "Vivaan", email: "v@email.com" },
        { name: "Muni", email: "m@email.com" }
      ]);
    }, 2000);
  });
}

// async function
async function getUsers(): Promise<User[]> {
  const users = await fetchUsers();
  return users;
}

async function main() {
  console.log("Loading...");

  const users = await getUsers();

  console.log(users);
}

main();