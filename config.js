// Fill these in from your Supabase project: the Project URL, and the Publishable key (Project Settings → API Keys).
// The publishable key is meant to be public: each student can only read and change their own row,
// because of the row-level security rules in supabase/schema.sql.
window.USUL_CONFIG = {
  // false: no sign-in. The site opens straight away and each student's planner is saved in their own browser.
  // true: students sign in, and their planner is saved in Supabase and follows them to any device.
  requireSignIn: false,
  // The settings below are used only when requireSignIn is true.
  supabaseUrl: 'https://sjlrkpuproeukiaqbfmh.supabase.co',
  supabaseAnonKey: 'sb_publishable_-Km9KMooh5mJOnysF550Xw__tampRjJ',
  // Turn on after setting up the Google provider in Supabase → Authentication → Providers (see SETUP.md).
  googleSignIn: true,
  // Turn on after setting up the Azure (Microsoft) provider in Supabase → Authentication → Providers.
  microsoftSignIn: false,
};
