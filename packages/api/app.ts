import express, { type Express, type Request, type Response } from 'express'
import { pool } from './database.ts'
import poolInjector from './middleware/database.ts'
import { errorHandler } from './middleware/errors.ts'
import notFoundHandler from './middleware/404.ts'
import userRouter from './routes/user.ts'
import projectRouter from './routes/project.ts'

const appPool = pool()

const app: Express = express()

app.use(express.json({ strict: true }))
app.use(
	poolInjector({
		pool: appPool,
	}),
)

app.use('/users', userRouter)
app.use('/projects', projectRouter)

app.use(errorHandler)
app.use(notFoundHandler)

const server = app.listen(3000, () => {
	console.log('Listening in port 3000')
})

process.on('SIGTERM', () => {
	server.close(async () => {
		await appPool.end()
	})
})
