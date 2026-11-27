import { useState } from 'react';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const { addToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    console.log({ name, email, message });
    addToast('Message sent! (demo only)', 'success');
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <section
      id="contact"
      className="bg-white px-4 py-20 dark:bg-neutral-950"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">

        <div>
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Contact
          </h2>

          <div className="mt-6 space-y-4 text-neutral-600 dark:text-neutral-400">
            <p>
              <span className="font-medium text-neutral-900 dark:text-white">
                Email:
              </span>
              <br />
              hello@frameforge.app
            </p>

            <p>
              <span className="font-medium text-neutral-900 dark:text-white">
                Social:
              </span>
              <br />
              @frameforge on GitHub
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
            >
              Name
            </label>

            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-accent dark:border-neutral-600 dark:bg-neutral-900 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
            >
              Email
            </label>

            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-accent dark:border-neutral-600 dark:bg-neutral-900 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
            >
              Message
            </label>

            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-accent dark:border-neutral-600 dark:bg-neutral-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Send
          </button>

        </form>
      </div>
    </section>
  );
}
