import { useState } from 'react'
import { Button, SmallText } from '@/shared/components/common'
import { Badge, Panel } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FormSelect } from '@/features/student/components/form'
import { getBatchDetails } from '@/features/student/application/lib/application'
import { formatPaise } from '@/features/student/lib/format'

const BatchOption = ({ batch, isSelected, onSelect }) => (
  <label
    className={`flex cursor-pointer flex-wrap items-center justify-between gap-x-3 gap-y-1.5 rounded-lg border px-3.5 py-3 text-sm ${
      isSelected ? 'border-student-blue bg-student-tint-soft' : 'border-student-line bg-white'
    }`}
  >
    <span className="flex w-full items-center gap-2.5 sm:w-auto">
      <input
        type="radio"
        name="batch"
        required
        value={batch.id}
        checked={isSelected}
        onChange={onSelect}
        className="mb-0 ml-[5px] mr-[3px] mt-[3px]"
      />
      {getBatchDetails(batch)} · {formatPaise(batch.fee)}
    </span>
    <span className="ml-8 sm:ml-0">
      <Badge tone="info">{batch.seatsLeft} seats left</Badge>
    </span>
  </label>
)

// Search the approved institutes, then choose a course and a batch.
const InstitutePicker = ({ institutes, exam, state, courseId, batchId, onCourseChange, onBatchChange }) => {
  const [search, setSearch] = useState('')

  const matches = institutes.filter(({ name, address }) =>
    `${name} ${address.city}`.toLowerCase().includes(search.trim().toLowerCase()),
  )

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

      {matches.map(({ id, name, address, courses }) => {
        const course = courses.find((item) => item.id === courseId)

        return (
          <Panel key={id} title={`${name}, ${address.city}`} aside={<Badge tone="success">Approved</Badge>}>
            <FormSelect
              id={`course-${id}`}
              name="courseId"
              label="Course"
              placeholder="Choose…"
              options={courses.map((item) => ({
                value: item.id,
                label: `${item.exam} ${item.name} · ${item.durationMonths} months`,
              }))}
              value={course?.id ?? ''}
              onChange={(event) => onCourseChange(event.target.value)}
            />

            {course && (
              <fieldset className="flex min-w-0 flex-col gap-2">
                <legend className="mb-2 text-[13px] font-semibold text-student-label">Batch</legend>
                {course.batches.map((batch) => (
                  <BatchOption
                    key={batch.id}
                    batch={batch}
                    isSelected={batch.id === batchId}
                    onSelect={() => onBatchChange(batch.id)}
                  />
                ))}
              </fieldset>
            )}

            <SmallText>A seat is not held for you until you’re funded and enrolled.</SmallText>
          </Panel>
        )
      })}

      {matches.length === 0 && <SmallText>No approved institute matches your search.</SmallText>}

      <p className="text-sm leading-normal text-student-muted">
        Can’t find your institute?{' '}
        <Button to="/student/request-institute" variant="link" className="min-h-0 text-sm font-normal">
          Request it
        </Button>
      </p>
    </>
  )
}

export default InstitutePicker
