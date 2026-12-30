type RegisterObject = {
	username: string
	fullname: string
	email: string
	password: string
	confirmPassword: string
}

type LoginObject = { email: string; password: string }

export { type LoginObject, type RegisterObject }
