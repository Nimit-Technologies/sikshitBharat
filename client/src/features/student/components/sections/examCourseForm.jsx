import { useMemo, useState } from 'react'

import { FormInput, FormButton, FormCard } from '../common'

const ExamCourseForm = ({ data, onSelectBatch, onRequestInstitute }) => {
  const [selectedExam, setSelectedExam] = useState('NEET')
  const [search, setSearch] = useState(data.search.value)
  const [selectedInstitute, setSelectedInstitute] = useState(data.institutes[0]?.id)
  const [selectedBatch, setSelectedBatch] = useState(data.institutes[0]?.batches[0]?.id)

  const filteredInstitutes = useMemo(() => {
    return data.institutes.filter((institute) => {
      const matchesExam = institute.exam === selectedExam
      const searchText = search.trim().toLowerCase()

      const matchesSearch =
        !searchText ||
        institute.name.toLowerCase().includes(searchText) ||
        institute.description.toLowerCase().includes(searchText) ||
        institute.batches.some((batch) => batch.location.toLowerCase().includes(searchText))

      return matchesExam && matchesSearch
    })
  }, [data.institutes, selectedExam, search])

  const activeInstitute = filteredInstitutes.find((institute) => institute.id === selectedInstitute)

  const handleExamChange = (exam) => {
    setSelectedExam(exam)
    setSelectedInstitute(null)
    setSelectedBatch(null)
  }

  const handleInstituteSelect = (institute) => {
    setSelectedInstitute(institute.id)
    setSelectedBatch(institute.batches[0]?.id || null)
  }

  const handleBatchSubmit = () => {
    if (!activeInstitute || !selectedBatch) return

    const batch = activeInstitute.batches.find((item) => item.id === selectedBatch)

    onSelectBatch?.({
      exam: selectedExam,
      institute: activeInstitute,
      batch,
    })
  }

  return (
    <div className="w-full pb-28 sm:pb-0">
      <FormCard title={data.title}>
        <div className="space-y-4">
          {/* Exam selection */}
          <div className="flex flex-wrap gap-2">
            {data.exams.map((exam) => (
              <button
                key={exam.value}
                type="button"
                onClick={() => handleExamChange(exam.value)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  selectedExam === exam.value
                    ? 'border-[#24458F] bg-[#EDF2FF] font-semibold text-[#24458F]'
                    : 'border-[#D9DDE5] bg-white text-[#404650] hover:border-[#24458F]'
                }`}
              >
                {exam.label}
              </button>
            ))}
          </div>

          {/* Institute search */}
          <FormInput
            name="instituteSearch"
            label={data.search.label}
            placeholder={data.search.placeholder}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {/* Institute cards */}
          <div className="space-y-3">
            {filteredInstitutes.map((institute) => (
              <div
                key={institute.id}
                className={`rounded-xl border bg-white p-3 transition ${
                  selectedInstitute === institute.id ? 'border-[#24458F]' : 'border-[#E1E4E9]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleInstituteSelect(institute)}
                  className="w-full text-left"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold text-[#20242D]">{institute.name}</h3>

                    <span className="shrink-0 rounded-full bg-[#E9FBF3] px-2 py-1 text-xs font-semibold text-[#176B4D]">
                      {institute.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#697386]">{institute.description}</p>
                </button>

                {selectedInstitute === institute.id && (
                  <div className="mt-3 space-y-2">
                    {institute.batches.map((batch) => (
                      <button
                        key={batch.id}
                        type="button"
                        onClick={() => setSelectedBatch(batch.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition ${
                          selectedBatch === batch.id
                            ? 'border-[#24458F] bg-[#F7F9FF]'
                            : 'border-transparent bg-[#F8F9FB]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#20242D]">{batch.name}</p>

                          <p className="mt-1 text-sm text-[#697386]">
                            {batch.duration} · {batch.location}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-2 py-1 text-xs font-semibold ${
                            selectedBatch === batch.id
                              ? 'bg-[#EDF2FF] text-[#24458F]'
                              : 'bg-[#F3F4F6] text-[#555B65]'
                          }`}
                        >
                          {batch.seats}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {filteredInstitutes.length === 0 && (
              <p className="rounded-xl border border-[#E1E4E9] bg-white p-4 text-sm text-[#697386]">
                No institutes found.
              </p>
            )}
          </div>

          {/* Request institute */}
          <button
            type="button"
            onClick={onRequestInstitute}
            className="text-left text-sm text-[#697386] underline underline-offset-2"
          >
            {data.requestInstituteText}
          </button>
        </div>
      </FormCard>

      {/* Bottom actions */}
      <div className="fixed bottom-0 left-0 z-20 flex w-full flex-col gap-2 border-t border-[#E1E4E9] bg-white px-4 py-3 sm:static sm:mt-5 sm:flex-row sm:justify-end sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
        <FormButton
          type="button"
          variant="outline"
          onClick={onRequestInstitute}
          className="order-2 w-full border-0 text-[#24458F] sm:order-1 sm:w-auto"
        >
          {data.buttons.request}
        </FormButton>

        <FormButton
          type="button"
          onClick={handleBatchSubmit}
          disabled={!activeInstitute || !selectedBatch}
          className="order-1 w-full sm:order-2 sm:w-auto"
        >
          {data.buttons.select}
        </FormButton>
      </div>
    </div>
  )
}

export default ExamCourseForm
