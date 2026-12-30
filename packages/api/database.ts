import { Pool } from 'pg'

function pool() {
	return new Pool({ pipeline: true })
}

async function query(pool: Pool, query: string, values?: any[]) {
	try {
		return (await pool.query(query, values)).rows
	} catch (e) {
		if (e instanceof Error) return e

		return new Error('An unexpected error has occured')
	}
}

export { pool, query, type Pool }
