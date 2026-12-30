import { type Request, type Response, type NextFunction } from 'express'
import { jwtVerify } from 'jose'
import { validateCredentials } from '../utils/auth.ts'
import { error } from './errors.ts'
import { type AuthObject } from '../types/user.ts'

async function authGuard(req: Request, res: Response, next: NextFunction) {
	const authHeader = req.headers['authorization']
	const token = authHeader && authHeader.split(' ')[1]

	if (!process.env.SECRET_KEY || !req.pool) return next(error())

	if (!token) return next(error(400, 'No token was included in the request'))

	try {
		const secret = new TextEncoder().encode(process.env.SECRET_KEY)

		const { payload } = await jwtVerify(token, secret)

		const authObject: AuthObject = payload as AuthObject

		if (!(await validateCredentials(req.pool, authObject)))
			return next(error(401, 'Invalid credentials'))

		next()
	} catch (e) {
		return next(error(400, 'Invalid token'))
	}
}

export default authGuard
