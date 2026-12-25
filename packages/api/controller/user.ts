import { Router } from 'express'
import User from '../models/user.ts'
import { type UserObject } from '../types/user.ts'

const userController = Router()

userController.post('/register', (req, res) => {
	const user: UserObject = req.body

	if (req.pool) {
		const userModel = new User(req.pool)

		userModel.create(user)

		res.send(user)
	} else {
		throw new Error('Database connection error')
	}
})

export default userController
