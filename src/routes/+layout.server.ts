import { error } from '@sveltejs/kit';
import type { PageServerLoad } from '../$types';
import { auth } from '#lib/auth.server.ts';

export const load: PageServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers,
    })
    return {session};
};
