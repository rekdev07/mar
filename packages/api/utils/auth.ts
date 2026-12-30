import { verify } from 'argon2'
import { type Pool } from '../database.ts'
import User from '../models/user.ts'
import { type AuthObject } from '../types/user.ts'

async function validateCredentials(pool: Pool, authObject: AuthObject) {
	const retrievedUser = await User.retrieveByEmail(pool, authObject.email)

	return (
		retrievedUser &&
		!(retrievedUser instanceof Error) &&
		(await verify(retrievedUser.password, authObject.password))
	)
}

export { validateCredentials }
