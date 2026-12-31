type UserObject = {
	username: string
	fullname: string
	email: string
	password: string
}

type UserObjectWithId = UserObject & { id: number }

export { type UserObject, type UserObjectWithId }
