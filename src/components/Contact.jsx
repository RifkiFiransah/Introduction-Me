import React, { useState } from "react";
import SectionHead from "./SectionHead";
import SocialLinks from "./SocialLinks";

const email = "muhammadrifkifiransah@gmail.com";

export default function Contact() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = name;
    const body = `Name: ${name}\nEmail: ${from}\n\n${message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the message ready to send.");
  };

  return (
    <section id="contact" className="border-b border-ink/15">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <SectionHead index="05" title="Contact">
          One address, no forms hidden behind a chat widget.
        </SectionHead>

        <div className="mt-10 grid gap-12 md:mt-14 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="font-display text-2xl leading-snug md:text-3xl">
              Have a project, a role, or a question? Send a note.
            </p>
            <a
              href={`mailto:${email}`}
              className="link mt-6 inline-block break-words text-base"
            >
              {email}
            </a>

            <div className="mt-10 border-t border-ink/15 pt-5">
              <p className="text-sm text-ink/70">Elsewhere</p>
              <SocialLinks className="mt-3" />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-7"
            aria-labelledby="contact-form-title"
          >
            <h3 id="contact-form-title" className="text-sm font-semibold text-ink/70">
              Write a message
            </h3>

            <div className="mt-6 space-y-7">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  className="field mt-1"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  required
                  className="field mt-1"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="What are you building, and what do you need?"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                  className="field mt-1 resize-y"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="submit" className="btn-solid">
                Send message
              </button>
              <p role="status" aria-live="polite" className="text-sm text-ink/70">
                {status}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
