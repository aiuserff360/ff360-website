/* FutureFactor360 site settings — the only file you need to edit to connect forms and sign-in. */
window.FF360_CONFIG = {
  // Where demo requests and contact messages are delivered.
  notifyEmail: "info@futurefactor.co",

  // Form delivery endpoint. Leave "" to fall back to opening the visitor's email app
  // with the request pre-filled. To get an instant email notification on every
  // submission instead, create a free form at Formspree (https://formspree.io) or
  // Web3Forms and paste its URL here, e.g. "https://formspree.io/f/abcdwxyz".
  formEndpoint: "",

  // Only needed for Web3Forms: paste the access key here.
  formAccessKey: "",

  // Client sign-in. Leave "" until the portal is ready; then set the URL the sign-in
  // form should post to (or redirect to, e.g. your SSO page).
  loginEndpoint: "",
  loginRedirect: ""
};
