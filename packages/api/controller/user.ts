import process from 'node:process'
import { Router } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/user.ts'
import { type UserObject, type AuthObject } from '../types/user.ts'
import authGuard from '../middleware/auth-guard.ts'

const userController = Router()

userController.get('/protected-route', authGuard, (req, res) => {
	res.send({ message: 'You have accessed a protected route' })
})

userController.post('/register', async (req, res) => {
	const user: UserObject = req.body

	if (req.pool) {
		const userModel = new User(req.pool)

		await userModel.create(user)

		res.send(user)
	} else {
		throw new Error('Database connection error')
	}
})

userController.post('/login', async (req, res) => {
	const authObject: AuthObject = req.body

	if (req.pool) {
		const userModel = new User(req.pool)

		const retrievedUser = await userModel.retrieveByEmail(authObject.email)

		if (
			retrievedUser &&
			retrievedUser.password === authObject.password &&
			process.env.SECRET_KEY
		) {
			const token = jwt.sign({ authObject }, process.env.SECRET_KEY, {
				expiresIn: '90d',
			})
			res.send({ token: token })
		} else {
			throw new Error('Invalid credentials')
		}
	}
})

export default userController
