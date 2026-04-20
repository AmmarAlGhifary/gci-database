import { ReactNode } from 'react';

interface ConfirmDialogProps {
  title: string;
  message: string | ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'info';
  onConfirm: () => void;
  onCancel: () => void;
}

const variantStyles = {
  danger: {
    border: 'border-gci-danger',
    titleColor: 'text-gci-danger',
    confirmBtn: 'border-gci-danger text-gci-danger hover:bg-gci-danger hover:text-white',
    icon: '⛔',
  },
  warning: {
    border: 'border-gci-status-monitored',
    titleColor: 'text-gci-status-monitored',
    confirmBtn: 'border-gci-status-monitored text-gci-status-monitored hover:bg-gci-status-monitored hover:text-gci-main',
    icon: '⚠',
  },
  info: {
    border: 'border-gci-accent',
    titleColor: 'text-gci-accent',
    confirmBtn: 'border-gci-accent text-gci-accent hover:bg-gci-accent hover:text-gci-main',
    icon: 'ℹ',
  },
};

export default function ConfirmDialog({
  title,
  message,
  confirmLabel = 'CONFIRM',
  cancelLabel = 'ABORT',
  variant = 'danger',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const styles = variantStyles[variant];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4">
      <div className={`bg-gci-panel border ${styles.border} w-full max-w-md shadow-2xl`}>
        <div className={`border-b ${styles.border} px-6 py-4 flex items-center space-x-3`}>
          <span className="text-xl">{styles.icon}</span>
          <h3 className={`uppercase font-bold tracking-widest text-sm ${styles.titleColor}`}>
            {title}
          </h3>
        </div>

        <div className="px-6 py-5">
          <div className="text-gci-textMain text-sm leading-relaxed font-mono">
            {message}
          </div>
        </div>

        <div className="border-t border-gci-border px-6 py-4 flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="border border-gci-border text-gci-textMuted px-5 py-2 uppercase font-bold tracking-widest text-xs hover:border-gci-textMuted hover:text-gci-textMain transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className={`border px-5 py-2 uppercase font-bold tracking-widest text-xs transition-colors ${styles.confirmBtn}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
