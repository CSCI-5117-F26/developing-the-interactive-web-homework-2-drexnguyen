import { error } from '@sveltejs/kit';
import type { RequestHandler } from './[id]/$types';
import { db, EJSON } from '#lib/mongo.server.ts'

export const PATCH: RequestHandler = async ({ request, params }) => {
    const { id } = params
    const { done } = await request.json();
    const bson_id = EJSON.deserialize({ $oid: id })
    
    const result = await db.collection("tasks").updateOne({ _id: bson_id }, {
        $set: { 'done': done },
    })

    console.log(result);
    return new Response(EJSON.serialize(result));
};