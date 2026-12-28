import { type Request, type Response, type NextFunction } from 'express'
import { jwtVerify } from 'jose'

async function authGuard(req: Request, res: Response, next: NextFunction) {
	const authHeader = req.headers['authorization']
	const token = authHeader && authHeader.split(' ')[1]
	const SECRET_KEY = process.env.SECRET_KEY

	if (SECRET_KEY && token) {
		try {
			const secret = new TextEncoder().encode(process.env.SECRET_KEY)

			const { payload, protectedHeader} = await jwtVerify(token, secret)
			next()

            console.log(payload)
		} catch (e) {
			console.log(e)
			res.send({ message: 'Invalid token' })
		}
	}
}

export default authGuard
