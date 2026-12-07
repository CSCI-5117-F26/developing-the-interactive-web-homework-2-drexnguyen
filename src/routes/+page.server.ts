import { error } from '@sveltejs/kit';
import type { PageServerLoad } from '../$types';
import { auth } from '#lib/auth.server.ts';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers,
    });
    
    if (session) {
        redirect(302, '/todos')
    }
};