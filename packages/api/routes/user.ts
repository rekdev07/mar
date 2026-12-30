import { Router } from 'express'
import * as userController from '../controllers/user.ts'
import authGuard from '../middleware/auth.ts'

const userRouter = Router()

userRouter.get(
	'/protected-route',
	authGuard,
	userController.protectedRouteExample,
)
userRouter.post('/register', userController.register)
userRouter.post('/login', userController.login)

export default userRouter
