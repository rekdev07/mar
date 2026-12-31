import { STATUS_CODES } from 'node:http'
import { type Request, type Response, type NextFunction } from 'express'
import { APIError, ValidationError } from '../errors/generic.ts'

function error(
	status: number = 500,
	message: string = 'Internal Server Error',
	expose: boolean = true,
) {
	const err = new APIError(message, status, expose)

	return err
}

function errorHandler(
	err: APIError | ValidationError,
	req: Request,
	res: Response,
	next: NextFunction,
) {
	const status = err.status || 500

	if (err instanceof ValidationError) {
		res.status(status)
		res.send({
			error: err.expose ? err.message : STATUS_CODES[status],
			issues: err.exposeIssues ? err.issues : undefined,
		})
	} else if (err instanceof APIError) {
		res.status(status)
		res.send({ error: err.expose ? err.message : STATUS_CODES[status] })
	} else {
		res.status(status)
		res.send({ error: STATUS_CODES[status] })
	}
}

export { errorHandler, error }
