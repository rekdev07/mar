import * as z from 'zod'

const ProjectCreationSchema = z.object({
	name: z.string().max(34),
})

const ProjectRetrievalSchema = z.object({
	uuid: z.uuidv4(),
})

export { ProjectCreationSchema, ProjectRetrievalSchema }
