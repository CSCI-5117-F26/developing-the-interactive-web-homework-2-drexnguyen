import { error } from '@sveltejs/kit';
import type { RequestHandler } from './[id]/$types';
import { db, EJSON } from '#lib/mongo.server.ts'

export const PATCH: RequestHandler = async ({ request, params }) => {
    const { id } = params
    const { task } = await request.json();
    const bson_id = EJSON.deserialize({ $oid: id })
    const result = await db.collection("tasks").updateOne({ _id: bson_id }, {
        $set: { 'task': task },
    })
    return new Response(EJSON.serialize(result));
};

export const DELETE: RequestHandler = async ({ request, params }) => {
    console.log("hit");
    const { id } = params;
    const { task } = await request.json();
    const bson_id = EJSON.deserialize({ $oid: id })
    const result = await db.collection("tasks").deleteOne({ _id: bson_id });
    return new Response(EJSON.serialize(result));
};
