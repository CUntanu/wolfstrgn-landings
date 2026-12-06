const SIGNUP_URL = "https://www.wolfstrgn.com/suscripcion";

export function LaunchSignupLink() {
  return <a className="action" href={SIGNUP_URL}>Quiero recibir novedades</a>;
}
