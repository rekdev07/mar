import { type UserObject, type UserObjectWithId } from '../types/user.ts'
import { query, type Pool } from '../database.ts'

class User {
	static async create(pool: Pool, userObject: UserObject) {
		const { username, fullname, email, password } = userObject

		await query(
			pool,
			'INSERT INTO users(username, fullname, email, password) VALUES ($1, $2, $3, $4)',
			[username, fullname, email, password],
		)
	}

	static async retrieveByEmail(pool: Pool, email: string): Promise<UserObjectWithId | null> {
		let user: UserObjectWithId | null = null

		const result = await query(
			pool,
			'SELECT * FROM users WHERE email = $1',
			[email],
		)

		if (result.length > 0) {
			user = result[0]
		}

		return user
	}
}

export default User
