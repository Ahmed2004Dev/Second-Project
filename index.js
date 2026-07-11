// console.log("hello");
// console.log("new barach");



// 1
// console.log(__dirname);



// 2
// const path = require("node:path")
// console.log(path.basename(__filename));



// 3
// const path = require("node:path");
// console.log(path.format({ dir: "/folder", name: "app", ext: ".js"}));



// 4
// const path = require("node:path");
// console.log(path.extname(__filename));



// 5
// const path = require("node:path");
// console.log(path.parse(__filename));



// 6
// const path = require("node:path");
// console.log(path.isAbsolute("C:\Users\LENOVO\Desktop\اسلامية"));



// 7
// const path = require("node:path");
// console.log(path.join(__dirname, "/index.js"));



// 8
// const path = require("node:path");
// console.log(path.resolve(__filename));



// 9
// const path = require("node:path");
// console.log(path.resolve("/fileone" , "./fileTow"));



// 10
// const path = require("node:path");
// console.log(path.resolve("/fileone" , "./fileTow"));



// 11
// const path = require("node:path");
// const fs = require("node:fs");
// let filePath = path.resolve('./index')
// if (!fs.existsSync(filePath)) {
//     fs.mkdirSync(filePath)
//     console.log("Success");
// }



// 12
// const {EventEmitter} = require("node:events");
// const event = new EventEmitter();
// event.on("ٍStart" , (data)=>{
//     console.log(data);
// })
// event.emit("ٍStart" , "Welcome event triggered!");



// 13
// const { EventEmitter } = require("node:events");
// const event = new EventEmitter();
// event.on("Login", (name) => {
//     console.log(`User logged in: ${name}`);
// })
// event.emit("Login", "Ahmed");



// 14
// const path = require("node:path");
// const fs = require("node:fs");
// let pathfile = path.resolve("./notes.txt");
// try {
//     let result = fs.readFileSync(pathfile , {encoding:"utf8" , flag:"r"})
//     console.log(result);
// } catch (error) {
//     console.log(error);
// }



// 15
// const path = require("node:path");
// const fs = require("node:fs");
// let pathfile = path.resolve("./notes.txt");
// fs.writeFile(pathfile, "Async save", { encoding: "utf8", flag: "w" }, (error) => {
//     if (true) {
//         console.log("Done");
//     }
//     else {
//         console.log(error);
//     }
// })



// 16
// const path = require("node:path");
// const fs = require("node:fs");
// let pathfile = path.resolve("./notes.txt");
// console.log(fs.existsSync(pathfile));



// 17
// const os = require("node:os")
// function deviceDetails() {
//     return {
//         platform: os.platform(),
//         Arch: os.arch()
//     }
// }
// console.log(deviceDetails());



