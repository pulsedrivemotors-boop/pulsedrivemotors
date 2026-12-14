"use client";

import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import FormError from "@/components/FormError";
import { submitLead } from "@/lib/submitLead";

const inputClass =
  "w-full bg-black border border-white/20 text-white rounded-lg px-3 py-2.5 text-sm focus:border-lime-500 focus:outline-none";

export default function CarRequestForm({ category }: { category: string }) {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const err = await submitLead("carrequest", { ...form, category });
    setLoading(false);
    if (err) setError(err);
    else setSubmitted(true);
  };

  if (submitted) {
    return (
      <div role="status" className="flex items-center gap-3 text-white">
        <CheckCircle size={24} className="text-lime-400 flex-shrink-0" />
        Thanks! We have your request and will contact you about a matching vehicle.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-gray-400 text-xs mb-1.5 block">Name *</span>
          <input required type="text" autoComplete="name" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
        </label>
        <label className="block">
          <span className="text-gray-400 text-xs mb-1.5 block">Phone *</span>
          <input required type="tel" autoComplete="tel" value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
        </label>
      </div>
      <label className="block">
        <span className="text-gray-400 text-xs mb-1.5 block">What are you looking for?</span>
        <textarea rows={3} placeholder="Make, model, budget, must-have features" value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} />
      </label>
      <FormError message={error} />
      <button type="submit" disabled={loading}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-lime-500 hover:bg-lime-400 disabled:opacity-60 disabled:cursor-not-allowed text-black font-bold px-8 py-3 rounded-xl transition-colors">
        {loading ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : "Send Request"}
      </button>
    </form>
  );
}
