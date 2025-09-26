"use client";
import { useActionState } from "react";
import { ContactMessage } from "@/lib/action";

const ContactForm = () => {
  const [state, formAction] = useActionState(ContactMessage, null);
  return (
    <div className="bg-white p-8 rounded-sm shadow-sm">
      {state?.message ? (
        <div className="mb-4 p-4 text-sm text-gray-800 rounded-lg bg-green-50 dark:text-green-400">
          <div className="text-green-500 text-sm rounded-lg font-medium">
            {state.message}
          </div>
        </div>
      ) : null}
      <form action={formAction}>
        <div className="grid md:grid-cols-2 gap-7 mt-6">
          <div>
            <input
              type="text"
              name="name"
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light"
              placeholder="Name*"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.name}</p>
            </div>
          </div>
          <div>
            <input
              type="text"
              name="email"
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light"
              placeholder="john@gmail.com"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.email}</p>
            </div>
          </div>
          <div className="md:col-span-2">
            <input
              type="text"
              name="subject"
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light"
              placeholder="Subject*"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.subject}
              </p>
            </div>
          </div>
          <div className="md:col-span-2">
            <textarea
              name="message"
              rows={5}
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light"
              placeholder="Your Message*"
            ></textarea>

            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.message}
              </p>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="px-10 text-center py-4 font-semibold text-white w-full hover:bg-orange-500 bg-orange-400 cursor-pointer"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
