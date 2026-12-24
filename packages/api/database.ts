import { Client } from 'pg'

async function connect() {
	return await new Client().connect()
}

async function query(client: Client, query: string, values?: any[]) {
	return (await client.query(query, values)).rows
}

export { connect, query, type Client }
