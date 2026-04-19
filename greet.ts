const name = process.argv[3];

if (name) {
  console.log(`Hello, ${name}!`);
} else {
  console.log("Please provide a name");
}