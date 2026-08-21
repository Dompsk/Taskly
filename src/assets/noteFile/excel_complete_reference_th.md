# Excel Complete Reference — เครื่องมือ, สูตร, วิธีใช้ และคีย์ลัด

> คู่มืออ้างอิง Excel แบบรวมหมวดหมู่สำหรับการเรียน การทำงาน และใช้เป็นฐานข้อมูลสำหรับเว็บ Excel Tools/Blog
>
> **หมายเหตุ:** Excel มีฟังก์ชันและความสามารถจำนวนมาก และเพิ่มฟังก์ชันใหม่ตามเวอร์ชัน ดังนั้นเอกสารนี้เน้น "ชุดเครื่องมือ + สูตรสำคัญ + สูตรที่ใช้จริง + คีย์ลัด" ให้ครอบคลุมการใช้งานหลักของ Excel และสามารถขยายเป็นฐานข้อมูลได้ภายหลัง

---

# 1. พื้นฐาน Excel

## 1.1 Workbook / Worksheet

- Workbook = ไฟล์ Excel เช่น `.xlsx`
- Worksheet = แผ่นงานภายใน Workbook
- Cell = ช่อง เช่น `A1`
- Row = แถว เช่น `1`
- Column = คอลัมน์ เช่น `A`
- Range = กลุ่มเซลล์ เช่น `A1:C10`
- Table = ตารางที่สร้างด้วย `Ctrl + T`
- Formula = สูตรที่ขึ้นต้นด้วย `=`
- Function = ฟังก์ชันสำเร็จรูป เช่น `SUM()`
- Formula Bar = ช่องแสดง/แก้ไขสูตร
- Name Box = ช่องระบุ Cell/Range ด้านซ้ายของ Formula Bar

## 1.2 ประเภทข้อมูล

- Text — ข้อความ
- Number — ตัวเลข
- Date — วันที่
- Time — เวลา
- Percentage — เปอร์เซ็นต์
- Currency/Accounting — เงิน
- Boolean — TRUE/FALSE
- Error — เช่น `#N/A`, `#VALUE!`, `#REF!`

---

# 2. การอ้างอิงเซลล์

## Relative Reference

```excel
=A1
```

เมื่อ Copy สูตรลงด้านล่าง `A1` จะเปลี่ยนเป็น `A2`

## Absolute Reference

```excel
=$A$1
```

แถวและคอลัมน์ไม่เปลี่ยนเมื่อ Copy

## Mixed Reference

```excel
=$A1
=A$1
```

- `$A1` ล็อก Column
- `A$1` ล็อก Row

## Range

```excel
A1:A10
A1:C10
```

## หลาย Range

```excel
SUM(A1:A10,C1:C10)
```

## อ้างอิง Sheet อื่น

```excel
=Sheet2!A1
```

ถ้าชื่อ Sheet มีช่องว่าง:

```excel
='Sales Report'!A1
```

---

# 3. ตัวดำเนินการใน Excel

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
=A1*10%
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

---

# 4. เครื่องมือหลักใน Excel

## 4.1 Home

### Clipboard

- Cut
- Copy
- Paste
- Paste Special
- Format Painter

### Font

- Font
- Font Size
- Bold
- Italic
- Underline
- Font Color
- Fill Color
- Borders

### Alignment

- Align Left
- Center
- Align Right
- Top/Middle/Bottom
- Wrap Text
- Merge & Center
- Orientation
- Indent

### Number

- General
- Number
- Currency
- Accounting
- Short Date
- Long Date
- Time
- Percentage
- Fraction
- Scientific
- Increase/Decrease Decimal

### Styles

- Conditional Formatting
- Format as Table
- Cell Styles

### Cells

- Insert
- Delete
- Format

### Editing

- AutoSum
- Fill
- Clear
- Sort & Filter
- Find & Select

---

# 5. Insert

## Tables

### Table

สร้างตารางแบบ Structured Reference

คีย์ลัด:

```text
Ctrl + T
```

## PivotTable

ใช้สรุปข้อมูลจำนวนมาก

ตัวอย่าง:

```text
Rows       = Department
Columns    = Month
Values     = Sales
Filters    = Year
```

## Charts

- Column
- Bar
- Line
- Pie
- Doughnut
- Area
- Scatter
- Bubble
- Radar
- Combo
- Waterfall
- Funnel
- Treemap
- Sunburst
- Histogram
- Pareto
- Box & Whisker
- Map

## Sparklines

- Line
- Column
- Win/Loss

## Illustrations

- Pictures
- Shapes
- Icons
- SmartArt
- Screenshot

---

# 6. Page Layout

- Themes
- Margins
- Orientation
- Size
- Print Area
- Breaks
- Background
- Print Titles
- Scale to Fit
- Gridlines
- Headings

---

# 7. Formulas

เครื่องมือสำคัญ:

- Insert Function
- AutoSum
- Function Library
- Name Manager
- Formula Auditing
- Trace Precedents
- Trace Dependents
- Remove Arrows
- Show Formulas
- Error Checking
- Evaluate Formula
- Watch Window
- Calculation Options

---

# 8. Data

## Sort

เรียงข้อมูล:

- A → Z
- Z → A
- Smallest → Largest
- Largest → Smallest
- Custom Sort

ตัวอย่าง Custom Sort:

```text
Department → A-Z
Salary → Largest to Smallest
```

## Filter

