import { STATUS_CODES } from 'node:http'
import { type Request, type Response, type NextFunction } from 'express'

class APIError extends Error {
	status?: number
	expose?: boolean

	constructor(message: string, status: number, expose: boolean) {
		super(message)

		this.status = status
		this.expose = expose

		Object.setPrototypeOf(this, APIError.prototype)
	}
}

function error(status: number = 500, message: string = 'Internal Server Error', expose: boolean = true) {
	const err = new APIError(message, status, expose)

	return err
}

function errorHandler(
	err: APIError,
	req: Request,
	res: Response,
	next: NextFunction,
) {
	const status = err.status || 500
	res.status(status)

	res.send({ error: err.expose ? err.message : STATUS_CODES[status] })
}

export { errorHandler, error, APIError }
