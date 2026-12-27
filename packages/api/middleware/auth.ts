import { type Request, type Response, type NextFunction } from 'express'
import jwt from 'jsonwebtoken'

async function authGuard(req: Request, res: Response, next: NextFunction) {
	const authHeader = req.headers['authorization']
	const token = authHeader && authHeader.split(' ')[1]
	const SECRET_KEY = process.env.SECRET_KEY

	if (SECRET_KEY && token) {
		try {
			const decoded = jwt.verify(token, SECRET_KEY)
			next()

            console.log(decoded)
		} catch {
			res.send({ message: 'Invalid token' })
		}
	}
}

export default authGuard
