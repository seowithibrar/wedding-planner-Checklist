"""Builds the free 4-page checklist: python products/free-checklist/build.py"""
import pathlib, subprocess

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent.parent / 'public' / 'downloads' / 'wedding-planning-checklist.pdf'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

TIMELINE = [
    ('12+ Months Before', ['Set an overall wedding budget', 'Create a preliminary guest list to understand required venue capacity', 'Choose a wedding date and book your venue', 'Start researching photographers and other high-demand vendors']),
    ('9-11 Months Before', ['Book your photographer, videographer and caterer', 'Choose your wedding party', 'Begin shopping for a wedding dress (allow 6-9 months for it to be made)', 'Reserve a room block for out-of-town guests']),
    ('6-8 Months Before', ['Order invitations and save-the-dates', 'Book florist, entertainment and officiant', 'Plan the ceremony structure with your officiant', 'Register for gifts']),
    ('4-5 Months Before', ['Finalize menu and cake tasting', 'Book hair and makeup trials', 'Arrange transportation for the wedding day', 'Purchase wedding bands']),
    ('2-3 Months Before', ['Send invitations with an RSVP date 4-5 weeks before the wedding', 'Finalize the seating chart as RSVPs arrive', 'Confirm final headcount with your caterer', 'Obtain your marriage license (check the waiting period where you marry)']),
    ('1 Month Before', ['Confirm final details and timing with every vendor', 'Finalize the day-of timeline', 'Do a final dress fitting', 'Prepare final vendor payments and tips in marked envelopes']),
    ('Final Week', ['Confirm arrival times and delivery windows', 'Pack for the honeymoon', 'Delegate day-of tasks to your wedding party', 'Rehearse the ceremony']),
    ('Wedding Day', ['Hand payment envelopes to a trusted person', 'Keep the emergency kit and vendor contacts close', 'Eat breakfast and drink water', 'Ask someone to collect gifts and personal items']),
]

def stage(title, tasks):
    items = ''.join(f'<li><span></span>{t}</li>' for t in tasks)
    return f'<section><h2>{title}</h2><ul>{items}</ul></section>'

def table(headers, rows, height):
    head = ''.join(f'<th style="width:{w}%">{h}</th>' for h, w in headers)
    row = f'<tr style="height:{height}px">' + '<td></td>' * len(headers) + '</tr>'
    return f'<table><tr>{head}</tr>{row * rows}</table>'

def page(heading, body):
    return f'<div class="page"><header><h1>{heading}</h1></header>{body}<footer>weddingplanningchecklists.org</footer></div>'

pages = [
    page('Wedding Planning Checklist', '<p class="meta">Names: ______________________ &nbsp; Wedding date: ______________ &nbsp; Budget: ______________</p>' + ''.join(stage(*s) for s in TIMELINE[:4])),
    page('The Final Months', ''.join(stage(*s) for s in TIMELINE[4:])),
    page('Vendors and Payments',
         '<h2>Vendor contacts</h2>' + table([('Vendor', 18), ('Name', 24), ('Phone', 22), ('Email', 36)], 10, 30)
         + '<h2>Payment tracker</h2>' + table([('Vendor', 28), ('Amount due', 18), ('Due date', 18), ('Paid on', 18), ('Method', 18)], 10, 30)),
    page('Notes and Deadlines', table([('Deadline', 20), ('Task or note', 80)], 24, 33)),
]

CSS = '''
@page { size: letter; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: "Segoe UI", Arial, sans-serif; color: #1a1a1a; font-size: 12.5px; }
.page { width: 8.5in; height: 10.99in; padding: .55in .65in; position: relative; overflow: hidden; page-break-after: always; }
.page:last-child { page-break-after: auto; }
h1 { font-family: Georgia, serif; font-size: 26px; border-bottom: 3px solid #b76e79; padding-bottom: 8px; margin-bottom: 14px; }
h2 { font-size: 14px; color: #8f4a56; margin: 14px 0 7px; }
.meta { color: #475569; }
ul { list-style: none; }
li { display: flex; gap: 10px; align-items: flex-start; padding: 5px 0; }
li span { width: 13px; height: 13px; border: 1.5px solid #8f4a56; border-radius: 3px; flex: none; margin-top: 2px; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #d8c3c7; padding: 4px 7px; text-align: left; }
th { background: #fcecf0; font-size: 11.5px; }
footer { position: absolute; bottom: .3in; left: .65in; font-size: 10px; color: #8b8b8b; }
'''

source = HERE / 'checklist.html'
source.write_text(f'<!doctype html><meta charset="utf-8"><title>Wedding Planning Checklist</title><style>{CSS}</style>{"".join(pages)}', encoding='utf-8')
subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', f'--print-to-pdf={OUT}', source.as_uri()], check=True, timeout=120)
source.unlink()
print(OUT, OUT.stat().st_size, 'bytes')
