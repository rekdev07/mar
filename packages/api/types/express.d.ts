import { type LoginObject } from './auth.ts'
import { type Pool } from '../database.ts'

declare global {
	namespace Express {
		interface Request {
			pool?: Pool
			loggedUser?: LoginObject
		}
	}
}

export {}
