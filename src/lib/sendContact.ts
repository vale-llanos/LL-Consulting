// Accepts the project URL with or without the trailing /rest/v1/.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.replace(
  /(\/rest\/v1)?\/*$/,
  '',
);
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export interface ContactMessage {
  name: string;
  company: string;
  email: string;
  goal: string;
}

export const SEND_ERROR =
  'No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.';

/** Saves a contact form submission in Supabase. Throws if it was not stored. */
export async function sendContact(message: ContactMessage): Promise<void> {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error('Supabase is not configured');
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      name: message.name.trim(),
      company: message.company.trim(),
      email: message.email.trim(),
      goal: message.goal.trim(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Supabase responded ${response.status}`);
  }
}
