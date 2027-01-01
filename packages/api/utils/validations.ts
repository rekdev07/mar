import * as z from 'zod'
import { ValidationError } from '../errors/generic.ts'

function validate(
	schema: z.ZodObject,
	input: any,
	expose: boolean = false,
	customMessage: string = '',
	exposeIssues: boolean = false,
) {
	const result = schema.safeParse(input)

	if (result.success) return result.data

	const err = new ValidationError()

	err.expose = expose
	err.message = customMessage
	err.exposeIssues = exposeIssues
	err.issues = result.error.issues

	throw err
}

export { validate }
