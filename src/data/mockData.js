export const categories = [
  { id: 'all', name: 'ทั้งหมด' },
  { id: 'cleaning', name: 'ทำความสะอาดข้อมูล' },
  { id: 'formula', name: 'สูตร & ฟังก์ชัน' },
  { id: 'formatting', name: 'จัดรูปแบบ' },
  { id: 'analysis', name: 'วิเคราะห์ข้อมูล' },
  { id: 'macro', name: 'มาโคร & VBA' },
  { id: 'chart', name: 'กราฟ & แผนภูมิ' },
  { id: 'pivot', name: 'Pivot Table' },
];

export const tools = [
  // Data Cleaning
  { id: 1, title: 'ลบข้อมูลซ้ำ (Remove Duplicates)', category: 'cleaning', platform: 'excel', desc: 'ค้นหาและลบแถวที่มีข้อมูลซ้ำซ้อนกันอย่างรวดเร็ว', icon: '🗑️' },
  { id: 2, title: 'แยกชื่อ-นามสกุล (Text to Columns)', category: 'cleaning', platform: 'excel', desc: 'แบ่งข้อความออกเป็นหลายคอลัมน์ด้วย Delimiter', icon: '✂️' },
  { id: 3, title: 'ลบช่องว่างส่วนเกิน (TRIM)', category: 'cleaning', platform: 'both', desc: 'ลบ Space ที่ไม่จำเป็นออกจากข้อความทั้งหมด', icon: '🧹' },
  { id: 4, title: 'แก้ไขตัวพิมพ์ (PROPER/UPPER/LOWER)', category: 'cleaning', platform: 'both', desc: 'เปลี่ยนข้อความให้เป็นพิมพ์ใหญ่ พิมพ์เล็ก หรือตัวแรกพิมพ์ใหญ่', icon: '🔤' },

  // Formulas
  { id: 5, title: 'ตัวสร้างสูตร VLOOKUP', category: 'formula', platform: 'both', desc: 'สร้างสูตร VLOOKUP แบบ Step-by-step พร้อมคำอธิบาย', icon: '🔍' },
  { id: 6, title: 'XLOOKUP (เวอร์ชันใหม่)', category: 'formula', platform: 'excel', desc: 'ฟังก์ชันค้นหาข้อมูลรุ่นใหม่ที่ทรงพลังกว่า VLOOKUP', icon: '🚀' },
  { id: 7, title: 'SUMIF / SUMIFS', category: 'formula', platform: 'both', desc: 'รวมข้อมูลเฉพาะที่ตรงเงื่อนไขที่กำหนด', icon: '➕' },
  { id: 8, title: 'COUNTIF / COUNTIFS', category: 'formula', platform: 'both', desc: 'นับจำนวน Cell ที่ตรงตามเงื่อนไข', icon: '🔢' },
  { id: 9, title: 'INDEX & MATCH', category: 'formula', platform: 'both', desc: 'ค้นหาข้อมูลแบบยืดหยุ่น แทนที่ VLOOKUP ในกรณีซับซ้อน', icon: '📌' },
  { id: 10, title: 'สูตรวันที่ (DATE Functions)', category: 'formula', platform: 'both', desc: 'คำนวณอายุ วันทำงาน และจัดการข้อมูลวันที่', icon: '📅' },

  // Formatting
  { id: 11, title: 'แปลงวันที่ ค.ศ. เป็น พ.ศ.', category: 'formatting', platform: 'both', desc: 'แปลงรูปแบบวันที่อัตโนมัติตามปฏิทินไทย', icon: '🗓️' },
  { id: 12, title: 'Conditional Formatting', category: 'formatting', platform: 'both', desc: 'เน้นสีข้อมูลอัตโนมัติตามเงื่อนไขที่ตั้งไว้', icon: '🎨' },
  { id: 13, title: 'Custom Number Format', category: 'formatting', platform: 'excel', desc: 'กำหนดรูปแบบการแสดงตัวเลขตามต้องการ', icon: '#️⃣' },
  { id: 14, title: 'Data Validation', category: 'formatting', platform: 'both', desc: 'กำหนดประเภทข้อมูลที่ป้อนได้เพื่อป้องกันข้อผิดพลาด', icon: '✅' },

  // Analysis
  { id: 15, title: 'Pivot Table แบบพื้นฐาน', category: 'pivot', platform: 'excel', desc: 'สร้าง PivotTable เพื่อสรุปและวิเคราะห์ข้อมูลขนาดใหญ่', icon: '📊' },
  { id: 16, title: 'Pivot Chart', category: 'pivot', platform: 'excel', desc: 'สร้างกราฟจาก PivotTable เพื่อแสดงผลภาพ', icon: '📈' },
  { id: 17, title: 'Power Query (Get & Transform)', category: 'analysis', platform: 'excel', desc: 'นำเข้าและแปลงข้อมูลจากหลายแหล่งโดยไม่ต้องเขียนสูตร', icon: '⚡' },
  { id: 18, title: 'Goal Seek & Solver', category: 'analysis', platform: 'excel', desc: 'วิเคราะห์แบบ What-if เพื่อหาค่าที่เหมาะสมที่สุด', icon: '🎯' },

  // Charts
  { id: 19, title: 'กราฟเส้น (Line Chart)', category: 'chart', platform: 'both', desc: 'แสดงแนวโน้มข้อมูลตามช่วงเวลา', icon: '📉' },
  { id: 20, title: 'กราฟแท่ง (Bar/Column Chart)', category: 'chart', platform: 'both', desc: 'เปรียบเทียบข้อมูลระหว่างหมวดหมู่', icon: '📊' },
  { id: 21, title: 'กราฟวงกลม (Pie Chart)', category: 'chart', platform: 'both', desc: 'แสดงสัดส่วนของข้อมูลรวม', icon: '🥧' },
  { id: 22, title: 'Sparklines', category: 'chart', platform: 'excel', desc: 'กราฟขนาดเล็กใน Cell เพื่อแสดงแนวโน้มอย่างรวดเร็ว', icon: '✨' },

  // Macro
  { id: 23, title: 'บันทึก Macro อัตโนมัติ', category: 'macro', platform: 'excel', desc: 'บันทึกขั้นตอนการทำงานซ้ำๆ ให้เป็น Macro', icon: '⏺️' },
  { id: 24, title: 'รวมไฟล์ Excel (Merge Files)', category: 'macro', platform: 'excel', desc: 'รวมข้อมูลจากหลายไฟล์เข้าด้วยกันด้วย VBA', icon: '🔗' },
  { id: 25, title: 'Google Apps Script', category: 'macro', platform: 'sheet', desc: 'เขียน Script อัตโนมัติสำหรับ Google Sheet', icon: '📜' },

  // Google Sheet only
  { id: 26, title: 'IMPORTRANGE', category: 'formula', platform: 'sheet', desc: 'ดึงข้อมูลจาก Google Sheet อื่นแบบ Real-time', icon: '🌐' },
  { id: 27, title: 'QUERY Function', category: 'formula', platform: 'sheet', desc: 'กรองและจัดการข้อมูลด้วยคำสั่งคล้าย SQL', icon: '🗃️' },
  { id: 28, title: 'Google Forms Integration', category: 'analysis', platform: 'sheet', desc: 'เชื่อมต่อ Google Form ให้ส่งข้อมูลเข้า Sheet อัตโนมัติ', icon: '📝' },
];