```text
Ctrl + Shift + L
```

ใช้กรองข้อมูลตามเงื่อนไข

## Advanced Filter

ใช้เงื่อนไขซับซ้อนกว่าการ Filter ปกติ

## Text to Columns

ใช้แยกข้อความออกเป็นหลาย Column

ตัวอย่าง:

```text
John,20,Computer
```

สามารถแยกเป็น:

```text
John | 20 | Computer
```

## Remove Duplicates

ลบข้อมูลซ้ำ

## Data Validation

ใช้สร้าง:

- Dropdown
- จำกัดตัวเลข
- จำกัดวันที่
- จำกัดความยาวข้อความ
- Custom Formula

ตัวอย่าง Dropdown:

```text
Pending
Approved
Rejected
```

## What-If Analysis

- Goal Seek
- Scenario Manager
- Data Table

## Forecast Sheet

สร้างการคาดการณ์ข้อมูลตาม Time Series

---

# 9. Review

- Spelling
- Accessibility
- Comments
- Notes
- Protect Sheet
- Protect Workbook
- Allow Edit Ranges

---

# 10. View

- Normal
- Page Break Preview
- Page Layout
- Formula Bar
- Gridlines
- Headings
- Zoom
- Freeze Panes
- Split
- New Window
- Arrange All

## Freeze Panes

ใช้ตรึง:

- แถวบน
- Column ซ้าย
- จุดที่เลือก

---

# 11. Automate

## Macros

ใช้บันทึกและเรียกใช้ขั้นตอนอัตโนมัติ

## Office Scripts

ใช้ TypeScript/JavaScript เพื่อ Automate Excel โดยเฉพาะ Excel บน Microsoft 365

---

# 12. Power Query

Power Query ใช้สำหรับ Import, Clean และ Transform Data

งานที่ทำได้:

- Import CSV
- Import Excel
- Import Folder
- Import Database
- Merge Queries
- Append Queries
- Remove Columns
- Rename Columns
- Change Data Type
- Filter Rows
- Remove Duplicates
- Split Columns
- Replace Values
- Group By
- Pivot Column
- Unpivot Column
- Fill Down
- Fill Up
- Merge Columns
- Extract Text
- Transform Date
- Transform Number

แนวคิดหลัก:

```text
Source
  ↓
Transform
  ↓
Clean
  ↓
Load
```

---

# 13. Power Pivot / Data Model

ใช้สร้าง Data Model และวิเคราะห์ข้อมูลจำนวนมาก

องค์ประกอบ:

- Data Model
- Relationships
- Measures
- Calculated Columns
- DAX
- KPIs
- Hierarchies

ตัวอย่าง DAX:

```DAX
Total Sales = SUM(Sales[Amount])
```

---

# 14. ฟังก์ชันคณิตศาสตร์

## SUM

รวมตัวเลข

```excel
=SUM(A1:A10)
```

## SUMIF

รวมตามเงื่อนไขเดียว

```excel
=SUMIF(A1:A10,"Apple",B1:B10)
```

## SUMIFS

รวมหลายเงื่อนไข

```excel
=SUMIFS(C:C,A:A,"Apple",B:B,">=100")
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

ปัดเศษ

```excel
=ROUND(A1,2)
```

## ROUNDUP

```excel
=ROUNDUP(A1,2)
```

## ROUNDDOWN

```excel
=ROUNDDOWN(A1,2)
```

## MROUND

ปัดเป็นจำนวนเท่าของค่า

```excel
=MROUND(A1,5)
```

## INT

ตัดทศนิยม

```excel
=INT(A1)
```

## TRUNC

ตัดทศนิยม

```excel
=TRUNC(A1,2)
```

## MOD

หาเศษจากการหาร

```excel
=MOD(A1,2)
```

## QUOTIENT

หารเอาเฉพาะจำนวนเต็ม

```excel
=QUOTIENT(A1,3)
```

## POWER

```excel
=POWER(A1,2)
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

สุ่มเลขตามช่วง

```excel
=RANDBETWEEN(1,100)
```

## SUMPRODUCT

คูณข้อมูลเป็นคู่แล้วรวมผล

```excel
=SUMPRODUCT(A2:A10,B2:B10)
```

---

# 15. ฟังก์ชันสถิติ

## AVERAGE

```excel
=AVERAGE(A1:A10)
```

## MEDIAN

```excel
=MEDIAN(A1:A10)
```

## MODE.SNGL

```excel
=MODE.SNGL(A1:A10)
```

## MAX

```excel
=MAX(A1:A10)
```

## MIN

```excel
=MIN(A1:A10)
```

## COUNT

นับ Cell ที่เป็นตัวเลข

```excel
=COUNT(A1:A10)
```

## COUNTA

นับ Cell ที่ไม่ว่าง

```excel
=COUNTA(A1:A10)
```

## COUNTBLANK

```excel
=COUNTBLANK(A1:A10)
```

## COUNTIF

```excel
=COUNTIF(A1:A10,">50")
```

## COUNTIFS

```excel
=COUNTIFS(A:A,"IT",B:B,">=50000")
```

## AVERAGEIF

```excel
=AVERAGEIF(A:A,"IT",B:B)
```

## AVERAGEIFS

```excel
=AVERAGEIFS(C:C,A:A,"IT",B:B,">50000")
```

## LARGE

```excel
=LARGE(A1:A10,3)
```

หาอันดับที่ 3 จากค่ามากสุด

