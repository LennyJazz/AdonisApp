import "reflect_metadata"
import { join } from 'path'
import {Server} from '@adonisjs/core/build/standalone'

const server = new Server()
export default async function inicio(request, response) {
    await server.inicio(request,response)
}