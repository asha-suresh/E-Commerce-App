export default function Field({ label, error, hint, as = 'input', id, children, ...props }) {
  const Tag = as;
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      {label && <label htmlFor={id}>{label}</label>}
      {children ?? <Tag id={id} aria-invalid={Boolean(error)} {...props} />}
      {error ? <span className="field-error">{error}</span> : hint && <span className="field-hint">{hint}</span>}
    </div>
  );
}
