import * as z from 'zod'

const RegisterObjectSchema = z
	.object({
		username: z.string().max(24).lowercase(),
		fullname: z.string().max(70),
		email: z.email().max(254),
		password: z.string().min(8).max(70),
		confirmPassword: z.string().min(8).max(70),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Passwords do not match',
	})

const LoginObjectSchema = z.object({
	email: z.email().max(254),
	password: z.string(),
})

export { RegisterObjectSchema, LoginObjectSchema }
