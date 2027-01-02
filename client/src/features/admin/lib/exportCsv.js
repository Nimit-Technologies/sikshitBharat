// Downloads rows as a CSV file that opens in Excel.
//   columns: [{ header: 'Name', value: (row) => row.name }]
export function exportCsv(filename, columns, rows) {
  const escape = (v) => {
    let s = v == null ? '' : String(v)
    // Excel runs text starting with these as a formula; the quote makes it plain text.
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  const lines = [
    columns.map((c) => escape(c.header)).join(','),
    ...rows.map((row) => columns.map((c) => escape(c.value(row))).join(',')),
  ]
  // The BOM makes Excel read the file as UTF-8 (₹, names in Indian scripts).
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename.endsWith('.csv') ? filename : `${filename}.csv`
  a.click()
  URL.revokeObjectURL(url)
}
