import { type Pool } from '../database.ts'
import { type Request, type Response, type NextFunction } from 'express'
import { query } from '../database.ts'
import { error } from './errors.ts'

type Params = {
	pool: Pool
}

function poolInjector(params: Params) {
	return async (req: Request, res: Response, next: NextFunction) => {
		req.pool = params.pool

		const result = await query(req.pool, 'SELECT 1')

		if (result instanceof Error) return next(error())

		next()
	}
}

export default poolInjector