## SMALL

```excel
=SMALL(A1:A10,3)
```

## RANK.EQ

```excel
=RANK.EQ(A1,A1:A10)
```

## PERCENTILE.INC

```excel
=PERCENTILE.INC(A1:A100,0.9)
```

## QUARTILE.INC

```excel
=QUARTILE.INC(A1:A100,3)
```

## STDEV.S

```excel
=STDEV.S(A1:A10)
```

## VAR.S

```excel
=VAR.S(A1:A10)
```

---

# 16. ฟังก์ชัน Logical

## IF

```excel
=IF(A1>=50,"ผ่าน","ไม่ผ่าน")
```

## IFS

```excel
=IFS(
A1>=80,"A",
A1>=70,"B",
A1>=60,"C",
A1>=50,"D",
TRUE,"F"
)
```

## AND

```excel
=AND(A1>=50,B1="Pass")
```

## OR

```excel
=OR(A1>=50,B1="Pass")
```

## NOT

```excel
=NOT(A1="Yes")
```

## XOR

```excel
=XOR(A1,B1)
```

## IFERROR

```excel
=IFERROR(A1/B1,0)
```

## IFNA

```excel
=IFNA(XLOOKUP(E2,A:A,B:B),"ไม่พบข้อมูล")
```

## SWITCH

```excel
=SWITCH(A1,
1,"Low",
2,"Medium",
3,"High",
"Unknown"
)
```

---

# 17. ฟังก์ชัน Text

## CONCAT

```excel
=CONCAT(A1:C1)
```

## CONCATENATE

ฟังก์ชันเก่า:

```excel
=CONCATENATE(A1," ",B1)
```

## TEXTJOIN

```excel
=TEXTJOIN(", ",TRUE,A1:A10)
```

## LEFT

```excel
=LEFT(A1,5)
```

## RIGHT

```excel
=RIGHT(A1,4)
```

## MID

```excel
=MID(A1,3,5)
```

## LEN

```excel
=LEN(A1)
```

## TRIM

ลบช่องว่างส่วนเกิน

```excel
=TRIM(A1)
```

## CLEAN

ลบ Character ที่ไม่สามารถพิมพ์ได้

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
=FIND("@",A1)
```

## SEARCH

ค้นหาตำแหน่งข้อความแบบไม่สน Case

```excel
=SEARCH("excel",A1)
```

## SUBSTITUTE

แทนที่ข้อความ

```excel
=SUBSTITUTE(A1,"old","new")
```

## REPLACE

แทนที่ตามตำแหน่ง

```excel
=REPLACE(A1,1,3,"ABC")
```

## TEXT

จัดรูปแบบตัวเลข/วันที่

```excel
=TEXT(A1,"#,##0.00")
=TEXT(A1,"dd/mm/yyyy")
```

## VALUE

แปลงข้อความเป็นตัวเลข

```excel
=VALUE(A1)
```

## EXACT

เปรียบเทียบข้อความแบบ Case-sensitive

```excel
=EXACT(A1,B1)
```

## CHAR

```excel
=CHAR(65)
```

## CODE

```excel
=CODE(A1)
```

## UNICHAR

```excel
=UNICHAR(9733)
```

## UNICODE

```excel
=UNICODE(A1)
```

## TEXTBEFORE

```excel
=TEXTBEFORE(A1,"@")
```

## TEXTAFTER

```excel
=TEXTAFTER(A1,"@")
```

## TEXTSPLIT

```excel
=TEXTSPLIT(A1,",")
```

---

# 18. ฟังก์ชัน Date & Time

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
=DATE(2026,8,21)
```

## YEAR

```excel
=YEAR(A1)
```

## MONTH

```excel
=MONTH(A1)
```

## DAY

```excel
=DAY(A1)
```

## HOUR

```excel
=HOUR(A1)
```

## MINUTE

```excel
=MINUTE(A1)
```

## SECOND

```excel
=SECOND(A1)
```

## WEEKDAY

```excel
=WEEKDAY(A1,2)
```

## WEEKNUM

```excel
=WEEKNUM(A1,2)
```

## EDATE

เพิ่ม/ลดจำนวนเดือน

```excel
=EDATE(A1,3)
```

## EOMONTH

หาวันสุดท้ายของเดือน

```excel
=EOMONTH(A1,0)
```

## DAYS

```excel
=DAYS(B1,A1)
```

## DATEDIF

คำนวณระยะห่างของวันที่

```excel
=DATEDIF(A1,B1,"Y")
=DATEDIF(A1,B1,"M")
=DATEDIF(A1,B1,"D")
```

## NETWORKDAYS

นับวันทำงาน

```excel
=NETWORKDAYS(A1,B1)
```

## NETWORKDAYS.INTL

กำหนดวันหยุดสุดสัปดาห์เอง

```excel
=NETWORKDAYS.INTL(A1,B1,1)
```

## WORKDAY

หาวันทำงานในอนาคต/อดีต

```excel
=WORKDAY(A1,10)
```

## YEARFRAC

```excel
=YEARFRAC(A1,B1)
```

---

# 19. ฟังก์ชัน Lookup & Reference

## XLOOKUP

แนะนำสำหรับ Excel รุ่นใหม่

```excel
=XLOOKUP(E2,A2:A100,B2:B100,"ไม่พบ")
```

ค้นหาจากขวาไปซ้ายได้ เช่น:

