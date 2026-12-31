import { v4 as uuid4, type Version4Options } from 'uuid'

function asyncUUID4(arg1?: Version4Options): Promise<string> {
	return new Promise((resolve) => {
		resolve(uuid4(arg1))
	})
}

export { asyncUUID4 }
