"""(Option Google) Construit suivi-collecte.xlsx à partir de _colonnes.json (voir generer.mjs)."""
import json, datetime
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.formatting.rule import FormulaRule
from openpyxl.worksheet.datavalidation import DataValidation

spec = json.load(open('../_colonnes.json', encoding='utf-8'))
cols, ZONES, CIBLES, TOTAL = spec['cols'], spec['ZONES'], spec['CIBLES_ZONE'], spec['CIBLE_TOTALE']
Q = {q['n']: q for q in spec['questions']}
col = {c['key']: L(i + 1) for i, c in enumerate(cols)}
R = lambda k: f"Réponses!${col[k]}:${col[k]}"

TERRE, BAOBAB, MIEL, SABLE = '5C1A16', '2E4B3C', 'F3D3A0', 'F3E9DF'
head = Font(bold=True, color='FFFFFF'); hfill = PatternFill('solid', fgColor=BAOBAB)
tfill = PatternFill('solid', fgColor=TERRE); sfill = PatternFill('solid', fgColor=SABLE)
thin = Side(style='thin', color='E7D9CC'); box = Border(left=thin, right=thin, top=thin, bottom=thin)
red = PatternFill('solid', bgColor='F6C9C0', fgColor='F6C9C0'); green = PatternFill('solid', bgColor='D5E8D9', fgColor='D5E8D9')

wb = Workbook()
ws = wb.active; ws.title = 'Suivi'
ws.sheet_view.showGridLines = False

def title(r, text):
    ws.cell(r, 1, text).font = Font(bold=True, size=13, color='FFFFFF')
    for c in range(1, 9): ws.cell(r, c).fill = tfill
def header(r, labels):
    for i, t in enumerate(labels):
        c = ws.cell(r, 1 + i, t); c.font = head; c.fill = hfill; c.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True); c.border = box
def cell(r, c, v, fmt=None, bold=False, fill=None):
    x = ws.cell(r, c, v); x.border = box; x.alignment = Alignment(horizontal='center' if c > 1 else 'left', vertical='center', wrap_text=True)
    if fmt: x.number_format = fmt
    if bold: x.font = Font(bold=True)
    if fill: x.fill = fill
    return x

ws['A1'] = 'HATUA Research & Impact · Suivi de la collecte : De Kinshasa aux études à l’étranger'; ws['A1'].font = Font(bold=True, size=15, color=TERRE)
ws['A2'] = 'Ce tableau se calcule tout seul à partir de l’onglet « Réponses ». Ne rien saisir ici, sauf les cases jaunes (cibles).'; ws['A2'].font = Font(italic=True, color='6B5A55')
ws.column_dimensions['A'].width = 34
for c in 'BCDEFGH': ws.column_dimensions[c].width = 16

# 1. Progression
title(4, '1 · Progression globale')
rows = [('Réponses reçues', f"=MAX(0,COUNTA(Réponses!$A:$A)-1)", '0'), ('Objectif', TOTAL, '0'), ('Avancement', '=B5/B6', '0%'), ('Reste à collecter', '=MAX(0,B6-B5)', '0'),
        ('Reçues ces 7 derniers jours', f"=COUNTIFS({R('date')},\">=\"&(TODAY()-7))", '0'), ('Rythme nécessaire (par semaine)', '=IF(B8=0,0,ROUNDUP(B8/MAX(1,ROUNDUP((DATE(2027,5,31)-TODAY())/7,0)),0))', '0')]
for i, (a, b, f) in enumerate(rows):
    cell(5 + i, 1, a, bold=True); cell(5 + i, 2, b, f)
ws['B6'].fill = PatternFill('solid', fgColor='FFF2CC'); ws['C10'] = '← pour finir le 31 mai 2027'; ws['C10'].font = Font(italic=True, color='6B5A55')