```excel
=XLOOKUP(E2,B2:B100,A2:A100)
```

## VLOOKUP

```excel
=VLOOKUP(E2,A2:D100,4,FALSE)
```

## HLOOKUP

```excel
=HLOOKUP(E2,A1:Z4,4,FALSE)
```

## INDEX

```excel
=INDEX(B2:B100,MATCH(E2,A2:A100,0))
```

## MATCH

```excel
=MATCH(E2,A2:A100,0)
```

## XMATCH

```excel
=XMATCH(E2,A2:A100)
```

## CHOOSE

```excel
=CHOOSE(A1,"A","B","C")
```

## OFFSET

```excel
=OFFSET(A1,2,1)
```

## INDIRECT

```excel
=INDIRECT("A"&A1)
```

## ROW

```excel
=ROW(A10)
```

## COLUMN

```excel
=COLUMN(C1)
```

## ROWS

```excel
=ROWS(A1:A10)
```

## COLUMNS

```excel
=COLUMNS(A1:D1)
```

---

# 20. Dynamic Array

ฟังก์ชันกลุ่มนี้สำคัญมากใน Microsoft 365 / Excel รุ่นใหม่

## FILTER

```excel
=FILTER(A2:C100,C2:C100="IT")
```

## SORT

```excel
=SORT(A2:C100,2,1)
```

## SORTBY

```excel
=SORTBY(A2:C100,C2:C100,-1)
```

## UNIQUE

```excel
=UNIQUE(A2:A100)
```

## SEQUENCE

```excel
=SEQUENCE(10)
```

## RANDARRAY

```excel
=RANDARRAY(10,2,1,100,TRUE)
```

## TAKE

```excel
=TAKE(A1:C100,10)
```

## DROP

```excel
=DROP(A1:C100,1)
```

## CHOOSECOLS

```excel
=CHOOSECOLS(A1:F100,1,3,6)
```

## CHOOSEROWS

```excel
=CHOOSEROWS(A1:F100,1,5,10)
```

## TOCOL

```excel
=TOCOL(A1:C10)
```

## TOROW

```excel
=TOROW(A1:C10)
```

## WRAPROWS

```excel
=WRAPROWS(A1:A12,4)
```

## WRAPCOLS

```excel
=WRAPCOLS(A1:A12,4)
```

## EXPAND

```excel
=EXPAND(A1:C3,5,5,"")
```

---

# 21. ฟังก์ชันใหม่/ขั้นสูง

## LET

ตั้งชื่อตัวแปรภายในสูตร

```excel
=LET(
price,A2,
qty,B2,
price*qty
)
```

## LAMBDA

สร้างฟังก์ชันแบบกำหนดเอง

```excel
=LAMBDA(x,x*2)(10)
```

## MAP

```excel
=MAP(A1:A10,LAMBDA(x,x*2))
```

## REDUCE

```excel
=REDUCE(0,A1:A10,LAMBDA(a,b,a+b))
```

## SCAN

```excel
=SCAN(0,A1:A10,LAMBDA(a,b,a+b))
```

## MAKEARRAY

```excel
=MAKEARRAY(5,5,LAMBDA(r,c,r*c))
```

## BYROW

```excel
=BYROW(A1:C10,LAMBDA(row,SUM(row)))
```

## BYCOL

```excel
=BYCOL(A1:C10,LAMBDA(col,AVERAGE(col)))
```

---

# 22. ฟังก์ชัน Information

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

## ISEVEN

```excel
=ISEVEN(A1)
```

## ISODD

```excel
=ISODD(A1)
```

## CELL

