import { error } from '@sveltejs/kit';
import type { PageServerLoad } from '../$types';
import { db, EJSON } from '#lib/mongo.server.ts'
import { auth } from '#lib/auth.server.ts';

export const load: PageServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers,
    })
    const user_id = session?.user.id;

    const tasks = await db.collection("tasks").find({ done: false, user_id: user_id})

    return { tasks: EJSON.serialize(await tasks.toArray()) }
};

export const actions = {
    add_task: async ({ request }) => {
        const data = await request.formData();
        const task = data.get('task');
        const session = await auth.api.getSession({
            headers: request.headers,
        })
        const user_id = session?.user.id;
        await db.collection("tasks").insertOne(
            {
                user_id: user_id,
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