import { createContext, useCallback, useContext, useMemo, useState } from "react";

const ToastContext = createContext(null);

// Use inside any component:  const toast = useToast();  toast.success("Saved!");
export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (type, message) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, type, message }]);
      setTimeout(() => removeToast(id), 3500); // auto-hide after 3.5 seconds
    },
    [removeToast]
  );

  const toast = useMemo(
    () => ({
      success: (message) => addToast("success", message),
      error: (message) => addToast("error", message),
    }),
    [addToast]
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}

      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            <span>{t.type === "success" ? "✅" : "⚠️"}</span>
            <p>{t.message}</p>
            <button onClick={() => removeToast(t.id)} aria-label="Close">
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};