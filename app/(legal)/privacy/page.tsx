import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy | messagepilot",
  description: "What messagepilot collects and how it is used.",
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p className="text-muted-foreground">Last updated December 30, 2026</p>
      <h2>What we collect</h2>
      <ul>
        <li>Your name and email address.</li>
        <li>Your password, stored only as a secure hash, if you sign up with one.</li>
        <li>
          Your name, email address, profile photo and Google account ID, if you continue with
          Google. We also store the sign-in tokens Google gives us. We can&apos;t see your Google
          password, and we don&apos;t ask for access to your Gmail, contacts or files.
        </li>
        <li>Your IP address and browser details when you sign in or use the app.</li>
      </ul>
      <h2>How we use it</h2>
      <p>
        We use this information to create your account, sign you in, keep the app secure and fix
        problems. We don&apos;t sell it or use it for advertising.
      </p>
      <h2>Cookies</h2>
      <p>
        We use cookies only to sign you in and keep you signed in. Your light or dark theme choice
        is saved in your browser.
      </p>
      <h2>Who we share it with</h2>
      <p>
        The app and its database run on Cloudflare, which processes this data for us. Google
        handles sign-in if you choose it. We may also share information if the law requires it.
      </p>
      <h2>Keeping and deleting your data</h2>
      <p>
        We keep your account information while your account is open. To get a copy of your data,
        correct it or have it deleted, email us at the address below.
      </p>
      <h2>Changes</h2>
      <p>If this policy changes, we&apos;ll update this page and the date at the top.</p>
      <h2>Contact</h2>
      <p>
        <a href="mailto:usmankhalil8011@gmail.com">usmankhalil8011@gmail.com</a>
      </p>
    </>
  );
}
