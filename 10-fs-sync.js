const {readFileSync, writeFileSync} = require('fs')

const first = readFileSync('./content/first.txt', 'utf-8')
const second = readFileSync('./content/subfolder/test.txt', 'utf-8')

writeFileSync('./content/write-file-sync.txt', 
    `Result is ${first} , ${second}`,
    {flag : 'a'} 
)