# 2. Par zone
r0 = 13; title(r0, '2 · Par zone de destination (aucune zone ne doit dominer)')
header(r0 + 1, ['Zone', 'Cible', 'Reçues', '% de la cible', 'Part du total', 'Alerte'])
zones = list(ZONES.keys())
for i, z in enumerate(zones):
    r = r0 + 2 + i
    cell(r, 1, z, bold=True); c = cell(r, 2, CIBLES[z], '0'); c.fill = PatternFill('solid', fgColor='FFF2CC')
    cell(r, 3, f"=COUNTIFS({R('zone')},A{r})", '0'); cell(r, 4, f"=IF(B{r}=0,0,C{r}/B{r})", '0%'); cell(r, 5, f"=IF($B$5=0,0,C{r}/$B$5)", '0%')
    cell(r, 6, f'=IF($B$5<30,"(trop tôt)",IF(E{r}>0.45,"Zone trop dominante",IF(D{r}>=1,"Cible atteinte : réorienter l’effort",IF(D{r}<0.3,"En retard","OK"))))')
rt = r0 + 2 + len(zones)
cell(rt, 1, 'Total', bold=True, fill=sfill); cell(rt, 2, f"=SUM(B{r0+2}:B{rt-1})", '0', True, sfill); cell(rt, 3, f"=SUM(C{r0+2}:C{rt-1})", '0', True, sfill); cell(rt, 4, f"=IF(B{rt}=0,0,C{rt}/B{rt})", '0%', True, sfill)
ws.conditional_formatting.add(f"F{r0+2}:F{rt-1}", FormulaRule(formula=[f'OR(F{r0+2}="Zone trop dominante",F{r0+2}="En retard")'], fill=red))
ws.conditional_formatting.add(f"F{r0+2}:F{rt-1}", FormulaRule(formula=[f'F{r0+2}="OK"'], fill=green))

def cross(r0, text, qkey, qn, opts, note=None):
    title(r0, text)
    labels = ['Zone'] + [o.split(' (')[0] if len(o) > 26 else o for o in opts] + ['Total']
    header(r0 + 1, labels); ws.row_dimensions[r0 + 1].height = 48
    for i, z in enumerate(zones):
        r = r0 + 2 + i; cell(r, 1, z, bold=True)
        for j, o in enumerate(opts):
            crit = o if qkey == 'Q1' else o + '*'
            cell(r, 2 + j, f'=COUNTIFS({R("zone")},$A{r},{R(qkey)},"{crit.replace(chr(34), chr(34)*2)}")', '0')
        cell(r, 2 + len(opts), f"=SUM(B{r}:{L(1+len(opts))}{r})", '0', True)
    rt = r0 + 2 + len(zones); cell(rt, 1, 'Total', bold=True, fill=sfill)
    for j in range(len(opts) + 1): cell(rt, 2 + j, f"=SUM({L(2+j)}{r0+2}:{L(2+j)}{rt-1})", '0', True, sfill)
    cell(rt + 1, 1, 'Part du total', bold=True)
    for j in range(len(opts) + 1): cell(rt + 1, 2 + j, f"=IF(${L(2+len(opts))}{rt}=0,0,{L(2+j)}{rt}/${L(2+len(opts))}{rt})", '0%')
    if note: ws.cell(rt + 2, 1, note).font = Font(italic=True, color='6B5A55')
    return rt + 1

# 3. Zone x genre
g_opts = Q[1]['options']; r = 22
end = cross(r, '3 · Par zone et par genre (viser au moins 40 % de chaque côté)', 'Q1', 1, g_opts, 'Alerte : ci-dessous, genre sous-représenté (dès 30 réponses).')
ra = end + 3
cell(ra, 1, 'Équilibre femmes / hommes', bold=True)
cell(ra, 2, f'=IF($B$5<30,"(trop tôt)",IF(MIN(B{end-1},C{end-1})/MAX(1,B{end-1}+C{end-1})<0.4,"Déséquilibre : cibler le genre sous-représenté","OK"))')
ws.merge_cells(start_row=ra, start_column=2, end_row=ra, end_column=5)
ws.conditional_formatting.add(f"B{ra}", FormulaRule(formula=[f'LEFT(B{ra},3)="Déséq"'], fill=red))
ws.conditional_formatting.add(f"B{ra}", FormulaRule(formula=[f'B{ra}="OK"'], fill=green))

