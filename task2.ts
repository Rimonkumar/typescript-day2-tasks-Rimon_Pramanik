//Function Overloading


function getArea( shape: "circle", r: number): number;
function getArea(shape : "square", a: number): number;


function getArea(shape: "circle" | "square", value: number): number {
  if (shape === "circle") {
    return Math.PI * value * value; 
  } else {
    return value * value; 
  }
}

console.log(getArea("circle",10)); 
console.log(getArea("square", 5));