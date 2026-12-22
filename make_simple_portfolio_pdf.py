from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from xml.sax.saxutils import escape

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="ProjectTitle", fontSize=13, leading=17, textColor=colors.HexColor("#176b78"), spaceBefore=12, spaceAfter=4))
styles["BodyText"].leading = 15
story = []
def add(text, style="BodyText"):
    story.append(Paragraph(text, styles[style]))
def link(url, label):
    return f'<a href="{escape(url)}" color="#176b78">{escape(label)}</a>'

add("Sayma | Portfolio brief", "Title")
add("Full Stack Developer", "Heading2")
add("I build responsive web applications using React, JavaScript, Node.js, Express and MongoDB.")
add("Remote / Worldwide")
add("Contact", "Heading2")
add(link("mailto:mansoorisayma551@gmail.com", "mansoorisayma551@gmail.com"))
add(link("https://github.com/sugar60", "github.com/sugar60"))
add("Skills", "Heading2")
add("React, JavaScript, HTML, CSS, Node.js, Express, MongoDB, Git, GitHub, Redux, Vite")
add("Selected projects", "Heading2")
projects = [
    ("QuantiFyd Placement Portal", "A placement portal for managing student placement activities.", "QuantiFyd-Placement-Portal-", "https://quantifyd-placement.vercel.app/"),
    ("Redux Todo App", "A to-do application using Redux for state management.", "redux-todo-app", "https://redux-todo-app-two-chi.vercel.app"),
    ("Login Screen", "A login screen interface project.", "loginscreen", "https://loginscreen-alpha.vercel.app"),
    ("Portfolio", "A personal developer portfolio website.", "portfolio", "https://portfolio-for-myself1.vercel.app"),
]
for title, description, repo, demo in projects:
    add(title, "ProjectTitle")
    add(description)
    add(link("https://github.com/sugar60/" + repo, "GitHub") + " &nbsp; | &nbsp; " + link(demo, "Live demo"))
doc = SimpleDocTemplate("output/pdf/sayma-simple-portfolio-brief.pdf", leftMargin=55, rightMargin=55, topMargin=38, bottomMargin=35, title="Sayma Portfolio Brief", author="Sayma")
doc.build(story)
