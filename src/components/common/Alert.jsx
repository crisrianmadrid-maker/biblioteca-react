import React, { useState, useEffect } from 'react';

const Alert = ({ message, type = 'success', onClose, autoClose = true, duration = 5000 }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (autoClose && onClose) {
      const timer = setTimeout(() => {
        setVisible(false);
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [autoClose, duration, onClose]);

  if (!visible || !message) return null;

  const icons = {
    success: 'bi-check-circle-fill',
    danger: 'bi-exclamation-triangle-fill',
    warning: 'bi-exclamation-triangle-fill',
    info: 'bi-info-circle-fill'
  };

  return (
    <div className={`alert alert-${type} alert-dismissible fade show shadow-sm`} role="alert">
      <i className={`bi ${icons[type] || 'bi-info-circle-fill'} me-2`}></i>
      {message}
      {onClose && (
        <button 
          type="button" 
          className="btn-close" 
          onClick={() => {
            setVisible(false);
            onClose();
          }}
        ></button>
      )}
    </div>
  );
};

export default Alert;
