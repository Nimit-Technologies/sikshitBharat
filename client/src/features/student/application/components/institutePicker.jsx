import { useState } from 'react'
import { Button, SmallText } from '@/shared/components/common'
import { Badge, Panel } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FormSelect } from '@/features/student/components/form'
import { institute } from '@/features/student/data/sampleStudent'

// Search the approved institutes, then choose a course and a batch.
const InstitutePicker = ({ exam, state, courseId, batch, onCourseChange, onBatchChange }) => {
  const [search, setSearch] = useState('')

  const isMatch =
    institute.state === state &&
    `${institute.name} ${institute.city}`.toLowerCase().includes(search.trim().toLowerCase())

  const courseOptions = institute.courses.map(({ id, name, offer }) => ({
    value: id,
    label: `${exam} ${name} · ${offer}`,
  }))

  return (
    <>
      <FormInput
        name="instituteSearch"
        label="Search institute"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        hint={`Showing approved ${exam} institutes in ${state}.`}
      />

      {isMatch ? (
        <Panel title={`${institute.name}, ${institute.city}`} aside={<Badge tone="success">Approved</Badge>}>
          <FormSelect
            name="courseId"
            label="Course"
            required
            placeholder="Choose…"
            options={courseOptions}
            value={courseId}
            onChange={(event) => onCourseChange(event.target.value)}
          />

          <fieldset className="flex min-w-0 flex-col gap-2">
            <legend className="mb-2 text-[13px] font-semibold text-student-label">Batch</legend>

            {institute.batches.map(({ label, seats }) => (
              <label
                key={label}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-sm ${
                  batch === label
                    ? 'border-student-blue bg-student-tint-soft'
                    : 'border-student-line bg-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="batch"
                    required
                    value={label}
                    checked={batch === label}
                    onChange={() => onBatchChange(label)}
                    className="mb-0 ml-[5px] mr-[3px] mt-[3px]"
                  />
                  {label}
                </span>
                <Badge tone="info">{seats}</Badge>
              </label>
            ))}
          </fieldset>

          <SmallText>A seat is not held for you until you’re funded and enrolled.</SmallText>
        </Panel>
      ) : (
        <SmallText>No approved institute matches your search.</SmallText>
      )}

      <p className="text-sm leading-normal text-student-muted">
        Can’t find your institute?{' '}
        <Button to="/student/request-institute" variant="link" className="text-sm font-normal">
          Request it
        </Button>
      </p>
    </>
  )
}

export default InstitutePicker
