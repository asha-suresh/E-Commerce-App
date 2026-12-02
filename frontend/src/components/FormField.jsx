import { useState } from 'react';

export default function FormField({ label, error, type = 'text', id, ...inputProps }) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  return (
    <div className={`field ${error ? 'field-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input id={id} type={isPassword && show ? 'text' : type} aria-invalid={Boolean(error)} {...inputProps} />
        {isPassword && (
          <button type="button" className="toggle-visibility" onClick={() => setShow((s) => !s)}>
            {show ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}
