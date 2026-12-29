// Sample institutes and dashboard figures from the "Student screens (desktop) v3" design. They are not
// about the signed-in student. Replace with API data when the student endpoints are connected.

// Approved institutes per state. A state that is not listed has none yet.
export const approvedInstituteCount = { Bihar: 4 }

export const institute = {
  name: 'Aim Academy',
  city: 'Patna',
  state: 'Bihar',
  courses: [
    {
      id: 'target',
      name: '2027 Target',
      offer: '5 months · Hindi/English · ₹60,000 in 2 instalments',
      nextBatch: '2027 Target · Jan 2027',
      fee: 60000,
      instalments: 2,
    },
    {
      id: 'classroom',
      name: '2-year Classroom',
      offer: '₹1,10,000',
      nextBatch: '2-year · Apr 2027',
      fee: 110000,
      instalments: 2,
    },
  ],
  batches: [
    { label: 'Jan 2027 – May 2027 · Kankarbagh · Classroom', seats: '12 seats left' },
    { label: 'Feb 2027 – May 2027 · Boring Rd · Classroom', seats: '30 seats' },
  ],
}

export const applicationNumber = 'SB-2026-00142'
export const funding = { verifiedNeed: 55000, funded: 41000 }
