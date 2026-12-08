const http = require("http");
const mongodb = require("mongodb");
const cli = require("nodemon/lib/cli");

let db;

const connectionString = "mongodb+srv://diyorkomilov107_db_user:J4z1M7W26y3zrFBg@cluster0.8wjzw48.mongodb.net/Reja"

mongodb.connect(
    connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true,

}, (err, client) => {
    if(err) console.log("ERROR on connection MongoDB");
    else {
        console.log("MongoDB connection succeed");
        module.exports = client;
        
        const app = require("./app")
        const server = http.createServer(app);
        let PORT = 3011;
        server.listen(PORT, function ()  {
        console.log(`The server is running successfully on port: ${PORT}, http://localhost:${PORT}`

    );

});

    }
}
);


