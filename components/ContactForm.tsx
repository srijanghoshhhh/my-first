"use client";
import React, { useState } from "react";
import { MoveRight, Loader2, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const newErrors: Record<string, string> = {};
    if (!data.firstName) newErrors.firstName = "Name is required";
    if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email as string)) {
      newErrors.email = "A valid email is required";
    }
    if (!data.message) newErrors.message = "Please enter a message";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center animate-in fade-in zoom-in duration-500">
        <CheckCircle2 className="text-green-500 w-16 h-16 mb-4" />
        <h3 className="text-2xl font-bold text-gray-900">Message Sent!</h3>
        <p className="text-gray-500">We'll be in touch soon.</p>
        <button onClick={() => setIsSuccess(false)} className="mt-6 text-blue-600 font-bold hover:underline text-sm">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className={`border-b-2 py-2 ${errors.firstName ? 'border-red-500' : 'border-gray-200 focus-within:border-blue-500'}`}>
        <input name="firstName" type="text" placeholder="First Name" className="w-full outline-none bg-transparent" />
      </div>
      <div className="border-b-2 border-gray-200 focus-within:border-blue-500 py-2">
        <input name="phone" type="text" placeholder="Phone No." className="w-full outline-none bg-transparent" />
      </div>
      <div className={`md:col-span-2 border-b-2 py-2 ${errors.email ? 'border-red-500' : 'border-gray-200 focus-within:border-blue-500'}`}>
        <input name="email" type="email" placeholder="Email" className="w-full outline-none bg-transparent" />
      </div>
      <div className={`md:col-span-2 border-b-2 py-2 ${errors.message ? 'border-red-500' : 'border-gray-200 focus-within:border-blue-500'}`}>
        <textarea name="message" placeholder="How can we help?" rows={3} className="w-full outline-none bg-transparent resize-none" />
      </div>
      <button disabled={isSubmitting} type="submit" className="md:col-span-2 bg-blue-700 text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-blue-800 transition-all disabled:opacity-50">
        {isSubmitting ? <Loader2 className="animate-spin" /> : <>SEND MESSAGE <MoveRight size={18} /></>}
      </button>
    </form>
  );
}