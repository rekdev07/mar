import express, { type Express, type Request, type Response } from 'express'
import bodyParser from 'body-parser'
import { pool } from './database.ts'
import poolInjector from './middleware/database-manager.ts'
import userController from './controller/user.ts'

const appPool = pool()

const app: Express = express()

app.use(bodyParser.json())
app.use(
	poolInjector({
		pool: appPool,
	}),
)

app.use('/users', userController)

const server = app.listen(3000, () => {
	console.log('Listening in port 3000')
})

process.on('SIGTERM', () => {
	server.close(async () => {
		await appPool.end()
	})
})
