#!/usr/bin/env tsx
import { config as dotenvConfig } from 'dotenv'
import { readFileSync } from 'fs'
import { join } from 'path'
import { Pool } from 'pg'

// Load .env.local
dotenvConfig({ path: join(__dirname, '../.env.local') })

async function runMigration() {
  console.log('Running database migration...')

  // Create pool directly without using config module
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  const migrationPath = join(__dirname, '../server/db/migrations/001_initial.sql')
  const migrationSQL = readFileSync(migrationPath, 'utf-8')

  try {
    await pool.query(migrationSQL)
    console.log('✓ Migration completed successfully')
  } catch (error) {
    console.error('✗ Migration failed:', error)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

runMigration()
