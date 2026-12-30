import { Badge, Panel } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, PillGroup } from '@/features/student/components/form'
import {
  classCodes,
  exams,
  incomeBands,
  passingYears,
  percentageProps,
  states,
} from '@/features/student/data/options'
import { getMinimumClass10 } from '@/features/student/lib/eligibility'

const ignoreChange = () => {}

// The eligibility questions. Shown again, read-only and with errors, when a student does not qualify.
const EligibilityFields = ({
  values,
  errors = {},
  onChange = ignoreChange,
  setValue,
  isReadOnly = false,
}) => {
  const passingYear = (
    <FieldGrid>
      <FormSelect
        name="passingYear"
        label="Class 12 passing year"
        options={passingYears}
        placeholder="Choose…"
        required={values.studentClass === 'Dropper'}
        value={values.passingYear}
        onChange={onChange}
        hint="Only 1 drop year is allowed."
        error={errors.passingYear}
      />
    </FieldGrid>
  )

  return (
    <fieldset disabled={isReadOnly} className="flex min-w-0 flex-col gap-[18px]">
      <PillGroup
        label="Your class (this academic year)"
        options={Object.keys(classCodes)}
        value={values.studentClass}
        onChange={(value) => setValue('studentClass', value)}
      />

      {isReadOnly ? (
        values.studentClass === 'Dropper' && passingYear
      ) : (
        <Panel title="Droppers only" tone="dashed" aside={<Badge>Hidden for Class 11 and 12</Badge>}>
          {passingYear}
        </Panel>
      )}

      <PillGroup
        label="Target exam"
        options={exams}
        value={values.exam}
        onChange={(value) => setValue('exam', value)}
        hint={
          !isReadOnly &&
          `Each exam has its own Class 10 minimum.${values.exam && ` ${values.exam} needs ${getMinimumClass10(values.exam)}%.`}`
        }
      />

      <FieldGrid>
        <FormInput
          name="class10"
          label="Class 10 percentage"
          {...percentageProps}
          inputMode="decimal"
          className="read-only:bg-white"
          value={values.class10}
          onChange={onChange}
          hint="Minimum 60%, or more for some exams."
          error={errors.class10}
        />

        <FormSelect
          name="income"
          label="Family income per year"
          options={incomeBands.map((band) => band.label)}
          placeholder="Choose…"
          required
          value={values.income}
          onChange={onChange}
          hint={!isReadOnly && 'Up to ₹3 lakh a year. You will upload proof later.'}
          error={errors.income}
        />
      </FieldGrid>

      {!isReadOnly && (
        <FormSelect
          name="state"
          label="Your state"
          options={states}
          placeholder="Choose…"
          required
          value={values.state}
          onChange={onChange}
          hint="We check there is an approved coaching institute for your exam near you."
        />
      )}
    </fieldset>
  )
}

export default EligibilityFields