```excel
=CELL("address",A1)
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

# 23. Error ที่พบบ่อย

## #DIV/0!

เกิดจากหารด้วย 0

```excel
=A1/B1
```

ถ้า B1 = 0 จะเกิด Error

แก้:

```excel
=IFERROR(A1/B1,0)
```

## #N/A

หา Data ไม่เจอ

แก้:

```excel
=IFNA(XLOOKUP(E2,A:A,B:B),"ไม่พบ")
```

## #VALUE!

ชนิดข้อมูลไม่ถูกต้อง

## #REF!

Reference ถูกลบหรือไม่ถูกต้อง

## #NAME?

ชื่อ Function/Range ผิด

## #NUM!

ค่าตัวเลขไม่ถูกต้อง

## #SPILL!

Dynamic Array ไม่สามารถกระจายผลลัพธ์ได้ เพราะมีข้อมูลขวาง

---

# 24. สูตรที่ใช้ในงานจริง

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

## รวมตามเดือน

```excel
=SUMIFS(C:C,A:A,">="&DATE(2026,8,1),A:A,"<"&DATE(2026,9,1))
```

## ตรวจสอบข้อมูลซ้ำ

```excel
=COUNTIF(A:A,A2)>1
```

## ตรวจสอบว่าเป็นข้อมูลซ้ำหรือไม่

```excel
=IF(COUNTIF(A:A,A2)>1,"Duplicate","Unique")
```

## ค้นหารหัสสินค้า

```excel
=XLOOKUP(E2,A:A,B:B,"ไม่พบสินค้า")
```

## รวมหลายเงื่อนไข

```excel
=SUMIFS(D:D,A:A,"IT",B:B,">=50000",C:C,"Active")
```

## ดึงข้อมูลตามเงื่อนไข

```excel
=FILTER(A2:D100,D2:D100="Active")
```

## ดึงรายการไม่ซ้ำ

```excel
=UNIQUE(A2:A100)
```

## เรียงจากมากไปน้อย

```excel
=SORT(A2:B100,2,-1)
```

---

# 25. Excel Table และ Structured Reference

สร้าง Table:

```text
Ctrl + T
```

สมมติ Table ชื่อ `Sales`

Column:

```text
Product
Qty
Price
Total
```

สูตร:

```excel
=[@Qty]*[@Price]
```

รวมทั้ง Column:

```excel
=SUM(Sales[Total])
```

อ้างอิง Row ปัจจุบัน:

```excel
=[@Product]
```

---

# 26. Conditional Formatting

ใช้สำหรับ:

- Highlight Cell Rules
- Top/Bottom Rules
- Data Bars
- Color Scales
- Icon Sets
- Duplicate Values
- Custom Formula

ตัวอย่าง Highlight ค่ามากกว่า 100:

```excel
=A1>100
```

ตัวอย่าง Highlight Duplicate:

```excel
=COUNTIF($A:$A,A1)>1
```

ตัวอย่าง Highlight วันหมดอายุ:

```excel
=A1<TODAY()
```

---

# 27. Data Validation

## Dropdown

Data → Data Validation → List

ตัวอย่าง:

```text
Pending,Approved,Rejected
```

## จำกัดคะแนน 0–100

```text
Allow = Whole Number
Minimum = 0
Maximum = 100
```

## Custom

```excel
=AND(A1>=0,A1<=100)
```

---

# 28. PivotTable

ขั้นตอนพื้นฐาน:

```text
1. เตรียมข้อมูล
2. Select Data
3. Insert → PivotTable
4. เลือกตำแหน่ง
5. ลาก Field ลง Rows
6. ลาก Field ลง Columns
7. ลาก Field ลง Values
8. เพิ่ม Filter/Slicer
```

ตัวอย่าง:

```text
Rows:
Department

Values:
Sum of Salary

Filter:
Year
```

---

# 29. PivotChart / Slicer / Timeline

## Slicer

ใช้ Filter PivotTable แบบปุ่ม

## Timeline

ใช้ Filter วันที่ตาม:

- Year
- Quarter
- Month
- Day

## PivotChart

สร้าง Chart จาก PivotTable

---

# 30. Chart ที่เหมาะกับงาน

## Column

เหมาะกับการเปรียบเทียบ

## Bar

เหมาะกับชื่อหมวดหมู่ยาว

## Line

เหมาะกับแนวโน้มตามเวลา

## Pie

เหมาะกับสัดส่วนไม่กี่หมวด

## Scatter

เหมาะกับความสัมพันธ์ของตัวแปร 2 ตัว

## Combo

เหมาะกับข้อมูลที่มี Scale ต่างกัน

ตัวอย่าง:

```text
Sales = Column
Profit % = Line
```

---

# 31. Find & Replace

ค้นหา:

```text
Ctrl + F
```

แทนที่:

```text
Ctrl + H
```

ตัวอย่าง:

```text
ค้นหา: Bangkok
แทนที่: Hat Yai
```

Wildcard:

```text
* = ตัวอักษรจำนวนเท่าใดก็ได้
? = ตัวอักษร 1 ตัว
~ = Escape wildcard
```

ตัวอย่าง:

```text
A*
```

หมายถึงขึ้นต้นด้วย A

---

# 32. Go To

```text
Ctrl + G
```

หรือ:

```text
F5
```

ใช้กระโดดไปยัง:

```text
A100
A1:C100
Sheet2!A1
```

Special:

```text
Ctrl + G → Special
```

เลือก:

- Blanks
- Formulas
- Constants
- Errors
- Visible cells only
- Conditional formatting
- Data validation

---

# 33. Paste Special

```text
Ctrl + Alt + V
```

ความสามารถ:

- Paste All
- Formulas
- Values
- Formats
- Comments/Notes
- Validation
- Column Widths
- Operations

Operations:

```text
Add
Subtract
Multiply
Divide
```

ตัวอย่าง:
ถ้าต้องการเพิ่มทุกค่าด้วย 10

```text
1. ใส่ 10 ใน Cell
2. Copy
3. เลือก Range
4. Paste Special
5. Add
```

---

# 34. Formula Auditing

เครื่องมือ:

- Trace Precedents
- Trace Dependents
- Remove Arrows
- Show Formulas
- Error Checking
- Evaluate Formula
- Watch Window

Show Formulas:

```text
Ctrl + `
```

---

# 35. การป้องกันข้อมูล

## Protect Sheet

ป้องกัน Cell/Sheet

## Protect Workbook

ป้องกันโครงสร้าง Workbook

## Locked Cell

Cell จะถูก Lock เมื่อเปิด Protect Sheet

---

# 36. การพิมพ์

สำคัญ:

- Print Area
- Page Break
- Orientation
- Margins
- Scaling
- Repeat Header Rows
- Fit Sheet on One Page

คีย์ลัด:

```text
Ctrl + P
```

---

# 37. คีย์ลัด Excel ที่สำคัญ

## ไฟล์

```text
Ctrl + N       New Workbook
Ctrl + O       Open
Ctrl + S       Save
F12            Save As
Ctrl + P       Print
Ctrl + W       Close Workbook
Alt + F        File Menu
```

## แก้ไข

