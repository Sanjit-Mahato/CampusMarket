import { useApp } from '../lib/store';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export default function ToastContainer() {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2.5 max-w-md pointer-events-none">
      {toasts.map((toast) => {
        const config = {
          success: {
            bg: '#FFFFFF',
            border: '#D3E2D8',
            text: '#1A1817',
            icon: <CheckCircle2 size={16} className="text-[#2F4538] shrink-0" />,
            badge: 'bg-[#EDF3EF] text-[#2F4538]',
          },
          error: {
            bg: '#FFFFFF',
            border: '#EED0C8',
            text: '#1A1817',
            icon: <AlertCircle size={16} className="text-[#C25741] shrink-0" />,
            badge: 'bg-[#F8ECE8] text-[#C25741]',
          },
          info: {
            bg: '#FFFFFF',
            border: '#E0D8CC',
            text: '#1A1817',
            icon: <Info size={16} className="text-[#1A1817] shrink-0" />,
            badge: 'bg-[#F3EDE2] text-[#1A1817]',
          },
        };
        const c = config[toast.type] || config.info;

        return (
          <div
            key={toast.id}
            className="toast-enter pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-2xl shadow-xl border"
            style={{
              backgroundColor: c.bg,
              borderColor: c.border,
            }}
          >
            <div className={`p-1.5 rounded-full ${c.badge}`}>
              {c.icon}
            </div>
            <p className="text-xs font-semibold tracking-wide text-[#1A1817]">
              {toast.message}
            </p>
          </div>
        );
      })}
    </div>
  );
}
