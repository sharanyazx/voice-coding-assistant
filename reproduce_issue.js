"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commandParser_1 = require("./src/commandParser");
const testCases = [
    "create a python file",
    "create a calculator python file",
    "create a calculator javascript file",
    "create a flask web server",
    "create a sorting algorithm file",
    "create a todo app in java"
];
testCases.forEach(input => {
    const result = (0, commandParser_1.parseCommand)(input);
    console.log(`Input: "${input}"`);
    console.log(`Type: ${result.type}`);
    console.log(`Params: ${JSON.stringify(result.params)}`);
    console.log(`FileName: ${result.params.fileName || 'main'}`);
    console.log('-------------------');
});
//# sourceMappingURL=reproduce_issue.js.map