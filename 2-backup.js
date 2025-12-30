const names = require("./4-firstmodule")
const sayHi = require("./5-sayhi")
const differetDeclaration = require('./6-differentdeclaration')

require('./7-mind-grenade')

console.log(names)
console.log(differetDeclaration)

sayHi('Susan')
sayHi(names.john)
sayHi(names.peter)