# Google Sheets Complete Reference — เครื่องมือ, สูตร, วิธีใช้ และคีย์ลัด

> คู่มืออ้างอิง Google Sheets แบบรวมหมวดหมู่สำหรับการเรียน การทำงาน และใช้เป็นฐานข้อมูลสำหรับเว็บ Sheets Tools/Blog
>
> **หมายเหตุ:** Google Sheets เป็น Cloud-based Spreadsheet ที่มีจุดเด่นเรื่อง Real-time Collaboration, Dynamic Array โดยกำเนิด, ฟังก์ชันภาษา Web (เช่น QUERY, IMPORTRANGE, GOOGLETRANSLATE) และการเขียนส่วนเสริมด้วย Google Apps Script เอกสารนี้เน้น "ชุดเครื่องมือ + สูตรสำคัญ + สูตรเฉพาะของ Google + คีย์ลัด" ครอบคลุมการใช้งานหลักของ Google Sheets และสามารถนำไปขยายเป็นฐานข้อมูลได้ทันที

---

# 1. พื้นฐาน Google Sheets

## 1.1 Spreadsheet / Sheet

- Spreadsheet = ไฟล์สเปรดชีตบน Google Drive (เช่น URL ไฟล์ Google Sheets)
- Sheet = แผ่นงานย่อยภายใน Spreadsheet
- Cell = ช่องพิกัดข้อมูล เช่น `A1`
- Row = แถวแนวนอน เช่น `1`
- Column = คอลัมน์แนวตั้ง เช่น `A`
- Range = กลุ่มเซลล์ เช่น `A1:C10`
- Open Range = การอ้างอิงช่วงไม่จำกัดแถว เช่น `A2:A`, `A:C`
- Formula = สูตรคำนวณที่ขึ้นต้นด้วย `=`
- Function = ฟังก์ชันสำเร็จรูป เช่น `SUM()`, `QUERY()`
- Formula Bar = แถบแสดงและแก้ไขสูตร
- Name Box = ช่องระบุพิกัดเซลล์/ตั้งชื่อช่วงข้อมูล (Named Ranges)

## 1.2 ประเภทข้อมูล

- Text — ข้อความ
- Number — ตัวเลข
- Date — วันที่
- Time / Duration — เวลา / ระยะเวลา
- Percentage — เปอร์เซ็นต์
- Currency — สกุลเงิน
- Boolean — TRUE/FALSE (สามารถแสดงผลเป็น Interactive Checkbox ได้)
- Dropdown (Chip) — ตัวเลือกแบบ Smart Chip
- Error — เช่น `#N/A`, `#VALUE!`, `#REF!`, `#ERROR!`, `#NUM!`

---

# 2. การอ้างอิงเซลล์

## Relative Reference

```excel
=A1
```

เมื่อ Copy หรือลากสูตรลงด้านล่าง `A1` จะเปลี่ยนเป็น `A2`, `A3` ตามลำดับ

## Absolute Reference

```excel
=$A$1
```

ล็อกทั้งแถวและคอลัมน์ ไม่เปลี่ยนตำแหน่งเมื่อ Copy (กดปุ่ม `F4` ขณะพิมพ์สูตร)

## Mixed Reference

```excel
=$A1
=A$1
```

- `$A1` ล็อก Column A เลื่อนเฉพาะ Row
- `A$1` ล็อก Row 1 เลื่อนเฉพาะ Column

## Range และ Open-ended Range

```excel
A1:A10
A2:A
A:C
```

`A2:A` หมายถึงตั้งแต่เซลล์ A2 ลงไปจนสุดแถวล่างสุดของ Sheet

## การรวม Range ด้วยเครื่องหมายปีกกา (Array Literals)

- ต่อข้อมูลแนวตั้ง (วางซ้อนกัน):

```excel
={A1:A10; B1:B10}
```

- ต่อข้อมูลแนวนอน (วางต่อคอลัมน์ข้างๆ):

```excel
={A1:A10, B1:B10}
```

## อ้างอิง Sheet อื่น

```excel
=Sheet2!A1
```

ถ้าชื่อ Sheet มีช่องว่างหรืออักขระพิเศษ:

```excel
='Sales Report 2026'!A1
```

## อ้างอิงข้ามไฟล์ (Spreadsheet อื่น)

```excel
=IMPORTRANGE("SPREADSHEET_URL_OR_ID", "Sheet1!A1:D100")
```

---

# 3. ตัวดำเนินการใน Google Sheets

## Arithmetic

```text
+   บวก
-   ลบ
*   คูณ
/   หาร
^   ยกกำลัง
%   เปอร์เซ็นต์
```

ตัวอย่าง:

```excel
=A1+B1
=A1-B1
=A1*B1
=A1/B1
=A1^2
=A1*7%
```

## Comparison

```text
=    เท่ากับ
<>   ไม่เท่ากับ
>    มากกว่า
<    น้อยกว่า
>=   มากกว่าหรือเท่ากับ
<=   น้อยกว่าหรือเท่ากับ
```

## Text

```excel
=A1&" "&B1
```

## Array

```text
;   ขึ้นแถวใหม่ (ต่อข้อมูลแนวตั้ง)
,   คั่นคอลัมน์ใหม่ (ต่อข้อมูลแนวนอน)
```

---

# 4. เครื่องมือหลักใน Google Sheets (Menu & Toolbar)

## 4.1 ไฟล์ (File)

- สร้างใหม่ (New): Spreadsheet, From template
- เปิด (Open) / นำเข้า (Import CSV, XLSX)
- ทำสำเนา (Make a copy)
- แชร์ (Share): แชร์กับผู้อื่น (Share with others), เผยแพร่ไปยังเว็บ (Publish to web)
- ดาวน์โหลด (Download): `.xlsx`, `.pdf`, `.csv`, `.tsv`, `.ods`, `.html`
- ประวัติเวอร์ชัน (Version history): ดูประวัติการแก้ไข ย้อนเวอร์ชัน หรือตั้งชื่อเวอร์ชัน
- การตั้งค่า (Settings): กำหนด Locale, Time Zone, การคำนวณซ้ำ (Calculation / Iterative calculation)

## 4.2 แก้ไข (Edit)

- เลิกทำ (Undo - `Ctrl+Z`) / ทำซ้ำ (Redo - `Ctrl+Y`)
- ตัด (Cut) / คัดลอก (Copy) / วาง (Paste)
- วางแบบพิเศษ (Paste Special):
  - วางเฉพาะค่า (Values only - `Ctrl+Shift+V`)
  - วางเฉพาะรูปแบบ (Format only - `Ctrl+Alt+V`)
  - วางเฉพาะสูตร (Formula only)
  - วางเฉพาะการจัดรูปแบบตามเงื่อนไข (Conditional formatting only)
  - วางเฉพาะการตรวจสอบข้อมูล (Data validation only)
  - สลับแถวเป็นคอลัมน์ (Transposed)
