// Async/Await function example


function fetchData(url: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Data from ${url}`);
    }, 2000);
  });
}

async function main() {
  const data = await fetchData("https://api.example.com");
  console.log(data);
}

main();