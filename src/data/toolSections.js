// ข้อมูล Tools จาก excel_complete_reference_th.md
// แต่ละ section คือ slug, label, icon และ content (Markdown)

export const toolSections = [
  { id: 'basic',        label: 'พื้นฐาน Excel',              icon: '📘', group: 'พื้นฐาน' },
  { id: 'reference',   label: 'การอ้างอิงเซลล์',             icon: '📎', group: 'พื้นฐาน' },
  { id: 'operators',   label: 'ตัวดำเนินการ',                icon: '🔣', group: 'พื้นฐาน' },
  { id: 'tools',       label: 'เครื่องมือหลัก (Ribbon)',      icon: '🛠️', group: 'เครื่องมือ' },
  { id: 'insert',      label: 'Insert & Charts',             icon: '📊', group: 'เครื่องมือ' },
  { id: 'data',        label: 'Data & Sorting',              icon: '🗃️', group: 'เครื่องมือ' },
  { id: 'powerquery',  label: 'Power Query',                 icon: '⚡', group: 'เครื่องมือ' },
  { id: 'powerpivot',  label: 'Power Pivot / DAX',           icon: '🔋', group: 'เครื่องมือ' },
  { id: 'math',        label: 'ฟังก์ชันคณิตศาสตร์',          icon: '➕', group: 'ฟังก์ชัน' },
  { id: 'stats',       label: 'ฟังก์ชันสถิติ',              icon: '📈', group: 'ฟังก์ชัน' },
  { id: 'logical',     label: 'ฟังก์ชัน Logical',            icon: '🔀', group: 'ฟังก์ชัน' },
  { id: 'text',        label: 'ฟังก์ชัน Text',              icon: '🔤', group: 'ฟังก์ชัน' },
  { id: 'datetime',    label: 'ฟังก์ชัน Date & Time',        icon: '📅', group: 'ฟังก์ชัน' },
  { id: 'lookup',      label: 'Lookup & Reference',          icon: '🔍', group: 'ฟังก์ชัน' },
  { id: 'dynamic',     label: 'Dynamic Array',               icon: '🌊', group: 'ฟังก์ชัน' },
  { id: 'advanced',    label: 'ฟังก์ชันขั้นสูง (LET/LAMBDA)', icon: '🚀', group: 'ฟังก์ชัน' },
  { id: 'info',        label: 'ฟังก์ชัน Information',        icon: 'ℹ️', group: 'ฟังก์ชัน' },
  { id: 'financial',   label: 'ฟังก์ชันการเงิน',             icon: '💰', group: 'ฟังก์ชัน' },
  { id: 'shortcuts',   label: 'คีย์ลัด Excel',               icon: '⌨️', group: 'คีย์ลัด' },
  { id: 'tips',        label: 'เทคนิคและ Best Practices',    icon: '💡', group: 'เทคนิค' },
];

export const toolGroups = ['พื้นฐาน', 'เครื่องมือ', 'ฟังก์ชัน', 'คีย์ลัด', 'เทคนิค'];

export const sheetSections = [
  { id: 'sheet_basic',      label: 'พื้นฐาน Google Sheets',     icon: '📘', group: 'พื้นฐาน' },
  { id: 'sheet_reference',  label: 'การอ้างอิงเซลล์',            icon: '📎', group: 'พื้นฐาน' },
  { id: 'sheet_operators',  label: 'ตัวดำเนินการ',               icon: '🔣', group: 'พื้นฐาน' },
  { id: 'sheet_tools',      label: 'เครื่องมือหลัก',              icon: '🛠️', group: 'เครื่องมือ' },
  { id: 'sheet_insert',     label: 'Insert (แทรก)',             icon: '📊', group: 'เครื่องมือ' },
  { id: 'sheet_format',     label: 'Format (รูปแบบ)',           icon: '🎨', group: 'เครื่องมือ' },
  { id: 'sheet_data',       label: 'Data (ข้อมูล)',              icon: '🗃️', group: 'เครื่องมือ' },
  { id: 'sheet_google',     label: 'ฟังก์ชันเฉพาะ Google Sheets', icon: '🌐', group: 'ฟังก์ชัน' },
  { id: 'sheet_math',       label: 'ฟังก์ชันคณิตศาสตร์',          icon: '➕', group: 'ฟังก์ชัน' },
  { id: 'sheet_stats',      label: 'ฟังก์ชันสถิติ',              icon: '📈', group: 'ฟังก์ชัน' },
  { id: 'sheet_logical',    label: 'ฟังก์ชัน Logical',            icon: '🔀', group: 'ฟังก์ชัน' },
  { id: 'sheet_text',       label: 'ฟังก์ชัน Text',              icon: '🔤', group: 'ฟังก์ชัน' },
  { id: 'sheet_datetime',   label: 'ฟังก์ชัน Date & Time',        icon: '📅', group: 'ฟังก์ชัน' },
  { id: 'sheet_lookup',     label: 'ฟังก์ชัน Lookup',            icon: '🔍', group: 'ฟังก์ชัน' },
  { id: 'sheet_dynamic',    label: 'Dynamic Array',             icon: '🌊', group: 'ฟังก์ชัน' },
  { id: 'sheet_advanced',   label: 'LAMBDA & Advanced',         icon: '🚀', group: 'ฟังก์ชัน' },
  { id: 'sheet_info',       label: 'ฟังก์ชัน Information',        icon: 'ℹ️', group: 'ฟังก์ชัน' },
  { id: 'sheet_shortcuts',  label: 'คีย์ลัด Google Sheets',       icon: '⌨️', group: 'คีย์ลัด' },
  { id: 'sheet_tips',       label: 'เทคนิคการใช้งาน',            icon: '💡', group: 'เทคนิค' },
  { id: 'sheet_script',     label: 'Apps Script',               icon: '🤖', group: 'ส่วนเสริม' },
];

export const sheetGroups = ['พื้นฐาน', 'เครื่องมือ', 'ฟังก์ชัน', 'คีย์ลัด', 'เทคนิค', 'ส่วนเสริม'];
