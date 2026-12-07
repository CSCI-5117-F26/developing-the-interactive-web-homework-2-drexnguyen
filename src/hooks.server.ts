import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks'

const PUBLIC_ROUTES = new Set(['/', '/account/login', '/account/signup']);

export async function handle({ event, resolve }) {

  const session = await auth.api.getSession({
    headers: event.request.headers,
  });

  if (session) {
    event.locals.session = session.session;
    event.locals.user = session.user;
  }
  else {
    delete event.locals.session;
    delete event.locals.user;
  }

  if (!session && !PUBLIC_ROUTES.has(event.route.id ?? '') && !event.url.pathname.startsWith('/api/auth')) {
    redirect(303, '/account/login');
  }

  return svelteKitHandler({ event, resolve, auth, building });
}