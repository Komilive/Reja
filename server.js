console.log("Web serverni boshlash");
const express = require("express");
const app = express();
const http = require("http");

// 1
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// 2:Session

// 3
app.set("views", "views");
app.set("view engine", "ejs");

// 4

app.get("/hello", function (req, res) {
    res.end("<h1>HELLO WORLD by me</h1>");
});

app.get("/gift", function (req, res) {
    res.end("<h1>Siz sovgasiz</h1>");
});

const server = http.createServer(app);
let PORT = 3011;
server.listen(PORT, function ()  {
    console.log(`The server is running successfully on port: ${PORT}`);

});