```text
Ctrl + X       Cut
Ctrl + C       Copy
Ctrl + V       Paste
Ctrl + Z       Undo
Ctrl + Y       Redo
Delete         Clear Content
Ctrl + A       Select All
```

## ค้นหา

```text
Ctrl + F       Find
Ctrl + H       Replace
Ctrl + G       Go To
F5             Go To
```

## Format

```text
Ctrl + 1       Format Cells
Ctrl + B       Bold
Ctrl + I       Italic
Ctrl + U       Underline
Ctrl + 5       Strikethrough
```

## ตาราง

```text
Ctrl + T       Create Table
Ctrl + Shift + L   Filter
```

## สูตร

```text
Alt + =        AutoSum
F2             Edit Cell
F4             Toggle Absolute Reference
Ctrl + `       Show Formulas
Shift + F3     Insert Function
```

## การกรอกข้อมูล

```text
Ctrl + Enter       Fill selected cells
Ctrl + D           Fill Down
Ctrl + R           Fill Right
Alt + Enter        New line inside Cell
Ctrl + ;           Insert Current Date
Ctrl + Shift + ;   Insert Current Time
```

## Selection

```text
Ctrl + Arrow       ไปสุดขอบ Data Region
Ctrl + Shift + Arrow  Select ถึงสุด Data Region
Shift + Space     Select Row
Ctrl + Space      Select Column
```

## Row / Column

```text
Ctrl + +          Insert
Ctrl + -          Delete
```

## Navigation

```text
Home              ไปต้น Row
Ctrl + Home       ไป A1
Ctrl + End        ไป Cell สุดท้ายที่ใช้
Page Up           เลื่อนขึ้น
Page Down         เลื่อนลง
Alt + Page Up     เลื่อนซ้าย
Alt + Page Down   เลื่อนขวา
```

## Sheet

```text
Shift + F11       New Worksheet
Ctrl + Page Up    Sheet ก่อนหน้า
Ctrl + Page Down  Sheet ถัดไป
```

## Filter

```text
Alt + Down Arrow  เปิด Dropdown ของ Filter
```

---

# 38. F1–F12 ที่ควรรู้

```text
F1   Help
F2   Edit Cell
F3   Paste Name
F4   Repeat / Toggle Absolute Reference
F5   Go To
F6   Switch panes
F7   Spelling
F8   Extend Selection
F9   Calculate
F10  KeyTips
F11  Create Chart
F12  Save As
```

---

# 39. Alt KeyTips

กด:

```text
Alt
```

เพื่อแสดงตัวอักษร KeyTips ของ Ribbon

เหมาะสำหรับคนที่ต้องการใช้ Excel ด้วย Keyboard

---

# 40. สูตร Array แบบเก่า

Excel รุ่นเก่าบางเวอร์ชันต้องใช้:

```text
Ctrl + Shift + Enter
```

เพื่อยืนยัน Array Formula

Excel รุ่นใหม่รองรับ Dynamic Array และไม่จำเป็นต้องใช้ CSE สำหรับสูตร Dynamic Array ส่วนใหญ่

---

# 41. Named Range

สร้างชื่อให้ Range:

```text
Formulas → Name Manager
```

ตัวอย่าง:

```text
TaxRate = 7%
```

แล้วใช้:

```excel
=A1*TaxRate
```

ข้อดี:

- อ่านสูตรง่าย
- ใช้ซ้ำได้
- ลดการอ้างอิง Cell ที่ซับซ้อน

---

# 42. Name Manager

ใช้:

- Create Name
- Edit Name
- Delete Name
- ตรวจสอบ Scope
- ตรวจสอบ Formula

คีย์ลัดที่เกี่ยวข้อง:

```text
Ctrl + F3
```

---

# 43. สูตรสำหรับจัดการข้อมูล

## ลบช่องว่าง

```excel
=TRIM(A1)
```

## รวมข้อความ

```excel
=A1&" "&B1
```

## แยก Email

```excel
=TEXTBEFORE(A1,"@")
```

## ดึง Domain

```excel
=TEXTAFTER(A1,"@")
```

## แยก CSV

```excel
=TEXTSPLIT(A1,",")
```

## ลบข้อมูลซ้ำ

```excel
=UNIQUE(A1:A100)
```

## Filter ข้อมูล

```excel
=FILTER(A2:D100,D2:D100="Active")
```

---

# 44. สูตรสำหรับ Dashboard

ตัวอย่าง KPI:

## Total Sales

```excel
=SUM(Sales[Amount])
```

## Total Orders

```excel
=COUNTA(Sales[OrderID])
```

## Average Order

```excel
=AVERAGE(Sales[Amount])
```

## Max Sale

```excel
=MAX(Sales[Amount])
```

## Min Sale

```excel
=MIN(Sales[Amount])
```

## Growth %

```excel
=(Current-Previous)/Previous
```

---

# 45. สูตรสำหรับเงินเดือน

## เงินเดือนสุทธิ

```excel
=Salary+OT-Bonus-Deduction
```

## OT

```excel
=OT_Hours*OT_Rate
```

## หัก %

```excel
=Salary*DeductionRate
```

---

# 46. สูตรสำหรับนักเรียน

## คะแนนรวม

```excel
=SUM(B2:F2)
```

## ค่าเฉลี่ย

```excel
=AVERAGE(B2:F2)
```

## เกรด

```excel
=IFS(
G2>=80,"A",
G2>=70,"B",
G2>=60,"C",
G2>=50,"D",
TRUE,"F"
)
```

## ผ่าน/ไม่ผ่าน

```excel
=IF(G2>=50,"ผ่าน","ไม่ผ่าน")
```

---

# 47. สูตรสำหรับ Inventory

## มูลค่าสินค้า

```excel
=Qty*UnitPrice
```

## ตรวจ Stock ต่ำ

```excel
=IF(Stock<=ReorderPoint,"สั่งซื้อ","ปกติ")
```

## รวมมูลค่า Stock

```excel
=SUMPRODUCT(QtyRange,PriceRange)
```

---

# 48. สูตรสำหรับ Attendance

## สายหรือไม่

```excel
=IF(TimeIn>TIME(8,30,0),"สาย","ปกติ")
```

## จำนวนวันมา

```excel
=COUNTIF(B2:B31,"มา")
```

## จำนวนวันลา

```excel
=COUNTIF(B2:B31,"ลา")
```

---

# 49. สูตรสำหรับ Project Management

## จำนวนวันที่ใช้

```excel
=EndDate-StartDate
```

## สถานะ

```excel
=IF(TODAY()>EndDate,"Overdue","On Track")
```

## Progress %

```excel
=Completed/Total
```

## Progress Bar

สามารถใช้ Conditional Formatting → Data Bars

---

# 50. Power Query M Functions ที่ควรรู้

ตัวอย่าง:

```powerquery
Table.SelectRows()
Table.SelectColumns()
Table.RemoveColumns()
Table.RenameColumns()
Table.AddColumn()
Table.TransformColumns()
Table.TransformColumnTypes()
Table.Group()
Table.Sort()
Table.Distinct()
Table.Combine()
Table.NestedJoin()
Table.ExpandTableColumn()
Text.Split()
Text.Trim()
Text.Replace()
Text.Upper()
Text.Lower()
Date.Year()
Date.Month()
Date.Day()
```

---

# 51. DAX Functions ที่ควรรู้

## SUM

```DAX
Total Sales = SUM(Sales[Amount])
```

## SUMX

```DAX
Total = SUMX(Sales, Sales[Qty] * Sales[Price])
```

## COUNTROWS

```DAX
Orders = COUNTROWS(Sales)
```

## DISTINCTCOUNT

```DAX
Customers = DISTINCTCOUNT(Sales[CustomerID])
```

## CALCULATE

```DAX
IT Sales =
CALCULATE(
    [Total Sales],
    Department[Name] = "IT"
)
```

## FILTER

```DAX
FILTER(
    Sales,
    Sales[Amount] > 1000
)
```

## DIVIDE

```DAX
Margin =
DIVIDE(
    [Profit],
    [Sales],
    0
)
```

---

# 52. การเลือกเครื่องมือให้เหมาะกับงาน

| งาน | เครื่องมือ |
|---|---|
| รวมตัวเลข | SUM |
| รวมตามเงื่อนไข | SUMIF/SUMIFS |
| นับข้อมูล | COUNT/COUNTA |
| นับตามเงื่อนไข | COUNTIF/COUNTIFS |
| ค้นหาข้อมูล | XLOOKUP |
| ค้นหา Excel รุ่นเก่า | VLOOKUP |
| ค้นหาซับซ้อน | INDEX + MATCH |
| Filter แบบสูตร | FILTER |
| รายการไม่ซ้ำ | UNIQUE |
| เรียงข้อมูลด้วยสูตร | SORT/SORTBY |
| รวมข้อความ | TEXTJOIN |
| แยกข้อความ | TEXTSPLIT |
| จัดการวันที่ | DATE/EDATE/EOMONTH |
| วันทำงาน | NETWORKDAYS/WORKDAY |
| สรุปข้อมูล | PivotTable |
| Dashboard | PivotTable + Chart + Slicer |
| Clean Data | Power Query |
| Data Model | Power Pivot |
| Automation | VBA / Office Scripts |
| สร้างสูตรกำหนดเอง | LAMBDA |

---

# 53. ลำดับการเรียน Excel แนะนำ

```text
Level 1
├── Cell / Row / Column
├── Formatting
├── Basic Formula
└── Basic Shortcut

