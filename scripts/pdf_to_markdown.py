"""Converte um capítulo do e-book (PDF exportado do Word) em Markdown.
Uso: python3 scripts/pdf_to_markdown.py capitulo.pdf saida.md [--indent] [--plain-headings]
(--indent: PDFs cujos parágrafos começam com recuo de primeira linha, ex.: Abertura)   (requer: pip install pymupdf)
Revise sempre o resultado contra o PDF original."""
import fitz,glob,sys
d=fitz.open(sys.argv[1])
SOURCE_HIGHLIGHTS='--source-highlights' in sys.argv
CHAPTER_TWO='--chapter-two' in sys.argv
def page_lines(pg):
    spans=[]
    highlights=[(x['rect'], { (1.,0.,1.):'magenta', (1.,1.,0.):'yellow', (0.,1.,1.):'cyan', (0.,1.,0.):'green' }.get(tuple(x['fill'] or ()))) for x in pg.get_drawings() if x['type']=='f'] if SOURCE_HIGHLIGHTS else []
    char_spans=[s for b in pg.get_text('rawdict')['blocks'] for l in b.get('lines',[]) for s in l['spans']] if SOURCE_HIGHLIGHTS else []
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines',[]):
            for s in l['spans']:
                if s['text'].strip()=='' : continue
                if SOURCE_HIGHLIGHTS:
                    raw=next((r for r in char_spans if r['bbox']==s['bbox']), None)
                    if raw:
                        parts=[]; tone=None; text=''
                        for ch in raw['chars']:
                            box=fitz.Rect(ch['bbox']); point=( (box.x0+box.x1)/2, (box.y0+box.y1)/2 )
                            next_tone=next((t for rect,t in highlights if t and rect.contains(point)), None)
                            if next_tone!=tone:
                                if text: parts.append(f'<mark data-tone="{tone}">{text}</mark>' if tone else text)
                                text=''; tone=next_tone
                            text+=ch['c']
                        if text: parts.append(f'<mark data-tone="{tone}">{text}</mark>' if tone else text)
                        s=dict(s,text=''.join(parts))
                spans.append(s)
    spans.sort(key=lambda s:(round(s['bbox'][1]),s['bbox'][0]))
    lines=[]
    for s in spans:
        yc=(s['bbox'][1]+s['bbox'][3])/2
        for L in lines:
            if abs(L['y']-yc)<3: L['spans'].append(s); break
        else: lines.append({'y':yc,'spans':[s]})
    for L in lines: L['spans'].sort(key=lambda s:s['bbox'][0])
    lines.sort(key=lambda L:L['y'])
    return lines
import re
NUM=re.compile(r'^\d+(\.\d+)*\.$')
FULL=530      # list/heading continuation
PFULL=543.3   # justified paragraph lines end exactly at the right margin
INDENT='--indent' in sys.argv  # paragraphs start with a first-line indent (x≈89)
PLAIN_HEADINGS='--plain-headings' in sys.argv  # revised chapter: short bold headings without numbering
if PLAIN_HEADINGS: PFULL=544.1  # right margin of the revised PDF export
if CHAPTER_TWO: PFULL=530  # compact paragraphs in the author's Chapter 2 export
items=[]  # flatten lines across pages
for pi,pg in enumerate(d):
    for L in page_lines(pg):
        items.append((pi+1,L))

def span_text(spans, skip_first=False):
    out=[];prev_bold=None
    ss=spans[1:] if skip_first else spans
    for s in ss:
        t=s['text']
        b='Bold' in s['font']
        out.append((b,t))
    return out

def runs_to_md(runs):
    # merge consecutive same-bold runs, wrap bold
    res='';buf=[];cur=None
    def flush():
        nonlocal res
        if not buf: return
        txt=''.join(buf)
        if cur:
            core=txt.strip()
            if core:
                lead=txt[:len(txt)-len(txt.lstrip())]; trail=txt[len(txt.rstrip()):]
                res+=lead+'**'+core+'**'+trail
            else: res+=txt
        else: res+=txt
    for b,t in runs:
        if b!=cur: flush(); buf.clear(); cur=b
        buf.append(t)
    flush()
    return res

