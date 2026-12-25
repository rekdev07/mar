import { type Client } from '../database.ts'

declare global {
    namespace Express {
        interface Request {
            pool?: Client
        }
    }
}

export {}