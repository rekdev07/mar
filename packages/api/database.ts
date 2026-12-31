import { Pool, Client } from 'pg'
import { QueryError } from './errors/generic.ts'

function pool() {
	return new Pool({ pipeline: true })
}

async function safeQuery(pool: Pool, query: string, values?: any[]) {
	try {
		return (await pool.query(query, values)).rows
	} catch (e) {
		if (e instanceof Error) return new QueryError()

		return new QueryError()
	}
}

async function clientQuery(client: Client, query: string, values?: any[]) {
	try {
		return (await client.query(query, values)).rows
	} catch (e) {
		if (e instanceof Error) throw new QueryError()

		throw new QueryError()
	}
}

export { pool, clientQuery, safeQuery, type Pool }
