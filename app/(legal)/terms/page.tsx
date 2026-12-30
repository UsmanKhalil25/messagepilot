import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of service | messagepilot",
  description: "The terms for using messagepilot.",
};

export default function TermsPage() {
  return (
    <>
      <h1>Terms of service</h1>
      <p className="text-muted-foreground">Last updated December 30, 2026</p>
      <h2>Using messagepilot</h2>
      <p>By creating an account or using messagepilot, you agree to these terms.</p>
      <h2>Your account</h2>
      <p>
        Give accurate information, keep your sign-in details safe and tell us if you think someone
        else has used your account.
      </p>
      <h2>What isn&apos;t allowed</h2>
      <ul>
        <li>Breaking the law or harming other people.</li>
        <li>Sending spam or misleading messages.</li>
        <li>Trying to break into, overload or disrupt the service.</li>
      </ul>
      <p>We may suspend or close accounts that do any of these.</p>
      <h2>Your content</h2>
      <p>
        Anything you add to messagepilot stays yours. You allow us to store and process it only to
        run the service for you.
      </p>
      <h2>The service</h2>
      <p>
        messagepilot is in early development. It&apos;s provided as is, and features may change,
        break or stop. As far as the law allows, we aren&apos;t liable for losses that come from
        using it.
      </p>
      <h2>Ending your account</h2>
      <p>
        You can stop using messagepilot at any time. To have your account deleted, email us. Our{" "}
        <Link href="/privacy">privacy policy</Link> explains how we handle your data.
      </p>
      <h2>Changes</h2>
      <p>If these terms change, we&apos;ll update this page and the date at the top.</p>
      <h2>Contact</h2>
      <p>
        <a href="mailto:usmankhalil8011@gmail.com">usmankhalil8011@gmail.com</a>
      </p>
    </>
  );
}
