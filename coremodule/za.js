const fs=require('fs');
fs.writeFileSync('Hello.txt','Good Morning')
let content= fs.readFileSync('hello.txt')
 console.log(content.toString());
 