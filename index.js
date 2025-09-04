const http = require('http');
const fs = require('fs');
const PORT = 3000;

const server = http.createServer((req, res) => {
    const url = req.url;
    let filename = "";

    switch (req.url) {
        case '/':
            filename = 'home.html';
            break;
        case '/about':
            filename = 'about.html';
            break;
        case '/contact':
            filename = 'contact.html';
            break;
        case '/feature':
            filename = 'feature.html';
            break;
        default:
            break;
    }
    fs.readFile(filename, (err, data) => {
        if(!err){
            res.end(data);
        }
    });
});

server.listen(PORT, (err) => {
    if(err){
        console.log("server not running");
        return;
    }
    console.log(`server is running at port ${PORT}`);
});