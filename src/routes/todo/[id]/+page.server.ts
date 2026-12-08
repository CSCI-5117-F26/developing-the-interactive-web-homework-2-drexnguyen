import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { auth } from '#lib/auth.server.ts';
import { db, EJSON } from '#lib/mongo.server.ts'
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
    try {
        const { id } = params
        const bson_id = EJSON.deserialize({ $oid: id })
        const task = await db.collection("tasks").findOne({ _id: bson_id })
        if (task) {
            return { task: EJSON.serialize(task) }
        } else {
            error(404, 'Not found');
        }
    } catch {
        error(404, 'Not found');
    }
};

export const actions = {
    update_task: async ({ request }) => {
        const data = await request.formData();
        const task = data.get('task');
        const session = await auth.api.getSession({
            headers: request.headers,
        })
        const user_id = session?.user.id;
        db.collection("tasks").updateOne(
            {
                user_id: user_id,
                task: task,
            },
            { set: { 'task': task } }
        )
        redirect(303, '/todos');
    },
}