- ค้นหาและแทนที่ (Find & Replace - `Ctrl+H`)
- ลบ (Delete): ลบค่า, ลบแถว, ลบคอลัมน์, ลบเซลล์และเลื่อนขึ้น/ซ้าย

## 4.3 ดู (View)

- ตรึง (Freeze): แถวบนสุด, 2 แถว, คอลัมน์ซ้าย, จนถึงแถว/คอลัมน์ปัจจุบัน
- เส้นตาราง (Gridlines): แสดง/ซ่อนเส้นตาราง
- แถบสูตร (Formula bar): แสดง/ซ่อนแถบสูตร
- แสดงสูตร (Show formulas - `Ctrl+~`)
- มุมมองตัวกรอง (Filter views)

---

# 5. Insert (แทรก)

## เซลล์ แถว และคอลัมน์

- เซลล์ (Cells)
- แถว (Rows above / below)
- คอลัมน์ (Columns left / right)
- แผ่นงาน (Sheet)

## Interactive & Smart Canvas

- เมนูแบบเลื่อนลง (Dropdown / Dropdown Chips)
- กล่องทำเครื่องหมาย (Checkbox)
- อิโมจิ (Emoji)
- ชิปอัจฉริยะ (Smart Chips): บุคคล (People), ไฟล์ (Files), ปฏิทิน (Calendar events), สถานที่ (Places), การจัดอันดับ (Rating), การเงิน (Finance chips)

## Charts & Tables

- แผนภูมิ (Charts)
- ตาราง Pivot (Pivot table)
- รูปภาพ (Image in cell / Image over cells)
- ภาพวาด (Drawing)

## การเชื่อมโยงและการสื่อสาร

- ฟังก์ชัน (Functions)
- ลิงก์ (Link - `Ctrl+K`)
- ความคิดเห็น (Comment - `Ctrl+Alt+M`)
- บันทึก (Note - `Shift+F2`)

---

# 6. Format (รูปแบบ)

## ตัวเลข (Number)

- อัตโนมัติ (Automatic)
- ข้อความธรรมดา (Plain text)
- ตัวเลข (Number)
- เปอร์เซ็นต์ (Percent)
- ทางวิทยาศาสตร์ (Scientific)
- บัญชี (Accounting) / ทางการเงิน (Financial) / สกุลเงิน (Currency)
- วันที่ (Date), เวลา (Time), วันที่และเวลา (Date time), ระยะเวลา (Duration)
- รูปแบบที่กำหนดเอง (Custom currency, Custom date/time, Custom number format)

## ข้อความและการจัดวาง

- Bold (`Ctrl+B`), Italic (`Ctrl+I`), Underline (`Ctrl+U`), Strikethrough (`Ctrl+5`)
- ขนาดและแบบอักษร (Font size & Font family)
- การจัดแนวนอน (Horizontal Alignment: Left, Center, Right)
- การจัดแนวตั้ง (Vertical Alignment: Top, Middle, Bottom)
- การตัดข้อความ (Text Wrapping: Overflow, Wrap, Clip)
- การหมุนข้อความ (Text Rotation)

## รูปแบบตาราง

