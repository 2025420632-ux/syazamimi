// Async boundary for a future Supabase repository. No backend or authentication is enabled.
// A future private admin application can write to the same content schema.
import * as content from '../data/portfolio';
export const contentRepository = { getPortfolio: async () => content };
