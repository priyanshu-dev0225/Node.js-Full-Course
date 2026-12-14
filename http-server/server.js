const http = require("http");
const fs = require("fs");
const url = require("url");

const myServer = http.createServer((req, res) => {
    const log = `${Date.now()} ${req.url} This is File\n`;
    const myUrl = url.parse(req.url, true);
    fs.appendFile("./log.txt", log, (err, result) => {
        switch (myUrl.pathname) {
            case "/": res.end("This is Home Page");
                break;
            case "/about": res.end("This is About Page");
                break;
            case "/project":
                const username = myUrl.query.myname;
                res.end(`This is username ${username}`);
            default: res.end("Page Not Found");
        }
    })
    console.log("Server Created");
});

myServer.listen(8000, (console.log("Listen on Port 8000")));