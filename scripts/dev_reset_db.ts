#!/usr/bin/env tsx
import { config as dotenvConfig } from 'dotenv'
import { join } from 'path'
import { Pool } from 'pg'

// Load .env.local
dotenvConfig({ path: join(__dirname, '../.env.local') })

async function resetDatabase() {
  console.log('Resetting database...')

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  try {
    await pool.query('TRUNCATE TABLE documents')
    console.log('✓ Database reset successfully')
  } catch (error) {
    console.error('✗ Database reset failed:', error)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

resetDatabase()
