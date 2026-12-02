import { error } from '@sveltejs/kit';
import type { PageServerLoad } from '../$types';
import { db, EJSON } from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ }) => {
    const completed = await db.collection("tasks").find({done: true})

    return { completed: EJSON.serialize(await completed.toArray()) }
};