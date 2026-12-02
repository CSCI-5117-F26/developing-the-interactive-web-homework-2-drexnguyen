import { error } from '@sveltejs/kit';
import type { PageServerLoad } from '../$types';
import { db, EJSON } from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ }) => {
    const tasks = await db.collection("tasks").find({done: false})

    return { tasks: EJSON.serialize(await tasks.toArray()) }
};

export const actions = {
    add_task: async ({ request }) => {
        const data = await request.formData();
        const task = data.get('task');
        await db.collection("tasks").insertOne(
            {
                task: task,
                done: false,
            }
        )
        return {
            success: true,
            task: task,
        };
    },
}