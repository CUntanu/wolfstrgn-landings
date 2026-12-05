const SIGNUP_URL = "https://checkout.wolfstrgn.com/pages/contacto?view=wolfstrgn-newsletter";

export function LaunchSignupLink() {
  return <a className="action" href={SIGNUP_URL}>Quiero recibir novedades</a>;
}
