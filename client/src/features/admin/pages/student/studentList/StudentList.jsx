import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/ui/button'
import SearchInput from '@/features/admin/components/list/SearchInput'
import FilterBar from '@/features/admin/components/list/FilterBar'
import Pagination from '@/features/admin/components/list/Pagination'
import { useListControls } from '@/features/admin/hooks/useListControls'
import { uniqueOptions } from '@/features/admin/lib/listUtils'
import { exportCsv } from '@/features/admin/lib/exportCsv'
import StatusChange from '@/features/admin/components/status/StatusChange'
import {
  STUDENT_STATUSES,
  STUDENT_TYPES,
  TARGET_EXAMS,
  dummyStudents,
  getStudentFullName,
} from '@/features/admin/data/student/dummyStudents'

const PAGE_SIZE = 10
const profilePath = (id) => `/admin-dashboard/students/${id}`

const getSearchText = (s) => `${getStudentFullName(s)} ${s.mobile} ${s.alternateMobile} ${s.applicationId}`

const getState = (s) => s.address.state
const getDistrict = (s) => s.address.district

const FILTERS = [
  { key: 'status', label: 'Status', options: STUDENT_STATUSES },
  {
    key: 'academicYear',
    label: 'Academic year',
    options: uniqueOptions(dummyStudents, (s) => s.academicYear),
  },
  { key: 'exam', label: 'Target exam', options: TARGET_EXAMS },
  { key: 'studentType', label: 'Student type', options: STUDENT_TYPES },
  { key: 'state', label: 'State', options: uniqueOptions(dummyStudents, getState), getValue: getState },
  {
    key: 'district',
    label: 'District',
    options: uniqueOptions(dummyStudents, getDistrict),
    getValue: getDistrict,
    dependsOn: 'state',
  },
  {
    key: 'institute',
    label: 'Institute',
    options: uniqueOptions(dummyStudents, (s) => s.institute),
    span: 3,
  },
  {
    key: 'flagged',
    label: 'Flagged',
    options: [
      { value: 'yes', label: 'Flagged' },
      { value: 'no', label: 'Not flagged' },
    ],
    getValue: (s) => (s.flagged ? 'yes' : 'no'),
    span: 3,
  },
]

const EXPORT_COLUMNS = [
  { header: 'Application ID', value: (s) => s.applicationId },
  { header: 'Student name', value: getStudentFullName },
  { header: 'Mobile', value: (s) => s.mobile },
  { header: 'Target exam', value: (s) => s.exam },
  { header: 'Student type', value: (s) => s.studentType },
  { header: 'Academic year', value: (s) => s.academicYear },
  { header: 'Institute', value: (s) => s.institute },
  { header: 'District', value: getDistrict },
  { header: 'State', value: getState },
  { header: 'Status', value: (s) => s.status },
  { header: 'Flagged', value: (s) => (s.flagged ? 'Yes' : 'No') },
]

const ViewButton = ({ id }) => (
  <Button variant="outline" size="lg" asChild>
    <Link to={profilePath(id)}>View</Link>
  </Button>
)

// Admin: all students, with search, filters, export and pagination.
const StudentList = () => {
  // Status changed from the popup, by student id. Kept on screen until the API is connected.
  const [changedStatus, setChangedStatus] = useState({})
  const students = useMemo(
    () => dummyStudents.map((s) => (changedStatus[s.id] ? { ...s, status: changedStatus[s.id] } : s)),
    [changedStatus],
  )
  const list = useListControls(students, { filters: FILTERS, getSearchText, pageSize: PAGE_SIZE })

  // TODO: call the update-status API here (status, remark) once the server has it.
  const handleStatusChange = (id) => (status) => setChangedStatus((prev) => ({ ...prev, [id]: status }))

  const renderStatus = (s) => (
    <StatusChange
      status={s.status}
      options={STUDENT_STATUSES}
      subtitle={getStudentFullName(s)}
      onChange={handleStatusChange(s.id)}
    />
  )
  const selectedState = list.values.state

  // Once a state is picked, District lists only that state's districts.
  const visibleFilters = useMemo(() => {
    if (!selectedState) return FILTERS
    const inState = dummyStudents.filter((s) => getState(s) === selectedState)
    return FILTERS.map((f) =>
      f.key === 'district' ? { ...f, options: uniqueOptions(inState, getDistrict) } : f,
    )
  }, [selectedState])

  const handleExport = () => exportCsv('students', EXPORT_COLUMNS, list.filtered)

  return (
    <section className="space-y-5 px-4 pb-6 sm:px-6 lg:px-8">
      <SearchInput
        value={list.query}
        onChange={list.setQuery}
        placeholder="Name, mobile number or application ID"
      >
        <Button variant="outline" className="h-10 px-4" onClick={handleExport} disabled={!list.total}>
          Export (Excel)
        </Button>
      </SearchInput>

      <FilterBar filters={visibleFilters} values={list.values} onChange={list.setFilter} />

      {list.total === 0 ? (
        <div className="rounded-lg border border-border bg-background p-8 text-center text-sm text-muted-foreground">
          No students match these filters.
        </div>
      ) : (
        <>
          {/* Tablet and desktop: table */}
          <div className="hidden overflow-x-auto rounded-lg border border-border bg-background md:block">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-muted text-left">
                <tr>
                  <th className="px-3 py-3 font-semibold">Application ID</th>
                  <th className="px-3 py-3 font-semibold">Student name</th>
                  <th className="px-3 py-3 font-semibold">Target exam</th>
                  <th className="px-3 py-3 font-semibold">Institute</th>
                  <th className="px-3 py-3 font-semibold">Status</th>
                  <th className="px-3 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {list.pageItems.map((s) => (
                  <tr key={s.id} className="border-b border-border last:border-0">
                    <td className="px-3 py-2.5">{s.applicationId}</td>
                    <td className="px-3 py-2.5">{getStudentFullName(s)}</td>
                    <td className="px-3 py-2.5">{s.exam}</td>
                    <td className="px-3 py-2.5">{s.institute}</td>
                    <td className="px-3 py-2.5">{renderStatus(s)}</td>
                    <td className="px-3 py-2.5">
                      <ViewButton id={s.id} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Phone: cards */}
          <ul className="space-y-3 md:hidden">
            {list.pageItems.map((s) => (
              <li key={s.id} className="rounded-lg border border-border bg-background p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{getStudentFullName(s)}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.applicationId} · {s.exam}
                    </p>
                  </div>
                  {renderStatus(s)}
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="truncate text-sm text-muted-foreground">{s.institute}</p>
                  <ViewButton id={s.id} />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} />
    </section>
  )
}

export default StudentList