- การจัดรูปแบบตามเงื่อนไข (Conditional formatting)
- สลับสีแถว (Alternating colors)
- ล้างการจัดรูปแบบ (Clear formatting - `Ctrl+\`)

---

# 7. Data (ข้อมูล)

## จัดเรียงและกรอง

- จัดเรียงแผ่นงาน / ช่วงข้อมูล (Sort Sheet / Range by Column A-Z, Z-A)
- สร้างตัวกรอง (Create a filter)
- มุมมองตัวกรอง (Filter views)
- เพิ่มตัวแบ่งส่วนข้อมูล (Add a slicer)

## การตรวจสอบและล้างข้อมูล (Data Validation & Cleanup)

- การตรวจสอบความถูกต้องของข้อมูล (Data validation)
- ล้างข้อมูล (Data cleanup):
  - ข้อมูลที่แนะนำให้ล้าง (Cleanup suggestions)
  - นำรายการที่ซ้ำกันออก (Remove duplicates)
  - ตัดช่องว่างส่วนเกิน (Trim whitespace)
- แยกข้อความเป็นคอลัมน์ (Split text to columns)
- แยกคอลัมน์อัจฉริยะ (Smart Fill)

## โครงสร้างข้อมูล

- จัดกลุ่มแถว/คอลัมน์ (Group rows / columns)
- ยกเลิกการจัดกลุ่ม (Ungroup)
- ช่วงที่มีชื่อ (Named ranges)
- สถิติของคอลัมน์ (Column stats)

---

# 8. Tools & Extensions

## เครื่องมือ (Tools)

- สร้างแบบฟอร์มใหม่ (Create a new form with Google Forms)
- การตรวจสอบการสะกด (Spelling)
- กฎการแจ้งเตือน (Notification rules)
- การตั้งค่าการเข้าถึง (Accessibility settings)

## ส่วนขยาย (Extensions)

- ส่วนเสริม (Add-ons): ค้นหาและติดตั้งจาก Google Workspace Marketplace
- **Google Apps Script:** เขียน JavaScript เพื่อทำงานอัตโนมัติ สร้าง Custom Functions หรือเชื่อมต่อ API ภายนอก
- **AppSheet:** สร้าง Mobile/Web Application แบบ No-Code จากข้อมูลในชีต

---

# 9. ฟังก์ชันคณิตศาสตร์ (Math Functions)

## SUM

รวมตัวเลข

```excel
=SUM(A1:A10)
=SUM(A2:A)
```

## SUMIF

รวมตามเงื่อนไขเดียว

```excel
=SUMIF(A2:A100, "Bangkok", B2:B100)
```

## SUMIFS

รวมตามหลายเงื่อนไข

```excel
=SUMIFS(C2:C100, A2:A100, "Bangkok", B2:B100, ">=1000")
```

## PRODUCT

คูณตัวเลขหลายค่า

```excel
=PRODUCT(A1:A5)
```

## ABS

ค่าสัมบูรณ์

```excel
=ABS(A1)
```

## ROUND

ปัดเศษตามหลักทศนิยม

```excel
=ROUND(A1, 2)
```

## ROUNDUP

```excel
=ROUNDUP(A1, 2)
```

## ROUNDDOWN

```excel
=ROUNDDOWN(A1, 2)
```

## MROUND

ปัดเป็นจำนวนเท่าของค่าที่กำหนด

```excel
=MROUND(A1, 5)
```

## INT

ตัดทศนิยมเป็นจำนวนเต็ม

```excel
=INT(A1)
```

## TRUNC

ตัดทศนิยมตามหลักที่ระบุ

```excel
=TRUNC(A1, 2)
```

## MOD

หาเศษจากการหาร

```excel
=MOD(A1, 2)
```

## QUOTIENT

หารเอาเฉพาะส่วนจำนวนเต็ม

```excel
=QUOTIENT(A1, 3)
```

## POWER

```excel
=POWER(A1, 2)
```

## SQRT

หารากที่สอง

```excel
=SQRT(A1)
```

## RAND

สุ่มเลข 0 ถึง 1

```excel
=RAND()
```

## RANDBETWEEN

สุ่มเลขจำนวนเต็มตามช่วง

```excel
=RANDBETWEEN(1, 100)
```

## RANDARRAY

สุ่มตัวเลขแบบกระจายตัวลงตาราง Array

```excel
=RANDARRAY(5, 3)
```

## SUMPRODUCT

คูณข้อมูลเป็นคู่แล้วรวมผล

```excel
=SUMPRODUCT(A2:A10, B2:B10)
```

---

# 10. ฟังก์ชันสถิติ (Statistical Functions)

## AVERAGE

```excel
=AVERAGE(A1:A10)
```

## AVERAGEIF

```excel
=AVERAGEIF(A:A, "IT", B:B)
```

## AVERAGEIFS

```excel
=AVERAGEIFS(C:C, A:A, "IT", B:B, ">50000")
```

## MEDIAN

```excel
=MEDIAN(A1:A10)
```

## MODE

```excel
=MODE(A1:A10)
```

## MAX

```excel
=MAX(A1:A10)
```

## MIN

```excel
=MIN(A1:A10)
```

## MAXIFS

```excel
=MAXIFS(B2:B100, A2:A100, "IT")
```

## MINIFS

```excel
=MINIFS(B2:B100, A2:A100, "IT")
```

## COUNT

นับเซลล์ตัวเลข

```excel
=COUNT(A1:A10)
```

## COUNTA

นับเซลล์ที่ไม่ว่าง

```excel
=COUNTA(A1:A10)
```

## COUNTBLANK

นับเซลล์ว่าง

```excel
=COUNTBLANK(A1:A10)
```

## COUNTIF

```excel
=COUNTIF(A1:A10, ">50")
```

## COUNTIFS

```excel
=COUNTIFS(A:A, "IT", B:B, ">=50000")
```

## LARGE

หาค่ามากที่สุดอันดับที่ n

```excel
=LARGE(A1:A10, 3)
```

## SMALL

หาค่าน้อยที่สุดอันดับที่ n

```excel
=SMALL(A1:A10, 3)
```

## RANK / RANK.EQ

จัดอันดับตัวเลข

```excel
=RANK(A1, A1:A10)
```

## PERCENTILE

```excel
=PERCENTILE(A1:A100, 0.9)
```

## QUARTILE

```excel
=QUARTILE(A1:A100, 3)
```

## STDEV

```excel
=STDEV(A1:A10)
```

## VAR

```excel
=VAR(A1:A10)
```

---

# 11. ฟังก์ชัน Logical & Error Handling

## IF

```excel
=IF(A1>=50, "ผ่าน", "ไม่ผ่าน")
```

## IFS

```excel
=IFS(
  A1>=80, "A",
  A1>=70, "B",
  A1>=60, "C",
  A1>=50, "D",
  TRUE, "F"
)
```

## AND

```excel
=AND(A1>=50, B1="Pass")
```

## OR

```excel
=OR(A1>=50, B1="Pass")
```

## NOT

```excel
=NOT(A1="Yes")
```

## XOR

```excel
=XOR(A1, B1)
```

## IFERROR

```excel
=IFERROR(A1/B1, 0)
```

## IFNA

```excel
=IFNA(XLOOKUP(E2, A:A, B:B), "ไม่พบข้อมูล")
```

## SWITCH

```excel
=SWITCH(A1,
  1, "Low",
  2, "Medium",
  3, "High",
  "Unknown"
)
```

---

# 12. ฟังก์ชัน Text & Regular Expressions

## CONCAT

```excel
=CONCAT(A1, B1)
```

## CONCATENATE

```excel
=CONCATENATE(A1, " ", B1)
```

## TEXTJOIN

```excel
=TEXTJOIN(", ", TRUE, A1:A10)
```

## LEFT

```excel
=LEFT(A1, 5)
```

## RIGHT

```excel
=RIGHT(A1, 4)
```

## MID

```excel
=MID(A1, 3, 5)
```

## LEN

```excel
=LEN(A1)
```

## TRIM

ตัดช่องว่างส่วนเกินหัว-ท้ายและช่องว่างซ้ำซ้อน

```excel
=TRIM(A1)
```

## CLEAN

ลบอักขระพิเศษที่พิมพ์ไม่ได้

```excel
=CLEAN(A1)
```

## UPPER

```excel
=UPPER(A1)
```

## LOWER

```excel
=LOWER(A1)
```

## PROPER

```excel
=PROPER(A1)
```

## FIND

ค้นหาตำแหน่งข้อความแบบ Case-sensitive

```excel
=FIND("@", A1)
```

## SEARCH

ค้นหาตำแหน่งข้อความแบบไม่สนพิมพ์เล็ก-ใหญ่

```excel
=SEARCH("sheets", A1)
```

## SUBSTITUTE

แทนที่ข้อความ

```excel
=SUBSTITUTE(A1, "-", "")
```

## REPLACE

แทนที่ตามตำแหน่ง

```excel
=REPLACE(A1, 1, 3, "ABC")
```

## SPLIT (ฟังก์ชันเด่นของ Google Sheets)

แยกข้อความออกเป็นหลายคอลัมน์

```excel
=SPLIT(A1, "@")
=SPLIT(A1, ", ")
```

## TEXT

แปลงตัวเลข/วันที่เป็นข้อความตามรูปแบบ

```excel
=TEXT(A1, "#,##0.00 บาท")
=TEXT(TODAY(), "yyyy-mm-dd")
```

## VALUE

แปลงข้อความเป็นตัวเลข

```excel
=VALUE(A1)
```

## EXACT

เปรียบเทียบข้อความแบบ Case-sensitive

```excel
=EXACT(A1, B1)
```

## CHAR / CODE

```excel
=CHAR(65)
=CODE(A1)
```

## UNICHAR / UNICODE

```excel
=UNICHAR(9733)
=UNICODE(A1)
```

## REGEXMATCH

ตรวจสอบว่าข้อความตรงกับ Pattern หรือไม่ (คืนค่า TRUE/FALSE)

```excel
=REGEXMATCH(A1, "^[0-9]+$")
```

## REGEXEXTRACT

ดึงข้อความเฉพาะส่วนที่ตรงกับ Regular Expression

```excel
=REGEXEXTRACT(A1, "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}")
```

## REGEXREPLACE

แทนที่ข้อความตามเงื่อนไข Regular Expression

```excel
=REGEXREPLACE(A1, "\s+", " ")
```

---

# 13. ฟังก์ชัน Date & Time

## TODAY

```excel
=TODAY()
```

## NOW

```excel
=NOW()
```

## DATE

```excel
=DATE(2026, 8, 21)
```

## TIME

```excel
=TIME(14, 30, 0)
```

## YEAR / MONTH / DAY

```excel
=YEAR(A1)
=MONTH(A1)
=DAY(A1)
```

## HOUR / MINUTE / SECOND

```excel
=HOUR(A1)
=MINUTE(A1)
=SECOND(A1)
```

## WEEKDAY

```excel
=WEEKDAY(A1, 2)
```

## WEEKNUM

```excel
=WEEKNUM(A1, 2)
```

## EDATE

เพิ่ม/ลดจำนวนเดือน

```excel
=EDATE(A1, 3)
```

## EOMONTH

หาวันสิ้นเดือน

```excel
=EOMONTH(A1, 0)
```

## DAYS

```excel
=DAYS(B1, A1)
```

## DATEDIF

คำนวณระยะห่างของวันที่ (หน่วย "Y", "M", "D", "YM")

```excel
=DATEDIF(A1, TODAY(), "Y")
=DATEDIF(A1, B1, "M")
=DATEDIF(A1, B1, "D")
```

## NETWORKDAYS

นับวันทำงานจริง

```excel
=NETWORKDAYS(A1, B1)
=NETWORKDAYS(A1, B1, Holidays!A2:A10)
```

## NETWORKDAYS.INTL

กำหนดวันหยุดสุดสัปดาห์เอง

```excel
=NETWORKDAYS.INTL(A1, B1, 1, Holidays!A2:A10)
```

## WORKDAY

หาวันทำงานในอนาคต/อดีต

```excel
=WORKDAY(A1, 10, Holidays!A2:A10)
```

## YEARFRAC

```excel
=YEARFRAC(A1, B1)
```

---

# 14. ฟังก์ชัน Lookup & Reference

## XLOOKUP (แนะนำสูงสุด)

```excel
=XLOOKUP(E2, A2:A100, B2:B100, "ไม่พบข้อมูล")
```

ค้นหาจากขวาไปซ้ายได้:

```excel
=XLOOKUP(E2, B2:B100, A2:A100)
```

## VLOOKUP

```excel
=VLOOKUP(E2, A2:D100, 4, FALSE)
```

## HLOOKUP

```excel
=HLOOKUP(E2, A1:Z4, 4, FALSE)
```

## INDEX & MATCH

```excel
=INDEX(B2:B100, MATCH(E2, A2:A100, 0))
```

## XMATCH

```excel
=XMATCH(E2, A2:A100)
```

## CHOOSE

```excel
=CHOOSE(A1, "A", "B", "C")
```

## OFFSET

```excel
=OFFSET(A1, 2, 1, 5, 2)
```

## INDIRECT

```excel
=INDIRECT("Sheet2!A" & A1)
```

## ROW / COLUMN

```excel
=ROW(A10)
=COLUMN(C1)
```

## ROWS / COLUMNS

```excel
=ROWS(A1:A10)
=COLUMNS(A1:D1)
```

---

# 15. ฟังก์ชันเฉพาะตัวของ Google Sheets (Google Specific)

## QUERY (ราชันย์แห่งฟังก์ชัน Google Sheets)

ดึง กรอง คำนวณ สรุปผล จัดกลุ่มข้อมูลด้วยภาษา SQL

```excel
=QUERY(A1:E100, "SELECT A, SUM(C) WHERE D = 'Active' GROUP BY A ORDER BY SUM(C) DESC LIMIT 10", 1)
```

Clauses สำคัญ: `SELECT`, `WHERE`, `GROUP BY`, `PIVOT`, `ORDER BY`, `LIMIT`, `OFFSET`, `LABEL`, `FORMAT`

## IMPORTRANGE

ดึงข้อมูลสดข้ามไฟล์ Google Sheets

```excel
=IMPORTRANGE("https://docs.google.com/spreadsheets/d/xxx...", "Sheet1!A1:Z100")
```

## GOOGLEFINANCE

ดึงข้อมูลหุ้น กองทุน และอัตราแลกเปลี่ยนเงินตราแบบเรียลไทม์

```excel
=GOOGLEFINANCE("GOOGL", "price")
=GOOGLEFINANCE("CURRENCY:USDTHB")
=GOOGLEFINANCE("SET:PTT", "all", DATE(2026,1,1), TODAY(), "DAILY")
```

## GOOGLETRANSLATE

แปลภาษาในเซลล์โดยตรง

```excel
=GOOGLETRANSLATE(A1, "auto", "th")
```

## DETECTLANGUAGE

ตรวจสอบรหัสภาษาของข้อความ

```excel
=DETECTLANGUAGE(A1)
```

## IMPORTHTML

ดึงตาราง (Table) หรือรายการ (List) จากเว็บเพจ

```excel
=IMPORTHTML("https://en.wikipedia.org/wiki/List_of_countries", "table", 1)
```

## IMPORTXML

ดึงข้อมูลจากเว็บเพจด้วย XPath (Web Scraping)

```excel
=IMPORTXML("https://example.com", "//h1/text()")
```

## IMPORTDATA

ดึงไฟล์ CSV หรือ TSV จาก URL ภายนอก

```excel
=IMPORTDATA("https://example.com/data.csv")
```

## IMPORTFEED

ดึงข้อมูล RSS หรือ ATOM Feed

```excel
=IMPORTFEED("https://news.google.com/rss")
```

## SPARKLINE

สร้างมินิกราฟเส้น / แท่ง ภายในเซลล์เดียว

```excel
=SPARKLINE(A2:E2, {"charttype", "line"; "color", "blue"})
=SPARKLINE(A2:E2, {"charttype", "bar"; "max", 100; "color1", "green"})
```

## IMAGE

แทรกรูปภาพจาก URL ลงในเซลล์

```excel
=IMAGE("https://example.com/logo.png", 1)
```

---

# 16. Dynamic Array & Array Processing

## ARRAYFORMULA

รันสูตรเดียวให้ครอบคลุมทั้งคอลัมน์อัตโนมัติ

```excel
=ARRAYFORMULA(IF(A2:A="", "", B2:B * C2:C))
```

คีย์ลัด: กด `Ctrl + Shift + Enter` ขณะพิมพ์สูตร

## FILTER

กรองตารางตามเงื่อนไข

```excel
=FILTER(A2:C100, C2:C100="IT")
```

หลายเงื่อนไข (AND ใช้ `*`, OR ใช้ `+`):

```excel
=FILTER(A2:D100, (C2:C100="IT") * (D2:D100>=50000))
```

## SORT

เรียงลำดับข้อมูล

```excel
=SORT(A2:C100, 2, TRUE)
```

## SORTN

เรียงข้อมูลพร้อมตัดเอาเฉพาะ N อันดับแรก

```excel
=SORTN(A2:C100, 5, 0, 2, FALSE)
```

## UNIQUE

ดึงเฉพาะแถวที่ไม่ซ้ำ

```excel
=UNIQUE(A2:A100)
```

## FLATTEN

ยุบรวมตาราง 2 มิติหลายแถวหลายคอลัมน์ให้กลายเป็น 1 คอลัมน์เดี่ยว

```excel
=FLATTEN(A2:D10)
```

## TRANSPOSE

สลับแถวเป็นคอลัมน์ และคอลัมน์เป็นแถว

```excel
=TRANSPOSE(A1:D5)
```

## SEQUENCE

สร้างชุดลำดับตัวเลข

```excel
=SEQUENCE(10, 1, 1, 1)
```

## CHOOSECOLS / CHOOSEROWS

เลือกเฉพาะคอลัมน์หรือแถวที่ต้องการจาก Array

```excel
=CHOOSECOLS(A1:F100, 1, 3, 6)
=CHOOSEROWS(A1:F100, 1, 5, 10)
```

## TOCOL / TOROW

แปลง Array ให้เป็นคอลัมน์เดียว หรือแถวเดียว

```excel
=TOCOL(A1:C10, 1)
=TOROW(A1:C10, 1)
```

## WRAPROWS / WRAPCOLS

ตัดแถวหรือคอลัมน์ยาวๆ ให้ขึ้นบรรทัดใหม่ตามขนาดที่ระบุ

```excel
=WRAPROWS(A1:A12, 4)
=WRAPCOLS(A1:A12, 4)
```

---

# 17. ฟังก์ชัน LAMBDA & Advanced

## LET

ประกาศชื่อตัวแปรภายในสูตรเพื่อลดความซ้ำซ้อน

```excel
=LET(
  price, B2:B100,
  qty, C2:C100,
  total, price * qty,
  FILTER(total, total > 1000)
)
```

## LAMBDA

สร้างฟังก์ชันแบบกำหนดเอง (Custom Function)

```excel
=LAMBDA(x, y, (x*y)*1.07)(100, 2)
```

## MAP

ประมวลผล LAMBDA กับสมาชิกใน Array ทีละตัว

```excel
=MAP(A2:A100, B2:B100, LAMBDA(p, q, IF(p="", "", p*q)))
```

## BYROW

ประมวลผลทีละแถว (Row-by-Row)

```excel
=BYROW(A1:C10, LAMBDA(row, SUM(row)))
```

## BYCOL

ประมวลผลทีละคอลัมน์ (Column-by-Column)

```excel
=BYCOL(A1:C10, LAMBDA(col, AVERAGE(col)))
```

## REDUCE

ยุบรวม Array ด้วยฟังก์ชันสะสมค่า

```excel
=REDUCE(0, A1:A10, LAMBDA(acc, val, acc + val))
```

## SCAN

คำนวณสะสมค่าแบบ Running Total

```excel
=SCAN(0, A1:A10, LAMBDA(acc, val, acc + val))
```

## MAKEARRAY

สร้าง Array ตามขนาด Row/Col ด้วยสูตร

```excel
=MAKEARRAY(5, 5, LAMBDA(r, c, r * c))
```

---

# 18. ฟังก์ชัน Information

## ISBLANK

```excel
=ISBLANK(A1)
```

## ISNUMBER

```excel
=ISNUMBER(A1)
```

## ISTEXT

```excel
=ISTEXT(A1)
```

## ISDATE

```excel
=ISDATE(A1)
```

## ISERROR

```excel
=ISERROR(A1)
```

## ISERR

```excel
=ISERR(A1)
```

## ISNA

```excel
=ISNA(A1)
```

## ISEVEN / ISODD

```excel
=ISEVEN(A1)
=ISODD(A1)
```

## CELL

```excel
=CELL("address", A1)
```

## TYPE

```excel
=TYPE(A1)
```

## N

```excel
=N(A1)
```

---

# 19. Error ที่พบบ่อยใน Google Sheets

## #DIV/0!

เกิดจากการหารด้วย 0 หรือเซลล์ว่าง

แก้:

```excel
=IFERROR(A1/B1, 0)
```

## #N/A

หาข้อมูลไม่เจอจากสูตรค้นหา

แก้:

```excel
=IFNA(XLOOKUP(E2, A:A, B:B), "ไม่พบข้อมูล")
```

## #VALUE!

ชนิดข้อมูลไม่ถูกต้อง เช่น นำข้อความมาคำนวณเลข

## #REF!

Reference ถูกลบ หรือสูตร Array ไม่สามารถกระจายผลลัพธ์ได้เนื่องจากมีข้อมูลเดิมขวางอยู่ (Expanding range blocked)

## #NAME?

พิมพ์ชื่อฟังก์ชันผิด หรือลืมใส่เครื่องหมายคำพูดรอบข้อความ

## #NUM!

ค่าตัวเลขไม่ถูกต้อง หรือผลการคำนวณเกินขอบเขต

## #ERROR!

Formula Parse Error ไวยากรณ์สูตรผิด เช่น ลืมปิดวงเล็บ หรือใส่เครื่องหมายคอมม่า/เซมิโคลอนผิดตำแหน่ง

---

# 20. สูตรที่ใช้ในงานจริง

## คำนวณ VAT 7%

```excel
=A1*7%
```

## ราคาพร้อม VAT

```excel
=A1*1.07
```

## ถอด VAT

```excel
=A1/1.07
```

## ส่วนลด

```excel
=A1*(1-B1)
```

## กำไร

```excel
=ราคาขาย-ต้นทุน
```

## กำไร %

```excel
=(ราคาขาย-ต้นทุน)/ต้นทุน
```

## เปอร์เซ็นต์การเปลี่ยนแปลง

```excel
=(New-Old)/Old
```

## รวมข้อมูลข้ามหลายชีตซ้อนกัน

```excel
=QUERY({Sheet1!A2:D; Sheet2!A2:D; Sheet3!A2:D}, "SELECT * WHERE Col1 IS NOT NULL", 0)
```

## ตรวจสอบข้อมูลซ้ำ

```excel
=COUNTIF(A:A, A2)>1
```

## แสดงข้อความตรวจข้อมูลซ้ำ

```excel
=IF(COUNTIF(A:A, A2)>1, "Duplicate", "Unique")
```

## ค้นหารหัสสินค้า

```excel
=XLOOKUP(E2, A:A, B:B, "ไม่พบสินค้า")
```

## ดึงรายการไม่ซ้ำที่เรียงลำดับแล้ว

```excel
=SORT(UNIQUE(FILTER(A2:A, A2:A<>"")))
```

## ดึงข้อมูลเฉพาะเดือนปัจจุบัน

```excel
=FILTER(A2:D, MONTH(B2:B)=MONTH(TODAY()), YEAR(B2:B)=YEAR(TODAY()))
```

## รันเลขลำดับอัตโนมัติ (Dynamic Numbering)

```excel
=ARRAYFORMULA(IF(A2:A<>"", ROW(A2:A)-1, ""))
```

---

# 21. Interactive Components & Data Validation

## เมนู Dropdown Chips

เมนู: `ข้อมูล (Data)` > `การตรวจสอบความถูกต้องของข้อมูล (Data validation)` > `เพิ่มกฎ`

ตัวเลือก:

- เมนูแบบเลื่อนลง (ระบุตัวเลือกเอง: เช่น "Pending", "Approved", "Rejected")
- เมนูแบบเลื่อนลง (จากช่วงข้อมูล: `=Settings!A2:A10`)

## กล่องทำเครื่องหมาย (Checkbox)

เมนู: `แทรก (Insert)` > `กล่องทำเครื่องหมาย (Checkbox)`

เซลล์จะมีค่าตรรกะเป็น `TRUE` (ติ๊ก) หรือ `FALSE` (ไม่ติ๊ก)

ตัวอย่างสูตรนับงานที่เสร็จ:

```excel
=COUNTIF(A2:A50, TRUE)
```

## จำกัดข้อมูลตัวเลข

```text
เกณฑ์ = ตัวเลขอยู่ระหว่าง 0 ถึง 100
```

## จำกัดด้วย Custom Formula

```excel
=ISNUMBER(A1)
```

---

# 22. การจัดรูปแบบตามเงื่อนไข (Conditional Formatting)

ใช้สำหรับ:

- เซลล์ว่างเปล่า / ไม่ว่างเปล่า
- ข้อความประกอบด้วย / เริ่มต้นด้วย
- วันที่คือ / วันที่ก่อน / วันที่หลัง
- ตัวเลขมากกว่า / น้อยกว่า / อยู่ระหว่าง
- กำหนดสูตรเอง (Custom Formula)

ตัวอย่าง Highlight ค่ามากกว่า 100:

```excel
=A1>100
```

ตัวอย่าง Highlight ข้อมูลซ้ำ:

```excel
=COUNTIF($A:$A, A1)>1
```

ตัวอย่าง Highlight ทั้งแถวเมื่อสถานะเป็น "Completed":

```excel
=$C1="Completed"
```

*(ใส่เครื่องหมาย `$` หน้าคอลัมน์ C)*

---

# 23. Pivot Table

ขั้นตอนพื้นฐาน:

```text
1. เตรียมตารางข้อมูล
2. เลือกช่วงข้อมูล A1:F100
3. แทรก (Insert) → ตารางสรุปผลข้อมูล (Pivot table)
4. เลือกสร้างในแผ่นงานใหม่ (New sheet)
5. ปรับแต่งแถบด้านข้าง (Pivot table editor):
   - แถว (Rows): Department
   - คอลัมน์ (Columns): Month
   - ค่า (Values): SUM of Sales
   - ตัวกรอง (Filters): Year
```

## Calculated Field (ฟิลด์ที่คำนวณ)

สร้างสูตรคำนวณเพิ่มในตาราง Pivot:

```excel
=Sales * 0.05
```

---

# 24. Chart ที่เหมาะกับงาน

## Column

เหมาะกับการเปรียบเทียบข้อมูลแต่ละหมวดหมู่

## Bar

เหมาะกับชื่อหมวดหมู่ที่ยาว

## Line

เหมาะกับแนวโน้มตามช่วงเวลา

## Pie / Doughnut

เหมาะกับสัดส่วนที่ไม่เกิน 5–7 หมวด

## Scatter / Bubble

เหมาะกับความสัมพันธ์ของตัวแปร 2–3 ตัว

## Geo Chart

เหมาะกับข้อมูลตามรายชื่อประเทศหรือจังหวัด

## Scorecard Chart

เหมาะกับการสรุปค่า KPI ตัวเลขเดียวบน Dashboard

## Sparkline

มินิกราฟแท่งหรือกราฟเส้นในช่องเซลล์เดียว

---

# 25. Find & Replace

ค้นหา:

```text
Ctrl + F
```

แทนที่:

```text
Ctrl + H
```

Wildcard:

```text
* = ตัวอักษรจำนวนเท่าใดก็ได้
? = ตัวอักษร 1 ตัว
~ = Escape wildcard
```

ตัวอย่าง:

```text
ค้นหา: BKK*
```

---

# 26. Paste Special (วางแบบพิเศษ)

คีย์ลัด:

```text
Ctrl + Shift + V   (Paste Values Only)
Ctrl + Alt + V     (Paste Format Only)
```

ความสามารถ:

- วางเฉพาะค่า (Values only)
- วางเฉพาะรูปแบบ (Format only)
- วางเฉพาะสูตร (Formula only)
- วางเฉพาะการจัดรูปแบบตามเงื่อนไข (Conditional formatting only)
- วางเฉพาะการตรวจสอบข้อมูล (Data validation only)
- สลับแถวเป็นคอลัมน์ (Transposed)

---

# 27. การป้องกันข้อมูล (Protect Sheets & Ranges)

เมนู: `ข้อมูล (Data)` > `แผ่นงานและช่วงที่ได้รับการปกป้อง (Protect sheets and ranges)`

## Protect Range

ล็อกเฉพาะบางเซลล์ เช่น ล็อกช่องสูตร ห้ามคนอื่นแก้ไข

## Protect Sheet

ล็อกทั้งชีต ยกเว้นบางช่วงที่อนุญาตให้กรอกข้อมูล

## Show Warning

แสดงหน้าต่างแจ้งเตือนก่อนแก้ไข แต่ยังอนุญาตให้แก้ไขได้

---

# 28. การพิมพ์และการส่งออก

- พิมพ์ (`Ctrl + P`)
- ตัวเลือกการพิมพ์:
  - แผ่นงานปัจจุบัน (Current sheet)
  - ทั้งสมุดงาน (Workbook)
  - เซลล์ที่เลือก (Selected cells)
  - การปรับขนาด: ปรับให้พอดีกับความกว้าง (Fit to width), ปรับให้พอดีกับหน้า (Fit to page)
  - ทำซ้ำแถวส่วนหัว (Repeat frozen rows)

---

# 29. คีย์ลัด Google Sheets ที่สำคัญ

## ไฟล์และทั่วไป

```text
Ctrl + S            Auto-save (Google Sheets เซฟอัตโนมัติ)
Ctrl + P            Print
Ctrl + /            ดูรายการคีย์ลัดทั้งหมด
Alt + /             ค้นหาเครื่องมือและเมนูคำสั่งด่วน
```

## แก้ไข

```text
Ctrl + X            Cut
Ctrl + C            Copy
Ctrl + V            Paste
Ctrl + Shift + V    Paste Values Only
Ctrl + Alt + V      Paste Format Only
Ctrl + Z            Undo
Ctrl + Y            Redo
Delete              Clear Content
Ctrl + A            Select All
```

## ค้นหา

```text
Ctrl + F            Find
Ctrl + H            Replace
```

## Format

```text
Ctrl + B            Bold
Ctrl + I            Italic
Ctrl + U            Underline
Ctrl + 5            Strikethrough
Ctrl + \            Clear Formatting
```

## ตารางและการกรอง

```text
Ctrl + Alt + R      Create Filter
```

## สูตร

```text
F4                  Toggle Absolute Reference ($A$1, A$1, $A1, A1)
Ctrl + Shift + Enter Wrap formula with ARRAYFORMULA()
Ctrl + ~            Show Formulas
```

## การกรอกข้อมูล

```text
Ctrl + D            Fill Down
Ctrl + R            Fill Right
Alt + Enter         New line inside Cell (หรือ Ctrl + Enter)
Ctrl + ;            Insert Current Date
Ctrl + Shift + ;    Insert Current Time
Ctrl + Alt + Shift + ; Insert Date & Time
```

## Selection & Navigation

```text
Ctrl + Arrow        ไปสุดขอบข้อมูล
Ctrl + Shift + Arrow Select ถึงสุดขอบข้อมูล
Shift + Space       Select Row
Ctrl + Space        Select Column
Ctrl + Home         ไป A1
Ctrl + End          ไป Cell สุดท้ายที่มีข้อมูล
```

## Row / Column

```text
Ctrl + Alt + =      Insert Rows / Columns
Ctrl + Alt + -      Delete Rows / Columns
Ctrl + Alt + 9      Hide Row
Ctrl + Alt + 0      Hide Column
```

## Sheet

```text
Shift + F11         New Sheet
Alt + Up Arrow      Sheet ก่อนหน้า
Alt + Down Arrow    Sheet ถัดไป
```

## Comment & Note

```text
Ctrl + Alt + M      Insert Comment
Shift + F2          Insert Note
```

---

# 30. Google Apps Script & No-Code Automation

## Google Apps Script (GAS)

เขียน JavaScript เพื่อสร้างฟังก์ชันแบบกำหนดเอง (Custom Function) หรือทำงานอัตโนมัติ

ตัวอย่าง Custom Function คำนวณคอมมิชชัน:

```javascript
function COMMISSION(sales) {
  if (sales > 100000) return sales * 0.10;
  if (sales > 50000) return sales * 0.05;
  return 0;
}
```

ตัวอย่าง ส่ง Email แจ้งเตือนอัตโนมัติ:

```javascript
function sendAlert() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var total = sheet.getRange("B10").getValue();
  if (total > 1000000) {
    MailApp.sendEmail("boss@example.com", "ยอดขายทะลุเป้า!", "ยอดขายรวม: " + total);
  }
}
```

## AppSheet

แปลงข้อมูลใน Sheet ให้กลายเป็น Mobile App ภายในไม่กี่คลิกผ่านเมนู `ส่วนขยาย (Extensions)` > `AppSheet`

---

# 31. การเลือกเครื่องมือให้เหมาะกับงานใน Google Sheets

| งาน | เครื่องมือ / ฟังก์ชัน |
|---|---|
| รวมตัวเลข | SUM |
| รวมตามเงื่อนไข | SUMIF / SUMIFS |
| นับข้อมูล | COUNT / COUNTA |
| นับตามเงื่อนไข | COUNTIF / COUNTIFS |
| ค้นหาข้อมูล | XLOOKUP |
| ค้นหาแบบดั้งเดิม | VLOOKUP / INDEX + MATCH |
| กรอง สรุปผล จัดกลุ่มแบบ SQL | QUERY |
| ดึงข้อมูลข้ามไฟล์ชีต | IMPORTRANGE |
| คำนวณทั้งคอลัมน์อัตโนมัติ | ARRAYFORMULA |
| กรองข้อมูลด้วยสูตร | FILTER |
| ดึงรายการไม่ซ้ำ | UNIQUE |
| เรียงข้อมูลด้วยสูตร | SORT / SORTN |
| รวมข้อความ | TEXTJOIN |
| แยกข้อความ | SPLIT |
| ค้นหา/แทนที่ด้วย Regex | REGEXEXTRACT / REGEXREPLACE |
| จัดการวันที่ | DATE / EDATE / EOMONTH |
| วันทำงานจริง | NETWORKDAYS / WORKDAY |
| มินิกราฟในเซลล์ | SPARKLINE |
| แปลภาษา | GOOGLETRANSLATE |
| ราคาหุ้น/อัตราแลกเปลี่ยน | GOOGLEFINANCE |
| สรุปข้อมูลมิติใหญ่ | Pivot Table |
| Dashboard กรองข้อมูล | Slicer + Charts |
| ป้องกันการแก้ชีตคนอื่น | Filter Views |
| Automation & API | Google Apps Script |
| สร้าง No-Code App | AppSheet |

---

# 32. ลำดับการเรียนรู้ Google Sheets ที่แนะนำ

```text
Level 1
├── Cell / Row / Column / Range
├── Formatting & Data Validation (Dropdown, Checkbox)
├── Basic Formula (SUM, AVERAGE, COUNT)
└── Essential Shortcuts (Ctrl+C, Ctrl+V, Ctrl+Shift+V, F4)

