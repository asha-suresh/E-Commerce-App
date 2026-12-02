import Icon from './Icon';

export default function QuantityStepper({ value, onChange, disabled, min = 1, max = 99, title }) {
  return (
    <div className={`stepper ${disabled ? 'disabled' : ''}`} title={title}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={disabled || value <= min} aria-label="Decrease quantity"><Icon name="minus" size={16} /></button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} disabled={disabled || value >= max} aria-label="Increase quantity"><Icon name="plus" size={16} /></button>
    </div>
  );
}
