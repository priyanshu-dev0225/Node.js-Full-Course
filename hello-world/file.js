const fs = require('fs');

// syncronous
// fs.writeFileSync("./text.txt", "Hello this is Priyanshu txt file");

// asyncronous
// fs.writeFile("./text1.txt", "Hello asyncronius txt file created", (err) => {});

// const data = fs.readFileSync('./text.txt', "utf-8");

// asyncronous read file

// fs.readFile('./text1.txt', "utf-8", (err, result) => {
//     if (err) {
//         console.log(err)
//     } else {
//         console.log(result)
//     }
// });


// fs.writeFile('./test.txt', `Hello time: ${Date.now()}`, (err) => { });
// fs.copyFileSync('./test.txt', './copy.txt');

// fs.appendFileSync('./test.txt', "\nHello append succesfully");

// fs.unlinkSync("./test.txt");   delete file

// fs.mkdirSync("./newDirectory");


