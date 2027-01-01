import { type ProjectObject } from '../types/project.ts'
import { type LoginObject } from '../types/auth.ts'
import { QueryError } from '../errors/generic.ts'
import { safeQuery, clientQuery, type Pool } from '../database.ts'

class Project {
	static async create(
		pool: Pool,
		loggedUser: LoginObject,
		projectObject: ProjectObject,
	) {
		const { name, uuid } = projectObject

		const client = await pool.connect()

		try {
			await client.query('BEGIN')

			const projectCreationResult = await clientQuery(
				client,
				'INSERT INTO projects(name, uuid) VALUES ($1, $2) RETURNING name, uuid',
				[name, uuid],
			)

			if (projectCreationResult.length <= 0)
				return new QueryError('The project could not be created')

			const createdProject = projectCreationResult[0] as ProjectObject

			await clientQuery(
				client,
				'INSERT INTO projects_users(project_uuid, user_email) VALUES ($1, $2)',
				[createdProject.uuid, loggedUser.email],
			)

			await client.query('COMMIT')

			return createdProject
		} catch (e) {
			await client.query('ROLLBACK')

			if (e instanceof QueryError) return e
		} finally {
			client.release()
		}
	}

	static async retrieve(pool: Pool, loggedUser: LoginObject, uuid: string) {
		const result = await safeQuery(
			pool,
			'SELECT p.name, p.uuid FROM projects p INNER JOIN projects_users pu ON p.uuid=pu.project_uuid WHERE pu.user_email=$1 AND pu.project_uuid=$2',
			[loggedUser.email, uuid],
		)

		if (result instanceof QueryError) return result

		if (result.length > 0) return result[0] as ProjectObject
	}

	static async retrieveAll(pool: Pool, loggedUser: LoginObject) {
		const result = await safeQuery(
			pool,
			'SELECT p.name, p.uuid FROM projects p INNER JOIN projects_users pu ON p.uuid=pu.project_uuid WHERE pu.user_email=$1',
			[loggedUser.email],
		)

		if (result instanceof QueryError) return result

		return result as ProjectObject[]
	}

	// TODO: Add project update method

	static async delete(pool: Pool, loggedUser: LoginObject, uuid: string) {
		const result = await safeQuery(
			pool,
			'DELETE FROM projects p USING users u WHERE p.uuid=$1 AND u.email=$2 RETURNING p.name, p.uuid',
			[loggedUser.email],
		)

		if (result instanceof QueryError) return result

		if (result.length > 0) return result[0] as ProjectObject
	}
}

export default Project
