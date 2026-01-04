#!/usr/bin/env tsx
import { readFileSync } from 'fs'
import { join } from 'path'
import { getPool, closePool } from '../server/db/connection'

async function runMigration() {
  console.log('Running database migration...')

  const pool = getPool()
  const migrationPath = join(__dirname, '../server/db/migrations/001_initial.sql')
  const migrationSQL = readFileSync(migrationPath, 'utf-8')

  try {
    await pool.query(migrationSQL)
    console.log('✓ Migration completed successfully')
  } catch (error) {
    console.error('✗ Migration failed:', error)
    process.exit(1)
  } finally {
    await closePool()
  }
}

runMigration()
