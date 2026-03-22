function Input({ label, id, as = 'input', className = '', ...props }) {
  const Component = as;

  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <Component id={id} className={`field-control ${className}`.trim()} {...props} />
    </label>
  );
}

export default Input;
