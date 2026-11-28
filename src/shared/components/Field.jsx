import { cloneElement, isValidElement, useId } from 'react';

function Field({
  label,
  hint,
  error,
  children,
  className = '',
  required = false,
  id,
  ...wrapperProps
}) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const control = isValidElement(children)
    ? cloneElement(children, {
        id: fieldId,
        'aria-describedby': describedBy,
        'aria-invalid': Boolean(error),
        required: children.props.required ?? required,
      })
    : children;

  return (
    <div className={`ui-field ${className}`.trim()} {...wrapperProps}>
      <label className="ui-field__label" htmlFor={fieldId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {control}
      {hint && <p className="ui-field__hint" id={hintId}>{hint}</p>}
      {error && <p className="ui-field__error" id={errorId} role="alert">{error}</p>}
    </div>
  );
}

export default Field;
