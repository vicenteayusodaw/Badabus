import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { tarifasVigentes } from '../../src/lib/vigenciaTarifas.js'

const tarifas = JSON.parse(readFileSync(new URL('../../src/datos/tarifas.json', import.meta.url), 'utf8'))

test('El 30 de diciembre de 2026 las tarifas están vigentes', () => {
  assert.equal(tarifasVigentes(tarifas.vigenteHasta, new Date('2026-12-30T12:00:00+01:00')), true)
})

test('El 31 de diciembre de 2026 está incluido hasta la medianoche de Madrid', () => {
  assert.equal(tarifasVigentes(tarifas.vigenteHasta, new Date('2026-12-31T22:59:59Z')), true)
})

test('El 1 de enero de 2027 las tarifas caducan en Madrid aunque en UTC sea diciembre', () => {
  assert.equal(tarifasVigentes(tarifas.vigenteHasta, new Date('2026-12-31T23:00:00Z')), false)
})
