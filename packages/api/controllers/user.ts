import { type Request, type Response, type NextFunction } from 'express'
import { hash } from 'argon2'
import { SignJWT } from 'jose'
import { type RegisterObject, type LoginObject } from '../types/auth.ts'
import User from '../models/user.ts'
import { RegisterObjectSchema, LoginObjectSchema } from '../schemas/user.ts'
import { validate } from '../utils/validations.ts'
import { validateCredentials, registerToUser } from '../utils/auth.ts'
import { error } from '../middleware/errors.ts'

// TODO: Remove this function once the real functionality is implemented
async function protectedRouteExample(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	res.send({ message: 'You have accessed a protected route' })
}

async function register(req: Request, res: Response, next: NextFunction) {
	const user = registerToUser(
		validate(RegisterObjectSchema, req.body) as RegisterObject,
	)

	if (!req.pool) return next(error())

	const passwordHash = await hash(user.password)

	user.password = passwordHash

	const result = await User.create(req.pool, user)

	if (result instanceof Error) return next(error(409, 'User already exists'))

	res.send({ message: 'User was created sucessfully' })
}

async function login(req: Request, res: Response, next: NextFunction) {
	const authObject = validate(LoginObjectSchema, req.body) as LoginObject

	// TODO: Replace to development and production specific errors
	if (!req.pool || !process.env.SECRET_KEY) return next(error())

	if (!(await validateCredentials(req.pool, authObject)))
		return next(error(401, 'Invalid credentials'))

	const { email, password } = authObject

	const secret = new TextEncoder().encode(process.env.SECRET_KEY)

	const alg = 'HS256'

	const token = await new SignJWT({ email, password })
		.setProtectedHeader({ alg })
		.setIssuedAt()
		.setExpirationTime('90d')
		.sign(secret)

	res.send({ token: token })
}

export { register, login, protectedRouteExample }
