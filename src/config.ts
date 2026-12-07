// Supabase connection for the classroom gate. Both values are public by design
// (the publishable key only allows calling the `get_course_content` function).
// Set them here (replace the '' fallbacks) or through PUBLIC_SUPABASE_URL / PUBLIC_SUPABASE_KEY.
// While they are empty the gate shows a notice instead of the code form.
export const SUPABASE_URL: string = import.meta.env.PUBLIC_SUPABASE_URL || '';
export const SUPABASE_KEY: string = import.meta.env.PUBLIC_SUPABASE_KEY || '';

// Public contact details, as already published on the previous version of the site.
export const EMAIL = 'frankj.mortiz@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/francisco-javier-mortiz/';
export const GITHUB = 'https://github.com/fjmoyao';
