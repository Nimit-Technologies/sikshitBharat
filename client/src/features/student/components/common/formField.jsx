const FormField = ({ label, htmlFor, required = false, error, hint, children, className = '' }) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-[#20242D]">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      {children}

      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}

      {!error && hint && <p className="mt-1.5 text-xs text-gray-500">{hint}</p>}
    </div>
  )
}

export default FormField
