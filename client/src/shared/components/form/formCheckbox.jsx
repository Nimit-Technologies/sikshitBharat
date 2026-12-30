const FormCheckbox = ({ label, ...props }) => (
  <label className="flex items-start gap-2.5 py-2.5 text-sm leading-[1.45] text-student-ink desktop:py-0">
    <input type="checkbox" className="mb-[3px] ml-1 mr-[3px] mt-[3px] size-4" {...props} />
    <span>{label}</span>
  </label>
)

export default FormCheckbox
