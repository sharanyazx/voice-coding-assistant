console.log("Test 1: 'create calculator'");
const regex = /(?:create|make|new|add)\s+(?:a\s+)?(.*?)(?:\s+file)?$/i;
const match1 = "create calculator".match(regex);
console.log("Match 1:", match1 ? `'${match1[1]}'` : "null");

console.log("Test 2: 'create a python file'");
const match2 = "create a python file".match(regex);
console.log("Match 2:", match2 ? `'${match2[1]}'` : "null");
