import { error } from '@sveltejs/kit';
import type { PageServerLoad } from '../$types';
import { db, EJSON } from '#lib/mongo.server.ts'
import { auth } from '#lib/auth.server.ts';
import { ObjectId } from 'mongodb';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers,
    })
    const user_id = session?.user.id;

    try {
        const tasks = db.collection("tasks").find({ done: false, user_id: user_id }).sort({ _id: -1 })

        if (tasks) {
            return { tasks: EJSON.serialize(await tasks.toArray()) }
        }
        else {
            error(404, 'Not found');
        }
    }
    catch {
        error(404, 'Not found');
    }


};

export const actions = {
    add_task: async ({ request }) => {
        const data = await request.formData();
        const task = data.get('task');
        const session = await auth.api.getSession({
            headers: request.headers,
        })
        const user_id = session?.user.id;
        db.collection("tasks").insertOne(
            {
                user_id: user_id,
                task: task,
                done: false,
            }
        )
        redirect(303, '/todos');
    },
    delete_task: async ({ request }) => {
        const data = await request.formData();
        const id = data.get('id');
        const session = await auth.api.getSession({
            headers: request.headers,
        })
        const user_id = session?.user.id;
        await db.collection("tasks").deleteOne(
            {
                user_id: user_id,
                _id: new ObjectId(id),
            }
        )
        redirect(303, '/todos');
    }
}