Level 2
├── IF
├── SUMIF/SUMIFS
├── COUNTIF/COUNTIFS
├── XLOOKUP
├── TEXT Functions
└── Date Functions

Level 3
├── Table
├── Conditional Formatting
├── Data Validation
├── PivotTable
└── Charts

Level 4
├── Dynamic Array
├── FILTER
├── UNIQUE
├── SORT
├── LET
└── LAMBDA

Level 5
├── Power Query
├── Power Pivot
├── DAX
├── VBA
└── Office Scripts
```

---

# 54. สูตรที่ควรจำเป็นอันดับแรก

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

=FILTER()
=SORT()
=SORTBY()
=UNIQUE()

=LEFT()
=RIGHT()
=MID()
=LEN()
=TRIM()
=TEXT()
=TEXTJOIN()
=TEXTBEFORE()
=TEXTAFTER()
=TEXTSPLIT()

=TODAY()
=NOW()
=DATE()
=YEAR()
=MONTH()
=DAY()
=EDATE()
=EOMONTH()
=NETWORKDAYS()

=ROUND()
=ROUNDUP()
=ROUNDDOWN()
=ABS()
=MOD()
=SUMPRODUCT()
```

---

# 55. Cheat Sheet สั้นที่สุด

```text
Ctrl + S          Save
Ctrl + C          Copy
Ctrl + V          Paste
Ctrl + X          Cut
Ctrl + Z          Undo
Ctrl + Y          Redo
Ctrl + F          Find
Ctrl + H          Replace
Ctrl + T          Table
Ctrl + 1          Format Cells
Ctrl + G          Go To
Ctrl + P          Print
Ctrl + Home       A1
Ctrl + End        Last Used Cell
Ctrl + Arrow      Jump Data Region
Ctrl + Shift + L  Filter
Ctrl + ;          Current Date
Ctrl + Shift + ;  Current Time
Alt + =           AutoSum
F2                Edit Cell
F4                Absolute Reference
F5                Go To
F7                Spelling
F9                Calculate
F11               Chart
F12               Save As
```

