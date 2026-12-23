import zipfile, html
from pathlib import Path
items=[
('name','Sayma Mansoori'),
('sub','Software Developer | Front-End Developer'),
('meta','Kotdwara, Uttarakhand | +91 8923548024 | mansoorisayma551@gmail.com'),
('head','Professional Summary'),
('body','Computer Science graduate with hands-on experience building responsive web interfaces and role-based applications using React, JavaScript and Tailwind CSS. Experienced in integrating REST APIs and working with JWT authentication, Redux Toolkit and MySQL. Seeking an entry-level software development role.'),
('head','Experience'),
('role','Software Development Intern | StratosAlly'),
('date','Jul 2026 - Present'),
('bullet','Developed QuantiFyd, a placement readiness portal for students and university stakeholders.'),
('bullet','Built reusable React components, responsive dashboards and role-specific navigation for students, faculty, administrators and placement users.'),
('bullet','Integrated REST APIs and worked with JWT authentication, protected routes, Redux Toolkit and MySQL-backed data.'),
('bullet','Implemented course progress, assessments and student performance reporting features.'),
('role','Web Developer Intern'),
('date','Jan 2024 - Apr 2024'),
('bullet','Assisted with developing web pages using HTML, CSS and JavaScript.'),
('bullet','Supported basic testing and gained experience with development workflows.'),
('head','Projects'),
('role','QuantiFyd | Placement Readiness Portal'),
('body','Built role-based dashboards, protected routes and API-connected features using React, Tailwind CSS, Redux Toolkit, Node.js, Express.js and MySQL. Developed during the StratosAlly internship.'),
('role','Sign Language to Text Converter | Major Project'),
('body','Contributed to planning, interface design and basic logic for converting sign-language gestures into readable text.'),
('role','Internet Download Manager | Minor Project'),
('body','Contributed to download logic and interface implementation, testing and debugging. Gained exposure to networking and file handling.'),
('head','Education'),
('role','B.Tech, Computer Science & Engineering'),
('body','THDC Institute of Hydropower Engineering & Technology | 2021 - 2024 | 71%'),
('role','Diploma, Computer Science'),
('body','Government Polytechnic, Kotdwara | 2019 - 2021 | 78.18%'),
('head','Technical Skills'),
('body','Front end: React, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Redux Toolkit'),
('body','Backend and data: Node.js, Express.js, MySQL, REST API integration, JWT authentication, role-based access control'),
('body','Other: C, C++, Java, C# (basic); Figma (basic), VS Code, Microsoft Excel, Microsoft Word'),
('head','Certifications and Languages'),
('body','Web Developer Internship Completion Certificate (2024)'),
('body','Virtual Lab Hands-on Workshop, THDCIHET (2023)'),
('body','Hackveda Certified Web Developer Interview Quiz (2023)'),
('body','Languages: Hindi, English')]
styles={'name':(42,'17344D',True,0,30),'sub':(25,'245678',True,0,30),'meta':(20,'374151',False,0,100),'head':(26,'17344D',True,130,45),'role':(22,'172D40',True,65,10),'date':(19,'475569',False,0,25),'body':(21,'222222',False,0,40),'bullet':(21,'222222',False,0,35)}
ps=[]
for kind,txt in items:
 s,c,b,bef,aft=styles[kind]
 indent='<w:ind w:left="220" w:hanging="160"/>' if kind=='bullet' else ''
 if kind=='bullet': txt='•  '+txt
 keep='<w:keepNext/>' if kind in ('head','role','date') else ''
 ps.append(f'<w:p><w:pPr>{keep}<w:spacing w:before="{bef}" w:after="{aft}" w:line="250" w:lineRule="auto"/>{indent}</w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="{s}"/><w:color w:val="{c}"/>{"<w:b/>" if b else ""}</w:rPr><w:t xml:space="preserve">{html.escape(txt)}</w:t></w:r></w:p>')
xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+''.join(ps)+'<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="720" w:bottom="720" w:left="900" w:right="900"/></w:sectPr></w:body></w:document>'
with zipfile.ZipFile('Sayma_Mansoori_Improved_CV.docx','w',zipfile.ZIP_DEFLATED) as z:
 z.writestr('[Content_Types].xml','<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
 z.writestr('_rels/.rels','<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
 z.writestr('word/document.xml',xml)
print('Created CV')
