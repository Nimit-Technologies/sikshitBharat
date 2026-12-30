// Label, hint and error around a single control.
const FormField = ({ label, htmlFor, hint, error, children }) => (
  <div className="flex min-w-0 flex-col gap-1.5">
    {label && (
      <label htmlFor={htmlFor} className="text-[13px] font-semibold text-student-label">
        {label}
      </label>
    )}

    {children}

    {error ? (
      <p id={`${htmlFor}-note`} className="text-[13px] text-red-700">
        {error}
      </p>
    ) : (
      hint && (
        <p id={`${htmlFor}-note`} className="text-[13px] leading-[1.45] text-student-muted">
          {hint}
        </p>
      )
    )}
  </div>
)

export default FormField
