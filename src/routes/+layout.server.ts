import { error } from '@sveltejs/kit';
import type { PageServerLoad } from '../$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { getRequestEvent } from '$app/server';

export const load: PageServerLoad = async ({ locals }) => {
    const session = locals.session;
    return {session}
};
