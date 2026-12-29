import { type Request, type Response } from 'express'

function notFoundHandler(req: Request, res: Response) {
	res.status(404)
	res.send({ error: 'Resource not found' })
}

export default notFoundHandler