Level 2
├── IF, IFS, IFERROR, AND, OR
├── SUMIF / SUMIFS, COUNTIF / COUNTIFS
├── XLOOKUP, INDEX & MATCH
├── TEXT Functions (SPLIT, TEXTJOIN, REGEX)
└── Date Functions (TODAY, DATEDIF, NETWORKDAYS)

Level 3
├── Conditional Formatting
├── Pivot Table & Charts
├── Filter Views & Slicers
├── Array Literals ({ ; } และ { , })
└── ARRAYFORMULA

Level 4
├── QUERY (SQL Syntax)
├── IMPORTRANGE
├── FILTER, SORT, UNIQUE, FLATTEN
├── GOOGLEFINANCE & GOOGLETRANSLATE
└── LET & LAMBDA

Level 5
├── Google Apps Script (Custom Function, Automation, Triggers)
├── Web Scraping (IMPORTHTML, IMPORTXML)
├── BigQuery Data Connector
└── AppSheet No-Code App Development
```

---

# 33. สูตรที่ควรจำเป็นอันดับแรก

```excel
=SUM()
=AVERAGE()
=COUNT()
=COUNTA()
=MAX()
=MIN()

=IF()
=IFS()
=AND()
=OR()
=IFERROR()

=SUMIF()
=SUMIFS()
=COUNTIF()
=COUNTIFS()
=AVERAGEIF()
=AVERAGEIFS()

