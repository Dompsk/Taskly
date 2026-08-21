import { useState, useEffect } from 'react'
import mdExcel from '../assets/noteFile/excel_complete_reference_th.md?raw'
import mdSheet from '../assets/noteFile/google_sheets_complete_reference_th.md?raw'

// map section id → h1 heading สำหรับ Excel
const sectionMapExcel = {
  basic:       ['1. พื้นฐาน Excel'],
  reference:   ['2. การอ้างอิงเซลล์'],
  operators:   ['3. ตัวดำเนินการใน Excel'],
  tools:       ['4. เครื่องมือหลักใน Excel', '6. Page Layout', '7. Formulas', '9. Review', '10. View', '11. Automate'],
  insert:      ['5. Insert'],
  data:        ['8. Data'],
  powerquery:  ['12. Power Query'],
  powerpivot:  ['13. Power Pivot'],
  math:        ['14. ฟังก์ชันคณิตศาสตร์'],
  stats:       ['15. ฟังก์ชันสถิติ'],
  logical:     ['16. ฟังก์ชัน Logical'],
  text:        ['17. ฟังก์ชัน Text'],
  datetime:    ['18. ฟังก์ชัน Date'],
  lookup:      ['19. ฟังก์ชัน Lookup'],
  dynamic:     ['20. Dynamic Array'],
  advanced:    ['21. ฟังก์ชันใหม่'],
  info:        ['22. ฟังก์ชัน Information'],
  financial:   ['23. ฟังก์ชันการเงิน'],
  shortcuts:   ['25. คีย์ลัด', '54. Cheat Sheet', '55. Cheat Sheet'],
  tips:        ['56.', '57.', '58.', '59.', '60.'],
}

// map section id → h1 heading สำหรับ Google Sheets
const sectionMapSheet = {
  sheet_basic:      ['1. พื้นฐาน Google Sheets'],
  sheet_reference:  ['2. การอ้างอิงเซลล์'],
  sheet_operators:  ['3. ตัวดำเนินการใน Google Sheets'],
  sheet_tools:      ['4. เครื่องมือหลัก'],
  sheet_insert:     ['5. Insert'],
  sheet_format:     ['6. Format'],
  sheet_data:       ['7. Data', '8. Tools & Extensions'],
  sheet_google:     ['15. ฟังก์ชันเฉพาะ Google Sheets'],
  sheet_math:       ['9. ฟังก์ชันคณิตศาสตร์'],
  sheet_stats:      ['10. ฟังก์ชันสถิติ'],
  sheet_logical:    ['11. ฟังก์ชัน Logical'],
  sheet_text:       ['12. ฟังก์ชัน Text'],
  sheet_datetime:   ['13. ฟังก์ชัน Date'],
  sheet_lookup:     ['14. ฟังก์ชัน Lookup'],
  sheet_dynamic:    ['16. Dynamic Array'],
  sheet_advanced:   ['17. ฟังก์ชัน LAMBDA'],
  sheet_info:       ['18. ฟังก์ชัน Information', '19. Error'],
  sheet_shortcuts:  ['34. Cheat Sheet', '29. คีย์ลัด'],
  sheet_tips:       ['20.', '21.', '22.', '23.', '24.', '25.', '26.', '27.', '28.', '31.', '32.', '33.', '35.', '36.', '37.', '38.'],
  sheet_script:     ['30. Google Apps Script']
}

function extractSection(content, titles) {
  const lines = content.split('\n')
  let result = []
  let capturing = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    
    if (!capturing) {
      const isTarget = titles.some(t => line.startsWith('# ') && line.includes(t))
      if (isTarget) {
        capturing = true
        result.push(line)
      }
    } else {
      // หยุดเมื่อเจอ h1 ใหม่ (ยกเว้น titles ที่ต้องการ)
      if (line.startsWith('# ') && !titles.some(t => line.includes(t))) {
        break
      }
      result.push(line)
    }
  }

  return result.join('\n')
}

export function useMarkdownSection(sectionId, platform = 'excel') {
  const [content, setContent] = useState('')

  useEffect(() => {
    if (!sectionId) return
    
    const sectionMap = platform === 'sheet' ? sectionMapSheet : sectionMapExcel;
    const mdSource = platform === 'sheet' ? mdSheet : mdExcel;

    const titles = sectionMap[sectionId] || []
    if (titles.length === 0) {
      setContent('> เนื้อหายังอยู่ระหว่างการจัดเตรียม...')
      return
    }
    const extracted = extractSection(mdSource, titles)
    setContent(extracted || '> ไม่พบเนื้อหาในส่วนนี้')
  }, [sectionId, platform])

  return content
}
