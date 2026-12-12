from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

GREEN = RGBColor(31, 122, 80)
DARK = RGBColor(24, 53, 42)
LIGHT = RGBColor(244, 247, 245)
PALE = RGBColor(221, 242, 230)
GRAY = RGBColor(115, 129, 120)
WHITE = RGBColor(255, 255, 255)

def add_title(slide, title, subtitle=None):
    box = slide.shapes.add_textbox(Inches(0.7), Inches(0.55), Inches(12), Inches(0.7))
    p = box.text_frame.paragraphs[0]
    p.text = title
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = DARK
    if subtitle:
        s = slide.shapes.add_textbox(Inches(0.72), Inches(1.18), Inches(11.8), Inches(0.45))
        sp = s.text_frame.paragraphs[0]
        sp.text = subtitle
        sp.font.size = Pt(16)
        sp.font.color.rgb = GRAY

def add_text(slide, text, left, top, width, height, size=18, color=DARK, bullet=False):
    box = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = box.text_frame
    tf.word_wrap = True
    for i, line in enumerate(text.split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = line
        p.font.size = Pt(size)
        p.font.color.rgb = color
        p.space_after = Pt(8)
        if bullet:
            p.text = "• " + p.text

def add_card(slide, left, top, width, height, title, body, fill=WHITE):
    card = slide.shapes.add_shape(1, Inches(left), Inches(top), Inches(width), Inches(height))
    card.fill.solid()
    card.fill.fore_color.rgb = fill
    card.line.color.rgb = PALE
    add_text(slide, title, left + 0.25, top + 0.25, width - 0.5, 0.45, 16, GREEN)
    add_text(slide, body, left + 0.25, top + 0.75, width - 0.5, height - 0.9, 14, DARK)

def base_slide():
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    bg = slide.background.fill
    bg.solid()
    bg.fore_color.rgb = LIGHT
    return slide

slide = base_slide()
title = slide.shapes.add_textbox(Inches(0.8), Inches(1.7), Inches(11.7), Inches(1.2))
p = title.text_frame.paragraphs[0]
p.text = "EcoCollect"
p.font.size = Pt(46)
p.font.bold = True
p.font.color.rgb = GREEN
add_text(slide, "E-Waste Collection Mobile Application", 0.82, 2.85, 11, 0.5, 24, DARK)
add_text(slide, "React Native / Expo / Android", 0.82, 3.45, 11, 0.5, 18, GRAY)
add_text(slide, "Project presentation", 0.82, 5.9, 11, 0.4, 14, GREEN)

slide = base_slide()
add_title(slide, "Problem and Solution")
add_card(slide, 0.7, 1.7, 5.7, 4.4, "Problem", "• E-waste disposal is difficult to organize\n• Users need clear pickup details\n• Pickup progress is often unclear")
add_card(slide, 6.9, 1.7, 5.7, 4.4, "Solution", "• Register e-waste items\n• Request an address-based pickup\n• Track a clear request lifecycle\n• Keep records locally", PALE)

slide = base_slide()
add_title(slide, "Functional Requirements")
add_card(slide, 0.7, 1.7, 3.8, 4.5, "Registration", "Category\nItem name\nQuantity")
add_card(slide, 4.75, 1.7, 3.8, 4.5, "Pickup", "Address\nPreferred date\nUnique request ID")
add_card(slide, 8.8, 1.7, 3.8, 4.5, "Tracking", "Requested\nConfirmed\nCollected")

slide = base_slide()
add_title(slide, "Non-Functional Requirements")
requirements = [
    ("Usability", "Simple and readable mobile interface"),
    ("Compatibility", "Runs on Android with Expo"),
    ("Reliability", "Persists requests on the device"),
    ("Validation", "Rejects incomplete or invalid values"),
    ("Testability", "Separates validation and storage logic"),
]
for i, (title, body) in enumerate(requirements):
    left = 0.7 + (i % 2) * 6.05
    top = 1.7 + (i // 2) * 1.55
    add_card(slide, left, top, 5.75, 1.25, title, body)

slide = base_slide()
add_title(slide, "Registration Screen - Wireframe")
phone = slide.shapes.add_shape(5, Inches(4.55), Inches(1.45), Inches(4.25), Inches(5.45))
phone.fill.solid()
phone.fill.fore_color.rgb = WHITE
phone.line.color.rgb = PALE
add_text(slide, "Register e-waste", 5.0, 1.75, 3.3, 0.45, 20, DARK)
add_text(slide, "[ Mobile ] [ Battery ] [ Computer ]", 5.0, 2.35, 3.4, 0.5, 13, GREEN)
add_text(slide, "Item name\n[ Samsung phone ]", 5.0, 3.0, 3.35, 0.8, 14, DARK)
add_text(slide, "Quantity  Address  Date", 5.0, 4.05, 3.35, 0.5, 14, DARK)
button = slide.shapes.add_shape(1, Inches(5.0), Inches(5.15), Inches(3.35), Inches(0.7))
button.fill.solid()
button.fill.fore_color.rgb = GREEN
button.line.color.rgb = GREEN
add_text(slide, "Request pickup", 5.0, 5.35, 3.35, 0.3, 16, WHITE)
button.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER

slide = base_slide()
add_title(slide, "Request Tracking - Wireframe")
add_card(slide, 0.75, 1.65, 7.0, 1.35, "EW-12345678 | Samsung phone", "Mobile phones | Qty: 1\nPickup: 2026-12-20", PALE)
add_card(slide, 0.75, 3.25, 7.0, 1.35, "Status", "Requested -> Confirmed -> Collected")
add_card(slide, 8.2, 1.65, 4.35, 4.4, "Profile", "EW\nE-Waste User\nCommunity recycler")

slide = base_slide()
add_title(slide, "System Architecture")
add_card(slide, 0.7, 2.1, 3.2, 2.0, "React Native UI", "Screens, forms, cards, and bottom tabs")
add_card(slide, 5.05, 2.1, 3.2, 2.0, "App Logic", "Validation and request status lifecycle")
add_card(slide, 9.4, 2.1, 3.2, 2.0, "AsyncStorage", "Local JSON records under @ewaste_requests")
add_text(slide, "UI  -->  App Logic  -->  AsyncStorage", 3.1, 5.25, 7.2, 0.5, 21, GREEN)

slide = base_slide()
add_title(slide, "Testing Strategy")
add_card(slide, 0.7, 1.65, 5.75, 4.4, "Unit-Level Tests", "Missing item name\nQuantity below 1\nComplete valid request")
add_card(slide, 6.9, 1.65, 5.75, 4.4, "Integration-Level Tests", "Save a request\nReload saved requests\nCompare persisted record")

slide = base_slide()
add_title(slide, "Test Results")
add_card(slide, 0.75, 1.7, 3.7, 3.8, "Test Suites", "1 passed\n0 failed", PALE)
add_card(slide, 4.8, 1.7, 3.7, 3.8, "Tests", "4 passed\n0 failed", PALE)
add_card(slide, 8.85, 1.7, 3.7, 3.8, "TypeScript", "No app errors\nTest types configured", PALE)
add_text(slide, "Command: npm test -- --runInBand", 0.8, 6.05, 11.8, 0.4, 16, GREEN)

slide = base_slide()
add_title(slide, "Android Demo and Future Work")
add_card(slide, 0.7, 1.65, 5.75, 4.25, "Android Demo", "npm install\nnpm start\nOpen in Expo Go or Android emulator")
add_card(slide, 6.9, 1.65, 5.75, 4.25, "Future Enhancements", "Authentication\nCloud database\nPhoto capture\nGPS location\nCollector assignment")

prs.save("E_Waste_App_Presentation.pptx")
