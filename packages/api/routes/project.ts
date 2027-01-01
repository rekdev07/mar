import { Router } from 'express'
import * as projectController from '../controllers/project.ts'
import authGuard from '../middleware/auth.ts'

const projectRouter = Router()

projectRouter.get('/all', authGuard, projectController.retrieveAll)
projectRouter.get('/:uuid', authGuard, projectController.retrieve)
projectRouter.post('/', authGuard, projectController.create)

export default projectRouter