---

# 56. หมายเหตุเรื่องเวอร์ชัน Excel

ฟังก์ชันบางตัวมีเฉพาะ Excel รุ่นใหม่ / Microsoft 365 หรือมีความแตกต่างระหว่างเวอร์ชัน เช่น:

- XLOOKUP
- XMATCH
- FILTER
- SORT
- SORTBY
- UNIQUE
- SEQUENCE
- RANDARRAY
- TEXTBEFORE
- TEXTAFTER
- TEXTSPLIT
- TAKE
- DROP
- CHOOSECOLS
- CHOOSEROWS
- TOCOL
- TOROW
- LET
- LAMBDA
- MAP
- REDUCE
- SCAN
- MAKEARRAY
- BYROW
- BYCOL

หากนำเอกสารนี้ไปสร้างเว็บไซต์ ควรเก็บข้อมูลแต่ละ Function พร้อม `minimum_version`, `category`, `syntax`, `example`, `description`, `difficulty` และ `tags`

---

# 57. โครงสร้างฐานข้อมูลที่แนะนำสำหรับเว็บไซต์ Excel Knowledge Base

```text
categories
├── formulas
├── shortcuts
├── tools
├── charts
├── pivot-table
├── power-query
├── power-pivot
├── office-scripts
└── vba

functions
├── id
├── name
├── category_id
├── syntax
├── description
├── example
├── example_result
├── version
├── difficulty
└── tags

shortcuts
├── id
├── name
├── windows_key
├── mac_key
├── category
└── description

tools
├── id
├── name
├── menu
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

# 58. แนวทางต่อยอดเป็นเว็บไซต์

เว็บไซต์สามารถแบ่งเป็น:

```text
Home
│
├── Excel Tools
│   ├── Formula Reference
│   ├── Shortcut Reference
│   ├── Data Tools
│   ├── Chart Guide
│   └── PivotTable Guide
│
├── Formula
│   ├── Math
│   ├── Logical
│   ├── Text
│   ├── Date & Time
│   ├── Lookup
│   ├── Statistical
│   ├── Dynamic Array
│   └── Advanced
│
├── Shortcut
│   ├── Windows
│   └── Mac
│
├── Tools
│   ├── Power Query
│   ├── Power Pivot
│   ├── Data Validation
│   ├── Conditional Formatting
│   └── PivotTable
│
└── Blog
    ├── Excel Tips
    ├── Formula Tutorials
    ├── Dashboard
    ├── Automation
    └── Productivity
```

---

# 59. สิ่งที่ควรเพิ่มในฐานข้อมูลในอนาคต

เพื่อให้เว็บไซต์มีคุณค่ามากกว่าเว็บรวมสูตรทั่วไป ควรเพิ่ม:

1. Formula Generator
2. Formula Explainer
3. Formula Error Checker
4. Excel Shortcut Search
5. Interactive Formula Examples
6. Excel File Templates
7. Dashboard Templates
8. Invoice Templates
9. Budget Templates
10. Attendance Templates
11. Inventory Templates
12. Grade Calculator
13. VAT Calculator
14. Salary Calculator
15. Date Calculator
16. Text Cleaner
17. CSV Converter
18. Excel Formula Translator
19. Excel → SQL Converter
20. Excel → JSON Converter
21. AI Excel Assistant
22. Power Query Recipe Library
23. DAX Function Reference
24. VBA Snippet Library
25. Office Scripts Snippet Library

---

# 60. สรุป

Excel สามารถแบ่งความรู้หลักออกเป็น 8 กลุ่ม:

```text
1. Basic Excel
2. Formulas & Functions
3. Data Management
4. Visualization
5. PivotTable
6. Power Query / Power Pivot
7. Automation
8. Productivity / Shortcuts
```

ถ้าจะสร้างเว็บไซต์ Excel Knowledge Base ให้เน้น 4 ส่วนเป็น MVP ก่อน:

```text
Formula Search
      +
Shortcut Search
      +
Excel Tools Guide
      +
Excel Tips / Blog
```

จากนั้นจึงเพิ่ม:

```text
Formula Generator
      ↓
Template Library
      ↓
Power Query / DAX
      ↓
AI Excel Assistant
```

เอกสารนี้ตั้งใจให้เป็น "โครงสร้างฐาน" สำหรับนำไปแตกเป็นบทความและข้อมูลใน Database ต่อ ไม่ควรถือว่าเป็นรายชื่อฟังก์ชัน Excel ทุกฟังก์ชันแบบ 100% เพราะ Microsoft เพิ่มและเปลี่ยนฟังก์ชันตามรุ่น/แพลตฟอร์ม
