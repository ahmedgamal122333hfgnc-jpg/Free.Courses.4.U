/* Supabase public browser configuration for FREE COURSES 4 U.
   Publishable keys are intended for frontend use when Row Level Security is enabled.
   NEVER place a service_role/secret key in this file. */
window.FCU_SUPABASE_URL = "https://qmkjkgnhlnajxllhyzcs.supabase.co";
window.FCU_SUPABASE_ANON_KEY = "sb_publishable_3URE7W2PG_1wBw4IFYBAiA_W21Fb6Th";

/* Sign-up confirmation style.
   false (current): the confirmation email asks the user to open a link; the site also
   accepts a numeric code if the email shows one.
   true: the site asks the user to type the code from the email.
   Only set this to true after the "Confirm sign up" email template in Supabase sends
   the code ({{ .Token }}). That template needs custom SMTP on the Free plan. */
window.FCU_SIGNUP_CODE_PRIMARY = false;
