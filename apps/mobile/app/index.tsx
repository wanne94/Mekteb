import { Redirect } from "expo-router";

/**
 * Entry Point Component - Development Mode
 *
 * Uvijek preusmjerava na login stranicu (role selector).
 * Auth je isključen za development.
 */
export default function Index() {
  // DEV MODE: Uvijek idi na login (role selector)
  return <Redirect href="/(auth)/login" />;
}
