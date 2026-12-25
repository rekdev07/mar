import { type UserObject, type UserObjectWithId } from '../types/user.ts'
import { query, type Pool } from '../database.ts'

class User {
	pool: Pool

	constructor(pool: Pool) {
		this.pool = pool
	}

	async create(userObject: UserObject) {
		const { username, fullname, email, password } = userObject

		await query(
			this.pool,
			'INSERT INTO users(username, fullname, email, password) VALUES ($1, $2, $3, $4)',
			[username, fullname, email, password],
		)
	}

	async retrieveByEmail(email: string): Promise<UserObjectWithId | null> {
		let user: UserObjectWithId | null = null

		const result = await query(
			this.pool,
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
