import { Router } from 'express'
import { SignJWT } from 'jose'
import { hash, verify } from 'argon2'
import User from '../models/user.ts'
import { type UserObject, type AuthObject } from '../types/user.ts'
import authGuard from '../middleware/auth.ts'
import { error } from '../middleware/errors.ts'

const userRouter = Router()

userRouter.get('/protected-route', authGuard, (req, res) => {
	res.send({ message: 'You have accessed a protected route' })
})

userRouter.post('/register', async (req, res, next) => {
	const user: UserObject = req.body

	if (!req.pool) return next(error())

	const passwordHash = await hash(user.password)

	user.password = passwordHash

	const result = await User.create(req.pool, user)

	if (result instanceof Error) return next(error(409, 'User already exists'))

	res.send({ message: 'User was created sucessfully' })
})

userRouter.post('/login', async (req, res, next) => {
	const authObject: AuthObject = req.body

	// TODO: Replace to development and production specific errors
	if (!req.pool || !process.env.SECRET_KEY) return next(error())

	const retrievedUser = await User.retrieveByEmail(req.pool, authObject.email)

	if (
		!retrievedUser ||
		retrievedUser instanceof Error ||
		!(await verify(retrievedUser.password, authObject.password))
	)
		return next(error(401, 'Invalid credentials'))

	const { email, password } = retrievedUser

	const secret = new TextEncoder().encode(process.env.SECRET_KEY)

	const alg = 'HS256'

	const token = await new SignJWT({ email, password })
		.setProtectedHeader({ alg })
		.setIssuedAt()
		.setExpirationTime('90d')
		.sign(secret)

	res.send({ token: token })
})

export default userRouter
