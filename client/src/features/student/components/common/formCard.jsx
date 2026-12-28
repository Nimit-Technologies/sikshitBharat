const FormCard = ({ title, description, children, className = '', headerAction }) => {
  return (
    <div
      className={`w-full rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-7 lg:p-8 ${className}`}
    >
      {(title || description || headerAction) && (
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="text-lg font-semibold text-[#20242D] sm:text-xl">{title}</h2>}

            {description && <p className="mt-1.5 text-sm leading-6 text-[#697386]">{description}</p>}
          </div>

          {headerAction}
        </div>
      )}

      {children}
    </div>
  )
}

export default FormCard
