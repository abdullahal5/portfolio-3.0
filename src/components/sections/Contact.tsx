"use client";

import { useActionState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check } from "lucide-react";

// Types
type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: {
    name?: string;
    email?: string;
    message?: string;
  };
};

type ContactFormData = {
  name: string;
  email: string;
  budget: string;
  message: string;
};

// Mock submit function - replace with your actual API call
async function submitContact(
  prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  // Validate
  const errors: ContactState["errors"] = {};
  if (!name || name.length < 2) {
    errors.name = "Name is required (min 2 characters)";
  }
  if (!email || !email.includes("@")) {
    errors.email = "Valid email is required";
  }
  if (!message || message.length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please fix the errors below",
      errors,
    };
  }

  // Here you would send to your API endpoint
  // const response = await fetch("/api/contact", { method: "POST", body: formData });
  // if (!response.ok) throw new Error("Failed to send message");

  return {
    status: "success",
    message: "Thanks! I'll get back to you within 24 hours.",
  };
}

const initial: ContactState = { status: "idle" };

// Field className
const field =
  "w-full rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-headline placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/50 transition-all";

export default function Contact() {
  const [state, action, pending] = useActionState(submitContact, initial);

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-28">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        04 — Contact
      </p>
      <h2 className="mt-4 font-display text-4xl text-headline md:text-5xl">
        Tell me about the system you need
      </h2>
      <p className="mt-4 text-muted">
        Dhaka-based, working GMT+6 with heavy overlap on EU and US-East. Replies
        within 24 hours.
      </p>

      <AnimatePresence mode="wait">
        {state.status === "success" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="mt-10 flex items-center gap-3 rounded-3xl border border-accent/40 bg-accent/[0.06] p-7 text-headline"
          >
            <Check className="h-5 w-5 text-accent" />
            {state.message || "Message sent successfully!"}
          </motion.div>
        ) : (
          <motion.form
            key="form"
            action={action}
            noValidate
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="mt-10 grid gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm text-muted">Name</span>
                <input
                  name="name"
                  maxLength={100}
                  className={field}
                  placeholder="Jane Doe"
                  defaultValue=""
                />
                {state.errors?.name && (
                  <span className="text-xs text-red-400">
                    {state.errors.name}
                  </span>
                )}
              </label>
              <label className="grid gap-2">
                <span className="text-sm text-muted">Email</span>
                <input
                  name="email"
                  type="email"
                  maxLength={255}
                  className={field}
                  placeholder="jane@company.com"
                  defaultValue=""
                />
                {state.errors?.email && (
                  <span className="text-xs text-red-400">
                    {state.errors.email}
                  </span>
                )}
              </label>
            </div>

            <label className="grid gap-2">
              <span className="text-sm text-muted">Budget</span>
              <select
                name="budget"
                defaultValue="1k-3k"
                className={`${field} appearance-none`}
              >
                <option value="<1k">Under $1,000</option>
                <option value="1k-3k">$1,000 – $3,000</option>
                <option value="3k-10k">$3,000 – $10,000</option>
                <option value="10k+">$10,000+</option>
              </select>
            </label>

            <label className="grid gap-2">
              <span className="text-sm text-muted">Project</span>
              <textarea
                name="message"
                rows={5}
                maxLength={2000}
                className={`${field} resize-y`}
                placeholder="APIs, data model, deadlines, integrations…"
                defaultValue=""
              />
              {state.errors?.message && (
                <span className="text-xs text-red-400">
                  {state.errors.message}
                </span>
              )}
            </label>

            {state.message && state.status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-400"
              >
                {state.message}
              </motion.p>
            )}

            <motion.button
              type="submit"
              disabled={pending}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 font-medium text-black transition-all hover:shadow-[0_0_32px_rgba(199,234,154,0.35)] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {pending ? (
                <>
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <Send className="h-4 w-4" />
                </>
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}
