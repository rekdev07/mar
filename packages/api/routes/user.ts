import process from 'node:process'
import { Router } from 'express'
import { SignJWT } from 'jose'
import User from '../models/user.ts'
import { type UserObject, type AuthObject } from '../types/user.ts'
import authGuard from '../middleware/auth.ts'

const userRouter = Router()

userRouter.get('/protected-route', authGuard, (req, res) => {
	res.send({ message: 'You have accessed a protected route' })
})

userRouter.post('/register', async (req, res) => {
	const user: UserObject = req.body

	if (req.pool) {
		await User.create(req.pool, user)

		res.send(user)
	} else {
		throw new Error('Database connection error')
	}
})

userRouter.post('/login', async (req, res) => {
	const authObject: AuthObject = req.body

	if (req.pool) {
		const retrievedUser = await User.retrieveByEmail(req.pool, authObject.email)

		if (
			retrievedUser &&
			retrievedUser.password === authObject.password &&
			process.env.SECRET_KEY
		) {
			const { email, password } = retrievedUser

			const secret = new TextEncoder().encode(process.env.SECRET_KEY)

			const alg = 'HS256'

			const jwt = await new SignJWT({ email, password })
				.setProtectedHeader({ alg })
				.setIssuedAt()
				.setExpirationTime('90d')
				.sign(secret)

			res.send({ token: jwt })
		} else {
			throw new Error('Invalid credentials')
		}
	}
})

export default userRouter
