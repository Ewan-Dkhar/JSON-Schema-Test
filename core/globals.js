const {toPassSchema} = require("../assertions/schema")

const tests = []

const test = (msg, cb) => {
    tests.push({msg, cb})
}

const expect = (data) => {
    return {
        toPassSchema: (schema) => {
            const result = toPassSchema(data, schema)

            if(!result.pass) throw new Error(JSON.stringify(result.errors, null, 2))
        }
    }
}

module.exports = {test, expect, tests}