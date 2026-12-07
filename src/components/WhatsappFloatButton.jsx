function WhatsAppLogoIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.01 2.667C8.647 2.667 2.667 8.63 2.667 15.973c0 2.347.614 4.64 1.78 6.662L2.56 29.333l6.875-1.802a13.3 13.3 0 0 0 6.575 1.675h.006c7.36 0 13.318-5.963 13.318-13.306 0-3.557-1.387-6.901-3.906-9.418a13.24 13.24 0 0 0-9.474-3.817Zm7.826 18.887c-.327.92-1.923 1.763-2.646 1.869-.678.1-1.536.142-2.478-.156-.57-.181-1.304-.423-2.245-.827-3.95-1.703-6.53-5.676-6.727-5.94-.197-.263-1.608-2.137-1.608-4.077 0-1.94 1.018-2.893 1.38-3.288.36-.394.788-.493 1.05-.493.263 0 .526.002.756.013.242.012.567-.092.887.676.328.788 1.116 2.714 1.214 2.911.098.197.164.427.033.689-.13.263-.197.427-.394.657-.197.23-.414.514-.591.69-.197.197-.402.411-.173.805.23.394 1.022 1.682 2.193 2.723 1.506 1.34 2.775 1.756 3.169 1.953.394.197.624.164.854-.099.23-.262.985-1.148 1.248-1.542.262-.394.525-.328.887-.197.361.131 2.297 1.082 2.691 1.279.394.197.657.295.755.46.098.164.098.952-.23 1.872Z" />
    </svg>
  );
}

export function WhatsappFloatButton({ href, label = 'WhatsApp' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp a Restaurant Fung Hua"
      className="group fixed bottom-6 right-6 z-30 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1FA855] text-white border border-aged-gold/50 shadow-xl shadow-black/35 transition-all duration-300 hover:bg-[#19934A] hover:-translate-y-1 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aged-gold motion-safe:animate-[wa-float_3.6s_ease-in-out_infinite]"
    >
      <style>{`
        @keyframes wa-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes wa-ping-soft {
          0% { transform: scale(1); opacity: 0.45; }
          75%, 100% { transform: scale(1.45); opacity: 0; }
        }
      `}</style>

      <span className="relative flex items-center justify-center shrink-0">
        <span
          className="pointer-events-none absolute inset-0 rounded-full bg-white/40 motion-safe:animate-[wa-ping-soft_2.6s_cubic-bezier(0,0,0.2,1)_infinite]"
          aria-hidden="true"
        />
        <WhatsAppLogoIcon className="relative w-5 h-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
      </span>

      <span className="text-xs font-semibold tracking-wide hidden sm:inline">
        {label}
      </span>
    </a>
  );
}