=XLOOKUP()
=INDEX()
=MATCH()
=XMATCH()

=ARRAYFORMULA()
=QUERY()
=FILTER()
=SORT()
=SORTN()
=UNIQUE()
=IMPORTRANGE()

=LEFT()
=RIGHT()
=MID()
=LEN()
=TRIM()
=TEXT()
=TEXTJOIN()
=SPLIT()
=REGEXEXTRACT()

=TODAY()
=NOW()
=DATE()
=YEAR()
=MONTH()
=DAY()
=EDATE()
=EOMONTH()
=DATEDIF()
=NETWORKDAYS()

=ROUND()
=ROUNDUP()
=ROUNDDOWN()
=ABS()
=MOD()
=SUMPRODUCT()
=SPARKLINE()
=GOOGLETRANSLATE()
=GOOGLEFINANCE()
=LET()
=LAMBDA()
```

---

# 34. Cheat Sheet สั้นที่สุด

```text
Ctrl + S          Save อัตโนมัติ
Ctrl + C          Copy
Ctrl + V          Paste
Ctrl + Shift + V  Paste Values Only
Ctrl + Alt + V    Paste Format Only
Ctrl + X          Cut
Ctrl + Z          Undo
Ctrl + Y          Redo
Ctrl + F          Find
Ctrl + H          Replace
Ctrl + \          Clear Formatting
Ctrl + P          Print
Ctrl + Home       A1
Ctrl + End        Last Used Cell
Ctrl + Arrow      Jump Data Region
Ctrl + Shift + Enter ArrayFormula
Ctrl + ;          Current Date
Ctrl + Shift + ;  Current Time
F4                Absolute Reference ($A$1)
Ctrl + ~          Show Formulas
Alt + /           Search Menus
={A; B}           Stack Vertically
={A, B}           Append Horizontally
```

---

# 35. โครงสร้างฐานข้อมูลที่แนะนำสำหรับเว็บไซต์ Google Sheets Knowledge Base

```text
categories
├── formulas
├── shortcuts
├── tools
├── charts
├── pivot-table
├── google-apps-script
├── appsheet
└── smart-canvas

