type UserObject = {
	username: string
	fullname: string
	email: string
	password: string
}

type UserObjectWithId = UserObject & { id: number }

type AuthObject = { email: string; password: string }

export { type UserObject, type UserObjectWithId, type AuthObject}
