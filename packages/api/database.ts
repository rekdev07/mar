import { Pool } from 'pg'

function pool() {
	return new Pool({ pipeline: true })
}

async function query(pool: Pool, query: string, values?: any[]) {
	return (await pool.query(query, values)).rows
}

export { pool, query, type Pool }
