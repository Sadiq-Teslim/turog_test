import * as React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
  metadata?: React.ReactNode | false;
  footer?: React.ReactNode;
  bodyClassName?: string;
}

/**
 * A generic, reusable Modal component.
 * It handles its own visibility based on the 'isOpen' prop and provides a
 * styled container and a close button.
 */
export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, metadata, footer, bodyClassName }) => {
  if (!isOpen) {
    return null;
  }

  // Handle clicks on the backdrop to close the modal
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop with blur effect */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-slate-900/60"
        onClick={handleBackdropClick}>
        {/* Modal Content */}
        <div className="relative bg-slate-900/90 rounded-xl shadow-2xl shadow-purple-500/10 w-full max-w-3xl mx-4 transform transition-all duration-300 ease-out scale-100 opacity-100 border border-slate-700">
          {/* Decorative Elements */}
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-r from-purple-500 to-blue-500 opacity-10 rounded-full blur-xl"></div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-r from-emerald-500 to-blue-500 opacity-10 rounded-full blur-xl"></div>

          {/* Modal Header */}
          <div className="relative px-8 py-6 border-b border-slate-700/50">
            <div className="flex items-center justify-between">
              <div className="pr-8">
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 leading-tight">
                  {title}
                </h2>
                {metadata !== false && (
                  <div className="mt-1 flex items-center text-sm text-slate-400 gap-2">
                    {metadata ?? (
                      <>
                        <span>Nigerian Content</span>
                        <span className="text-slate-600">•</span>
                        <span>
                          {new Date().toLocaleDateString('en-NG', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
              <button
                type="button"
                aria-label="Close modal"
                title="Close modal"
                className="group p-2 rounded-full hover:bg-slate-800 transition-colors duration-200"
                onClick={onClose}>
                <svg
                  className="w-6 h-6 text-slate-500 group-hover:text-slate-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12">
                  </path>
                </svg>
              </button>
            </div>
          </div>

          {/* Modal Body with elegant typography */}
          <div className="relative px-8 py-6">
            <div className={bodyClassName ?? 'prose prose-invert prose-lg max-w-none prose-headings:text-slate-200 prose-p:text-slate-300'}>
              {children}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="relative px-8 py-4 bg-slate-800/50 rounded-b-xl border-t border-slate-700/50">
            {footer ?? (
              <div className="flex justify-end space-x-3">
                <button
                  onClick={onClose}
                  className="inline-flex items-center px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg shadow-sm text-sm font-medium text-slate-200 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-purple-500 transition-colors duration-200">
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
