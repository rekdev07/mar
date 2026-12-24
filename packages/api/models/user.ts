import { type UserObject, type UserObjectWithId } from '../types/user.ts'
import { query, type Client } from '../database.ts'

class User {
	client: Client

	constructor(client: Client) {
		this.client = client
	}

	async create(userObject: UserObject) {
		const { username, fullname, email, password } = userObject

		await query(
			this.client,
			'INSER INTO users(username, fullname, email, password) VALUES ($1, $2, $3, $4)',
			[username, fullname, email, password],
		)
	}

	async retrieveByEmail(email: string): Promise<UserObjectWithId | null> {
		let user: UserObjectWithId | null = null

		const result = await query(
			this.client,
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
