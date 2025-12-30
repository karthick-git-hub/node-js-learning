const {readFile, writeFile} = require('fs')

console.log("start")
readFile('./content/first.txt', 'utf-8', (err, res) => {
    if (err) {
        console.log(err)
        return
    } 
    const first = res;
    readFile('./content/subfolder/test.txt', 'utf-8', (err2, res2) => {
        if (err2) {
            console.log(err2)
            return
        } 
        const second = res2;

        writeFile('./content/write-file-async.txt',  `Result is ${first} , ${second}`, (err2, res2) => {
            if (err2) {
                console.log(err2)
                return
            } 
            console.log(res2)

        })
        console.log("done with current tasks")
    })

})


console.log("starting the other tasks")