blocks=[]  # dicts: type, runs(list), level, x1
skip_book_title=True
for pno,L in items:
    s=L['spans']; x0=s[0]['bbox'][0]; x1=s[-1]['bbox'][2]
    first=re.sub(r'<[^>]+>', '', s[0]['text']).strip(); size=round(s[0]['size'])
    if skip_book_title and size==24: skip_book_title=False; continue
    prev=blocks[-1] if blocks else None
    if first in ('•', '\uf0b7') and 'Symbol' in s[0]['font']:
        blocks.append({'t':'li','lvl':0,'runs':span_text(s,True),'x1':x1,'ok':True}); continue
    if first=='o' and 'Courier' in s[0]['font']:
        blocks.append({'t':'li','lvl':1,'runs':span_text(s,True),'x1':x1}); continue
    numbered=re.match(r'^(\d+(?:\.\d+)*\.)\s+', s[0]['text'])
    if (NUM.match(first) and len(s)>1) or numbered:
        number=numbered.group(1) if numbered else first
        heading_spans=([dict(s[0], text=s[0]['text'][numbered.end():])]+s[1:]) if numbered else s[1:]
        depth=number.count('.')
        if size==10 and depth==1 and 'Bold' not in s[0]['font']:
            blocks.append({'t':'ol','num':number,'runs':span_text(heading_spans),'x1':x1}); continue
        blocks.append({'t':'h','num':number,'depth':depth,'runs':span_text(heading_spans),'x1':x1}); continue
    if PLAIN_HEADINGS and first.startswith('Título:'):
        blocks.append({'t':'p','runs':span_text(s),'x1':x1}); continue
    if PLAIN_HEADINGS and x0<60 and size==10 and first[0].isupper() and all('Bold' in sp['font'] for sp in s) and len(''.join(sp['text'] for sp in s))<80 and (not first.rstrip().endswith(('?', '.', ':')) or (CHAPTER_TWO and first.strip()=='O que é fairness?')):
        depth=4 if not CHAPTER_TWO or not any(b['t']=='h' and b['num']=='1.5.' for b in blocks) else 3
        blocks.append({'t':'h','num':'','depth':depth,'runs':span_text(s),'x1':x1}); continue
    if PLAIN_HEADINGS and x0<60 and first.startswith(('Isso altera profundamente a relação entre seres humanos e tecnologia.', 'Os algoritmos reorganizam padrões aprendidos', 'O conceito de organizações data-driven', 'Os usuários raramente percebem:', 'De fato, existe conveniência nesse modelo.', 'Porque, em uma sociedade capaz de automatizar', 'Durante um dia, observe:')):
        # Paragraph starts verified against both author-supplied PDFs; some preceding lines are justified to the margin.
        blocks.append({'t':'p','runs':span_text(s),'x1':x1}); continue
    # continuation or paragraph
    if INDENT and 85<=x0<=95 and size<=12:
        blocks.append({'t':'p','runs':span_text(s),'x1':x1}); continue
    if INDENT and size>=20:
        blocks.append({'t':'h','num':'','depth':2,'runs':span_text(s),'x1':x1}); continue
    if prev and prev['t'] in('li','ol','h') and x0>=85 :
        sep='  \n' if prev['t']!='h' and (prev['x1']<FULL or 'Bold' in s[0]['font']) else ' '
        prev['runs'].append((False,sep)); prev['runs']+=span_text(s); prev['x1']=x1; continue
    if prev and prev['t']=='p' and (INDENT or prev['x1']>=PFULL):
        prev['runs'].append((False,' ')); prev['runs']+=span_text(s); prev['x1']=x1; continue
    blocks.append({'t':'p','runs':span_text(s),'x1':x1})

def clean(t): return re.sub(r'[ \t]+',' ',t).replace(' **','** ').strip() if False else re.sub(r'[ \t]+(?!\n)',' ',t).strip()
out=[];last=None
for b in blocks:
    txt=runs_to_md(b['runs'])
    txt=re.sub(r'\*\*(\s*)\*\*',r'\1',txt)
    txt='\n'.join(re.sub(r'[ \t]+',' ',l).strip() for l in txt.split('\n'))
    txt=txt.replace('\n','  \n') if '  \n' not in txt else re.sub(r'(?<! )\n','  \n',txt)
    if b['t']=='h':
        txt=txt.replace('**','')
        hashes='#'*min(b['depth'],6)
        out.append(('h',f"{hashes} {b['num']} {txt}".replace('  ',' ')))
    elif b['t']=='li':
        out.append(('li',('  ' if b['lvl'] else '')+'- '+txt.replace('  \n','  \n    ')))
    elif b['t']=='ol':
        out.append(('ol',f"{b['num']} {txt}"))
    else: out.append(('p',txt))
md=[]
for i,(t,txt) in enumerate(out):
    if md and not (t in('li','ol') and out[i-1][0]==t): md.append('')
    md.append(txt)
open(sys.argv[2],'w').write('\n'.join(md)+'\n')
