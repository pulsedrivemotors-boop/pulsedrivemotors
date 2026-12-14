import { AlertCircle } from "lucide-react";

export default function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div role="alert" className="flex items-start gap-3 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3">
      <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
      <p className="text-red-300 text-sm">{message}</p>
    </div>
  );
}
