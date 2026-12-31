import { type Pool } from '../database.ts'
import { type Request, type Response, type NextFunction } from 'express'
import { safeQuery } from '../database.ts'
import { error } from './errors.ts'

type Params = {
	pool: Pool
}

function poolInjector(params: Params) {
	return async (req: Request, res: Response, next: NextFunction) => {
		req.pool = params.pool

		const result = await safeQuery(req.pool, 'SELECT 1')

		if (result instanceof Error) return next(error())

		next()
	}
}

export default poolInjector