functions
├── id
├── name
├── category_id
├── syntax
├── description
├── example
├── example_result
├── is_google_exclusive (boolean)
├── difficulty
└── tags

shortcuts
├── id
├── name
├── windows_chrome_key
├── mac_key
├── category
└── description

tools
├── id
├── name
├── menu_path
├── description
├── use_case
└── steps

articles
├── id
├── title
├── slug
├── content
├── category
├── tags
└── published_at
```

---

# 36. แนวทางต่อยอดเป็นเว็บไซต์

เว็บไซต์สามารถแบ่งเป็น:

```text
Home
│
├── Sheets Tools
│   ├── Formula Reference
│   ├── Shortcut Reference
│   ├── Data Tools Guide
│   ├── Chart Guide
│   └── Pivot Table Guide
│
├── Formula
│   ├── Math & Stats
│   ├── Logical & Error
│   ├── Text & Regex
│   ├── Date & Time
│   ├── Lookup & Reference
│   ├── Dynamic Array
│   ├── Google Specific (QUERY, IMPORTRANGE, etc.)
│   └── LAMBDA & Advanced
│
├── Shortcut
│   ├── Windows & ChromeOS
│   └── macOS
│
├── Ecosystem & Automation
│   ├── Google Apps Script Library
│   ├── AppSheet Guide
│   ├── Filter Views & Collaboration
│   └── Smart Canvas (Smart Chips)
│
└── Blog & Recipes
    ├── Sheets Tips & Tricks
    ├── Dashboard Tutorials
    ├── Automation Recipes
    └── Free Sheets Templates
