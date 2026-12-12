import type { LoginValues } from "../schemas/login-schema";
export const DEMO_ACCOUNT = { email: "owner@royal.demo", password: "demo123" } as const;
// UI demonstration only. No session, password persistence or security boundary.
export async function mockSignIn(values: LoginValues): Promise<boolean> {
  await new Promise<void>((resolve) => setTimeout(resolve, 500));
  return values.email.toLowerCase() === DEMO_ACCOUNT.email && values.password === DEMO_ACCOUNT.password;
}
