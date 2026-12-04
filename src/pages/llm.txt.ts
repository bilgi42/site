import type { APIRoute } from 'astro';
import guide from '../llm.txt?raw';

/** A plain-text guide for language models helping someone install Sunbird or write a plugin. */
export const GET: APIRoute = () =>
   new Response(guide, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
