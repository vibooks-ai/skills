// The skill tells an agent how to submit a bank or card statement file without storing a line
// twice or with the wrong sign, and which accounts to name before a period is closed.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = (name) => readFileSync(new URL(`../references/workflows/${name}`, import.meta.url), 'utf8')
const verification = read('verification.md')
const posting = read('posting.md')
const bootstrap = read('bootstrap.md')

/** The text under a heading, up to the next heading of the same or a higher level. */
function section(text, heading) {
  const start = text.indexOf(`\n${heading}\n`)
  assert.notEqual(start, -1, `${heading} is missing`)
  const level = heading.match(/^#+/)[0].length
  const rest = text.slice(start + heading.length + 2)
  const end = rest.search(new RegExp(`^#{1,${level}} `, 'm'))
  return end === -1 ? rest : rest.slice(0, end)
}

/** Wrapped lines as one line, so a sentence can be found across a line break. */
const flat = (text) => text.replace(/\s+/g, ' ')

/** The list items of a text, each on one line. */
const items = (text) => text.split(/\n(?=- )/).filter((item) => item.startsWith('- ')).map(flat)

test('the import steps name every list and decision of the batch', () => {
  const lines = flat(section(verification, '### Statement Lines'))
  for (const name of ['bank-lines:batchCreate', 'check_only: true', 'suspected_duplicates', 'similar_lines',
    'not_duplicate_of', 'negative_balance_confirmed', 'opening_balance', 'closing_balance', 'Idempotency-Key',
    'resources:batchDelete']) {
    assert.ok(lines.includes(name), `Statement Lines does not name ${name}`)
  }
  assert.ok(lines.includes('positive raises the balance printed on the statement'))
  assert.ok(lines.includes('If the stored lines are the ones in the wrong currency, delete those and keep the new ones'))
  assert.ok(lines.includes('the bank\'s date counts: unmatch and delete the stored line, submit the bank\'s line, then match it'))
  for (const field of ['from_account', 'to_account', 'transfer_date', 'amount']) assert.ok(lines.includes(`\`${field}\``), field)
  assert.ok(!lines.includes('create one `bank-line` per real statement line'), 'lines are not created one at a time')
})

test('petty cash has its own item and is never a bank_asset', () => {
  const accounts = items(section(posting, '## Chart Of Accounts Rules'))
  const petty = accounts.filter((item) => /petty cash/i.test(item))
  assert.equal(petty.length, 1)
  assert.ok(petty[0].includes('`statement_account_kind: "none"`'), petty[0])
  for (const item of accounts.filter((item) => item.includes('`bank_asset`'))) {
    assert.ok(!/petty cash/i.test(item), item)
  }
})

test('coverage is read before a period is closed', () => {
  const close = flat(section(verification, '## Month-End Validation'))
  assert.ok(close.includes('reconciliations/coverage?period_id='))
  assert.ok(close.includes('foreign_currency'))
  assert.ok(close.includes('an ignored line counts too'))
  assert.ok(close.includes('delete them, send it again in the book\'s currency, then reconcile'))
  assert.ok(close.includes('then reconcile if the account is kept in the book\'s currency'))
  assert.ok(close.includes('dated the period end with a `statement_ending_balance` of `0.00`'))
  for (const id of ['post-v1-books-book-id-bank-lines-batch-create', 'get-v1-books-book-id-reconciliations-coverage']) {
    assert.ok(bootstrap.includes(`\`${id}\``), id)
  }
})
