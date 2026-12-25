import { type Pool } from '../database.ts'
import { type Request, type Response, type NextFunction } from 'express'

type Params = {
	pool: Pool
}

function poolInjector(params: Params) {
	return (req: Request, res: Response, next: NextFunction) => {
		req.pool = params.pool
		next()
	}
}

export default poolInjector
