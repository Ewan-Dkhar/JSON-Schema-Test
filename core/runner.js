const { tests } = require("./globals")

async function runTests() {
  let passed = 0
  let failed = 0

  for (const t of tests) {
    try {
      await t.cb()
      console.log(`✓ ${t.msg}`)
      passed++
    } catch (err) {
      console.log(`✗ ${t.msg}`)
      console.log(`  → ${err.message}`)
      failed++
    }
  }

  console.log(`\n${passed} passed, ${failed} failed`)
}

module.exports = { runTests }