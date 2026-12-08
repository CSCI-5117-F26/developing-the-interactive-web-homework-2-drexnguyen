import { error } from '@sveltejs/kit';
import type { RequestHandler } from './[id]/$types';
import { db, EJSON } from '#lib/mongo.server.ts'

export const PATCH: RequestHandler = async ({ request, params }) => {
    const { id } = params
    const { action, body } = await request.json();
    const bson_id = EJSON.deserialize({ $oid: id })
    let result = null;

    try {
        if (action == "editTask") {
            result = await db.collection("tasks").updateOne({ _id: bson_id }, {
                $set: { 'task': body.task },
            });
        }
        if (action == "toggleDone") {
            result = await db.collection("tasks").updateOne({ _id: bson_id }, {
                $set: { 'done': body.done },
            });
        }
        if (!result) {
            error(404, 'Not found');
        }

        return new Response(EJSON.serialize(result));
    }
    catch {
        error(404, 'Not found');
    }
};

