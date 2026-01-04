#!/usr/bin/env tsx
import { clearDocuments } from '../server/db/queries/documents'
import { closePool } from '../server/db/connection'

async function resetDatabase() {
  console.log('Resetting database...')

  try {
    await clearDocuments()
    console.log('✓ Database reset successfully')
  } catch (error) {
    console.error('✗ Database reset failed:', error)
    process.exit(1)
  } finally {
    await closePool()
  }
}

resetDatabase()
