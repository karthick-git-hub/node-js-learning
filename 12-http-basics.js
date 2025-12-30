const http = require('http')

const server = http.createServer((req, res) => {
    if (req.url === ("/")) {
        res.end("Welcome to Home Page !!!")
    }
    else if (req.url === ("/contacts")) {
        res.end("Welcome to Contacts Page !!!")
    } else {
        res.end(`
            <h1> Oops !</h1>
            <a href="/"> click homepage </a>
            `)
    }
})

server.listen(5000)