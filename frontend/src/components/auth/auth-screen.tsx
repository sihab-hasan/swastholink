"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-provider";
import { Icon } from "@/components/ui/icon";

type AuthMode = "login" | "register" | "forgot-password";

const copy: Record<AuthMode, { kicker: string; title: string; body: string; button: string }> = {
  login: {
    kicker: "Welcome back",
    title: "Sign in to SwasthoLink",
    body: "Access your medical records, upcoming visits, and personalized care plan.",
    button: "Sign in to portal",
  },
  register: {
    kicker: "Get started",
    title: "Create your health hub",
    body: "Bring your records, prescriptions, and care team together in one place.",
    button: "Create account",
  },
  "forgot-password": {
    kicker: "Account recovery",
    title: "Reset your password",
    body: "Enter the email associated with your account and we’ll send recovery instructions.",
    button: "Send reset link",
  },
};

export function AuthScreen({ mode }: { mode: AuthMode }) {
  const [complete, setComplete] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const content = copy[mode];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === "forgot-password") setComplete(true);
    else router.push("/dashboard");
  }

  return (
    <main className="auth-page">
      <section className="auth-story">
        <BrandLogo href="/" light />
        <div className="auth-story__main">
          <span className="auth-story__spark">
            <Icon name="heart-pulse" size={24} />
          </span>
          <p className="section-kicker section-kicker--light">Your health, connected</p>
          <h2>
            Feel more at home in your <em>health journey.</em>
          </h2>
          <p>One calm, secure place for the details that matter — and the people who support your care.</p>
          <div className="auth-story__quote">
            <Icon name="heart" size={18} />
            <span>“It feels good to have everything in one place.”</span>
          </div>
        </div>
        <div className="auth-story__footer">
          <Icon name="shield" size={16} /> Your information belongs to you.
        </div>
        <span className="auth-ornament auth-ornament--one" />
        <span className="auth-ornament auth-ornament--two" />
      </section>

      <section className="auth-form-side">
        <div className="auth-top-actions">
          <ThemeToggle />
          <Link className="auth-home-link" href="/">
            <Icon name="arrow-right" size={15} /> Back to home
          </Link>
        </div>
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand">
            <BrandLogo href="/" />
          </div>
          <span className="section-kicker">{content.kicker}</span>
          <h1>{content.title}</h1>
          <p className="auth-form-intro">{content.body}</p>
          {complete ? (
            <div className="form-success auth-success">
              <span className="form-success__icon">
                <Icon name="circle-check" size={26} />
              </span>
              <h2>Check your inbox</h2>
              <p>If an account exists for that email address, password reset instructions are on the way.</p>
              <Link className="button button--primary" href="/login">
                Back to sign in <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleSubmit}>
              {mode === "register" && (
                <label className="form-field">
                  <span>Full name</span>
                  <input required name="name" autoComplete="name" placeholder="e.g. Amara Morgan" />
                </label>
              )}
              <label className="form-field">
                <span>Email address</span>
                <input required name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
              {mode !== "forgot-password" && (
                <div className="form-field">
                  <div className="form-field__label-row">
                    <label htmlFor="auth-password">Password</label>
                    {mode === "login" && (
                      <Link className="forgot-link" href="/forgot-password">
                        Forgot password?
                      </Link>
                    )}
                  </div>
                  <div className="input-with-action">
                    <input
                      id="auth-password"
                      required
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={mode === "login" ? "current-password" : "new-password"}
                      minLength={8}
                      placeholder="At least 8 characters"
                    />
                    <button
                      type="button"
                      className="input-action-btn"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((visible) => !visible)}
                    >
                      <Icon name={showPassword ? "eye-off" : "eye"} size={17} />
                    </button>
                  </div>
                </div>
              )}
              {mode === "register" && (
                <label className="auth-consent">
                  <input type="checkbox" required />
                  <span>
                    I agree to the <Link href="/faq">terms of use</Link> and acknowledge this portal uses sample health data.
                  </span>
                </label>
              )}
              {mode === "login" && (
                <label className="auth-consent">
                  <input type="checkbox" />
                  <span>Keep me signed in on this device</span>
                </label>
              )}
              <button className="button button--primary auth-submit" type="submit">
                {content.button} <Icon name="arrow-right" size={17} />
              </button>
              <p className="auth-demo-note">
                <Icon name="lock" size={14} /> Preview mode — no personal data is transmitted or stored.
              </p>
            </form>
          )}
          {!complete && (
            <div className="auth-switch">
              {mode === "login" ? (
                <>
                  New to SwasthoLink? <Link href="/register">Create an account</Link>
                </>
              ) : mode === "register" ? (
                <>
                  Already have an account? <Link href="/login">Sign in</Link>
                </>
              ) : (
                <>
                  Remembered your password? <Link href="/login">Back to sign in</Link>
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