```

---

# 37. สิ่งที่ควรเพิ่มในฐานข้อมูลในอนาคต

เพื่อให้เว็บไซต์มีคุณค่าและตอบโจทย์การใช้งาน Google Sheets มากกว่าเว็บทั่วไป ควรเพิ่ม:

1. Formula Generator
2. QUERY SQL Builder (เครื่องมือช่วยสร้างสูตร QUERY อัตโนมัติ)
3. Formula Explainer
4. Google Sheets Shortcut Search
5. Interactive Formula Playground
6. Google Sheets Templates (Dashboard, Invoice, Inventory, Budget, Attendance, CRM)
7. Google Apps Script Snippet Library
8. IMPORTRANGE Permission Helper
9. Regular Expression Tester สำหรับ Sheets
10. SPARKLINE Code Generator
11. AI Formula Assistant

---

# 38. สรุป

Google Sheets สามารถแบ่งความรู้หลักออกเป็น 8 กลุ่ม:

```text
1. Basic Sheets & Smart Canvas
2. Formulas & Dynamic Arrays
3. Google Superpowers (QUERY, IMPORTRANGE, GOOGLEFINANCE, Translation)
4. Data Management & Cleanliness
5. Visualization, Charts & Sparklines
6. Pivot Table & Dashboard
7. Collaboration & Filter Views
8. Programmability (Apps Script & AppSheet)
```

หากนำเอกสารนี้ไปสร้างเว็บไซต์ Google Sheets Knowledge Base ให้เน้น 4 ส่วนเป็น MVP ก่อน:

```text
Formula Search
      +
Shortcut Search
      +
Google Sheets Tools Guide
      +
Google Tips / Blog
```

จากนั้นจึงเพิ่ม:

```text
QUERY Builder / Formula Generator
      ↓
Template Library
      ↓
Apps Script Library
      ↓
AI Sheets Assistant
```

เอกสารนี้จัดทำขึ้นเพื่อเป็น "โครงสร้างฐานข้อมูลและเนื้อหาอ้างอิงฉบับสมบูรณ์" สำหรับ Google Sheets ครอบคลุมฟังก์ชันการทำงานจริง เทคนิคขั้นสูง และเครื่องมือทั้งหมดของ Google Sheets Ecosystem
