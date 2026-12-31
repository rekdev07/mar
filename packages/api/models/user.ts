import { type UserObject, type UserObjectWithId } from '../types/user.ts'
import { QueryError } from '../errors/generic.ts'
import { safeQuery, type Pool } from '../database.ts'

class User {
	static async create(
		pool: Pool,
		userObject: UserObject,
	): Promise<Error | undefined> {
		const { username, fullname, email, password } = userObject

		const result = await safeQuery(
			pool,
			'INSERT INTO users(username, fullname, email, password) VALUES ($1, $2, $3, $4)',
			[username, fullname, email, password],
		)

		if (result instanceof QueryError) return result
	}

	static async retrieveByEmail(
		pool: Pool,
		email: string,
	): Promise<UserObjectWithId | null | Error> {
		let user: UserObjectWithId | null = null

		const result = await safeQuery(pool, 'SELECT * FROM users WHERE email = $1', [
			email,
		])

		if (result instanceof QueryError) return result

		if (result.length > 0) {
			user = result[0]
		}

		return user
	}
}

export default User
