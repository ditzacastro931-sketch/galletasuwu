interface CartToastProps {
  visible: boolean;
  title: string;
  description: string;
}

export function CartToast({ visible, title, description }: CartToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-24 right-6 z-50 transition-all duration-300 pointer-events-none ${
        visible
          ? 'translate-y-0 opacity-100'
          : '-translate-y-[120%] opacity-0'
      }`}
    >
      <div className="bg-primary text-on-primary px-5 py-3.5 rounded-xl shadow-xl flex items-center gap-3">
        <span className="material-symbols-outlined material-symbols-filled text-secondary-container">
          check_circle
        </span>
        <div>
          <p className="text-[12px] leading-[16px] tracking-[0.04em] font-bold">
            {title}
          </p>
          <p className="text-[13px] leading-[20px] text-on-primary-container">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
