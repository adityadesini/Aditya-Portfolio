"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("The form is ready, but message delivery has not been connected yet. Your message was not sent.");
  }

  return (
    <form id="contact-form" onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-7">
      <p className="mb-6 text-sm text-white/55">Leave a note</p>
      <div className="grid gap-5">
        <label className="grid gap-2 text-xs text-white/55">
          Name
          <input name="name" autoComplete="name" required className="rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#d6ff63]/60" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-xs text-white/55">
          Email
          <input name="email" type="email" autoComplete="email" required className="rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#d6ff63]/60" placeholder="you@example.com" />
        </label>
        <label className="grid gap-2 text-xs text-white/55">
          Message
          <textarea name="message" required rows={4} className="resize-y rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#d6ff63]/60" placeholder="What would you like to discuss?" />
        </label>
        <button type="submit" className="w-fit rounded-full border border-[#d6ff63]/35 px-5 py-3 text-sm text-[#d6ff63] transition hover:bg-[#d6ff63] hover:text-[#090a0d]">Preview contact form</button>
      </div>
      <p aria-live="polite" className="mt-4 min-h-5 text-xs leading-5 text-white/50">{notice}</p>
    </form>
  );
}