# 4. Zone x section humanités
r = ra + 3
end = cross(r, '4 · Par zone et par section suivie aux humanités (la « filière » d’origine)', 'Q8', 8, Q[8]['options'], 'Une section ne devrait pas dépasser ~35 % du total : voir la ligne « Part du total ».')
# 5. Zone x domaine d'études
r = end + 3
end = cross(r, '5 · Par zone et par domaine d’études à l’étranger', 'Q13', 13, Q[13]['options'])
# 6. Hebdo
r = end + 3; title(r, '6 · Rythme hebdomadaire (de décembre 2026 à fin mai 2027)')
header(r + 1, ['Semaine (ISO)', 'Début', 'Reçues', 'Cumul', 'Cumul visé', 'Écart'])
d = datetime.date(2026, 11, 30)
for i in range(27):
    rr = r + 2 + i; iso = d.isocalendar(); lab = f"{iso[0]}-S{iso[1]:02d}"
    cell(rr, 1, lab, bold=True); cell(rr, 2, d, 'dd/mm/yyyy'); cell(rr, 3, f'=COUNTIFS({R("semaine")},A{rr})', '0')
    cell(rr, 4, f'=SUM($C${r+2}:C{rr})', '0'); cell(rr, 5, f'=ROUND({TOTAL}*{i+1}/27,0)', '0'); cell(rr, 6, f'=D{rr}-E{rr}', '+0;-0;0')
    d += datetime.timedelta(days=7)
ws.conditional_formatting.add(f"F{r+2}:F{r+28}", FormulaRule(formula=[f'AND(F{r+2}<0,A{r+2}<=TEXT(TODAY(),"yyyy")&"-S"&TEXT(ISOWEEKNUM(TODAY()),"00"))'], fill=red))
ws.freeze_panes = 'A4'

# Réponses
wr = wb.create_sheet('Réponses')
for i, c in enumerate(cols):
    x = wr.cell(1, i + 1, c['header']); x.font = head; x.fill = hfill; x.alignment = Alignment(wrap_text=True, vertical='center')
    wr.column_dimensions[L(i + 1)].width = 14 if i < 4 else 24
wr.row_dimensions[1].height = 45; wr.freeze_panes = 'E2'
wr.cell(1, len(cols) + 2, 'Les réponses arrivent ici automatiquement (script Google). Ne pas changer l’ordre des colonnes.').font = Font(italic=True, color='6B5A55')

# Saisie manuelle (réponses papier / WhatsApp) : listes déroulantes sur les colonnes à choix unique
for q in spec['questions']:
    key = f"Q{q['n']}"
    if q['n'] in (1, 3, 8, 13):
        dv = DataValidation(type='list', formula1='"' + ','.join(o for o in q['options'] if ',' not in o) + '"', allow_blank=True)
        wr.add_data_validation(dv); dv.add(f"{col[key]}2:{col[key]}1000")
dz = DataValidation(type='list', formula1='"' + ','.join(zones) + '"', allow_blank=True); wr.add_data_validation(dz); dz.add(f"{col['zone']}2:{col['zone']}1000")

wt = wb.create_sheet('Témoignages')
for i, t in enumerate(['Date', 'Choix', 'Contact (conservé séparément des réponses)', 'Statut (à contacter / contacté / enregistré / refus)', 'Autorisation d’image signée ?']):
    x = wt.cell(1, i + 1, t); x.font = head; x.fill = hfill; x.alignment = Alignment(wrap_text=True); wt.column_dimensions[L(i + 1)].width = 34
wt.freeze_panes = 'A2'

wm = wb.create_sheet('Ambassadeurs')
for i, t in enumerate(['Code source (dans le lien ?s=)', 'Nom', 'Pays / zone', 'Contact', 'Date de début', 'Réponses reçues', 'Objectif', 'Remarques']):
    x = wm.cell(1, i + 1, t); x.font = head; x.fill = hfill; x.alignment = Alignment(wrap_text=True); wm.column_dimensions[L(i + 1)].width = 24
for rr in range(2, 61):
    wm.cell(rr, 6, f'=IF(A{rr}="","",COUNTIFS({R("source")},A{rr}))'); 
wm['A2'] = 'ex. fr-01'; wm['B2'] = '(exemple : à remplacer)'; wm['G2'] = 15
wm.freeze_panes = 'A2'

wb.save('suivi-collecte.xlsx'); print('ok')
