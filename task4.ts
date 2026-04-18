
// error handling with try-catch

function safeJSONParse(str: string): any | null {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

console.log(safeJSONParse('{"name":"Rimon Pramanik"}')); 
console.log(safeJSONParse('{name: Rimon}')); 
