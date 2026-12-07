import { error } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.ts';
import type { PageServerLoad } from '../$types';
import { db, EJSON } from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers,
    })
    const user_id = session?.user.id;
    const completed = await db.collection("tasks").find({ done: true, user_id: user_id })
    return { completed: EJSON.serialize(await completed.toArray()) }
};