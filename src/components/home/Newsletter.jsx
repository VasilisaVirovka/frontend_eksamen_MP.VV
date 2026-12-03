
"use client";

import { useState } from "react";

const API_URL = "https://backend-eksamen-mp-vv.onrender.com";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/newsletters`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
        }),
      });

      const data = await response.json();

      if (response.status === 409) {
        setStatus("error");
        setMessage("This email address is already subscribed.");
        return;
      }

      if (!response.ok) {
        setStatus("error");
        setMessage(
          data.error?.message ||
            "Something went wrong. Please try again."
        );
        return;
      }

      setStatus("success");
      setMessage("Thank you! You are now subscribed.");
      setEmail("");

    } catch (error) {
      console.error("Newsletter signup failed:", error);

      setStatus("error");
      setMessage(
        "Unable to subscribe right now. Please try again later."
      );
    }
  }

  return (
    <section className="w-full bg-black px-5 py-8 text-white sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[390px] text-center md:max-w-[760px]">

        {/* Heading */}
        <h2 className="text-[15px] font-medium uppercase leading-tight tracking-wide md:text-[20px]">
          Want the latest night club news
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-[290px] text-[16px] font-medium leading-[1.5] md:mt-4 md:max-w-none md:text-[17px]">
          Subscribe to our newsletter
          <br className="md:hidden" />
          <span className="hidden md:inline"> </span>
          and never miss an{" "}
          <span className="text-[var(--color-primary)]">
            Event
          </span>
        </p>

        {/* Newsletter form */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col items-center gap-4 md:mx-auto md:mt-10 md:max-w-[650px] md:flex-row md:gap-6"
        >
          {/* Email input */}
          <label htmlFor="newsletter-email" className="sr-only">
            Enter Your Email
          </label>

          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            disabled={status === "loading"}
            className="w-full border-0 border-b border-white bg-transparent px-4 py-3 text-center text-[15px] font-medium text-white outline-none placeholder:text-white focus:border-[var(--color-primary)] disabled:opacity-50 md:flex-1 md:px-3 md:py-3 md:text-left md:text-[15px]"
          />

          {/* Subscribe button */}
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-[150px] border-y border-white bg-transparent px-4 py-3 text-[15px] font-medium uppercase text-white transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50 md:w-[150px] md:shrink-0 md:py-3 md:text-[15px]"
          >
            {status === "loading" ? "Sending..." : "Subscribe"}
          </button>
        </form>

        {/* Feedback */}
        {message && (
          <p
            role="status"
            aria-live="polite"
            className={`mt-4 text-sm ${
              status === "success"
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}

      </div>
    </section>
  );
}
