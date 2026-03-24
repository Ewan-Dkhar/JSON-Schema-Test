const Ajv = require("ajv")
const ajv = new Ajv({allErrors: true})

const toPassSchema = (data, schema) => {
    const validate = ajv.compile(schema)
    const valid = validate(data)

    return {
        pass: valid,
        errors: validate.errors
    }
}

module.exports = {toPassSchema}
