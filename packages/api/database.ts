import { Pool } from 'pg'
import { QueryError } from './errors/generic.ts'

function pool() {
	return new Pool({ pipeline: true })
}

async function query(pool: Pool, query: string, values?: any[]) {
	try {
		return (await pool.query(query, values)).rows
	} catch (e) {
		console.log(e)
		
		if (e instanceof Error) return new QueryError()

		return new QueryError()
	}
}

export { pool, query, type Pool }
