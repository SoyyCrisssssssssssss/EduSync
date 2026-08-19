import React from "react";

function Select({
  id,
  label,
  icon,
  value,
  onChange,
  options = [],
  className = "",
  small = false,
  ariaLabel
}) {
  return (
    <div className="select-wrapper">
      {label && (
        <label htmlFor={id} className="block mb-1 font-semibold text-slate-200 inline-flex items-center">
          {icon && <span className="icon-wrapper mr-1">{icon}</span>}
          {label}
        </label>
      )}

      <select
        id={id}
        value={value}
        onChange={onChange}
        className={`custom-select ${small ? "custom-select-sm" : ""} ${className}`}
        aria-label={ariaLabel || label}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
