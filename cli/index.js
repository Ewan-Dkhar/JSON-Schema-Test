const path = require("path")
const { runTests } = require("../core/runner")

// expose globals
global.test = require("../core/globals").test
global.expect = require("../core/globals").expect

// load test file
const file = process.argv[2]
require(path.resolve(file))

// run tests
runTests()