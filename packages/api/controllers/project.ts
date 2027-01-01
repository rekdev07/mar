import { type Request, type Response, type NextFunction } from 'express'
import {
	type ProjectCreationObject,
	type ProjectRetrievalObject,
} from '../types/project.ts'
import { QueryError } from '../errors/generic.ts'
import { error } from '../middleware/errors.ts'
import { validate } from '../utils/validations.ts'
import { asyncUUID4 } from '../utils/uuid.ts'
import Project from '../models/project.ts'
import {
	ProjectCreationSchema,
	ProjectRetrievalSchema,
} from '../schemas/project.ts'

async function create(req: Request, res: Response, next: NextFunction) {
	const projectCreationObject = validate(
		ProjectCreationSchema,
		req.body,
	) as ProjectCreationObject

	const uuid = await asyncUUID4()

	const projectObject = {
		name: projectCreationObject.name,
		uuid: uuid,
	}

	if (!req.loggedUser || !req.pool) return next(error())

	const result = await Project.create(req.pool, req.loggedUser, projectObject)

	if (result instanceof QueryError || !result) return next(error())

	res.send({
		message: 'Project has successfully been created',
		project: result,
	})
}

async function retrieve(
	req: Request<{ uuid: string }>,
	res: Response,
	next: NextFunction,
) {
	const retrievalObject = validate(
		ProjectRetrievalSchema,
		req.params,
		true,
		'The provided UUID is not valid',
	) as ProjectRetrievalObject

	if (!req.loggedUser || !req.pool) return next(error())

	const result = await Project.retrieve(
		req.pool,
		req.loggedUser,
		retrievalObject.uuid,
	)

	if (result instanceof QueryError) return next(error())

	if (!result) return next(error(404, 'No project was found'))

	res.send({ project: result })
}

async function retrieveAll(req: Request, res: Response, next: NextFunction) {
	if (!req.loggedUser || !req.pool) return next(error())

	const result = await Project.retrieveAll(req.pool, req.loggedUser)

	if (result instanceof QueryError) return next(error())

	res.send({
		message: `Projects found: ${result.length}`,
		projects: result,
	})
}

export { create, retrieveAll, retrieve }
