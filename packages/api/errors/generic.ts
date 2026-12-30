import * as z from 'zod'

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

class ValidationError extends APIError {
	issues?: z.core.$ZodIssue[]
	exposeIssues: boolean

	constructor(
		message: string = '',
		expose: boolean = false,
		status: number = 400,
		exposeIssues: boolean = false,
		issues?: z.core.$ZodIssue[],
	) {
		super(message, status, expose)

		this.issues = issues
		this.exposeIssues = exposeIssues

		Object.setPrototypeOf(this, ValidationError.prototype)
	}
}

export { APIError, ValidationError }
