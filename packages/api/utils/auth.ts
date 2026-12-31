import { verify } from 'argon2'
import { type Pool } from '../database.ts'
import User from '../models/user.ts'
import { type UserObject } from '../types/user.ts'
import { type RegisterObject, type LoginObject } from '../types/auth.ts'

async function validateCredentials(pool: Pool, loginObject: LoginObject) {
	const retrievedUser = await User.retrieveByEmail(pool, loginObject.email)

	return (
		retrievedUser &&
		!(retrievedUser instanceof Error) &&
		(await verify(retrievedUser.password, loginObject.password))
	)
}

function registerToUser(registerObject: RegisterObject): UserObject {
	const { username, fullname, email, password } = registerObject

	return { username, fullname, email, password }
}

export { validateCredentials, registerToUser }
