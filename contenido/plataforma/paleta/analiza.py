import re,glob,json,sys
OLD={'F57C00':'Re','FFD21F':'Mi','2E9E4F':'Fa','2AA7E8':'Sol','283593':'La','8E3BB8':'Si'}
NAME={'DO':'Do','RE':'Re','MI':'Mi','FA':'Fa','SOL':'Sol','LA':'La','SI':'Si','C':'Do','D':'Re','E':'Mi','F':'Fa','G':'Sol','A':'La','B':'Si'}
def note(t):
  t=t.strip(); m=re.fullmatch(r'(DO|RE|MI|FA|SOL|LA|SI|Do|Re|Mi|Fa|Sol|La|Si|[A-G])\s*[♯♭#b]?\d?(m|7|maj7|m7|°|dim)?(\s*·\s*[A-G][♯♭#]?)?',t)
  return NAME.get(m.group(1).upper()) if m else None
TAG=re.compile(r'<(/?)(\w+)([^>]*?)(/?)>([^<]*)')
def cx_(tag,a):
  g=lambda k:(re.search(r'\b'+k+r'="(-?[\d.]+)"',a) or [0,None])[1]
  if g('cx'):return float(g('cx'))
  if tag in('text','tspan') and g('x'):return float(g('x'))
  if g('x') and g('width'):return float(g('x'))+float(g('width'))/2
  if g('x1') and g('x2') and g('x1')==g('x2'):return float(g('x1'))
  return None
def analiza(s):
  els=[(m.start(),m.group(2),m.group(3),m.group(5)) for m in TAG.finditer(s) if not m.group(1)]
  texts=[(i,note(e[3])) for i,e in enumerate(els) if e[1] in('text','tspan') and e[3].strip()]
  occ=[]
  for i,(pos,tag,attrs,_) in enumerate(els):
    for h in OLD:
      if re.search('#'+h,attrs,re.I):
        near=[n for j,n in texts if abs(j-i)<=3 and j!=i]+([note(els[i][3])] if tag in('text','tspan') else [])
        x=cx_(tag,attrs) if 'transform="translate' not in attrs else None
        col=[note(e[3]) for j,e in enumerate(els) if x is not None and e[1] in('text','tspan') and cx_(e[1],e[2]) is not None and abs(cx_(e[1],e[2])-x)<=3]
        col=[n for n in col if n]
        ok=OLD[h] in near or (len(set(col))==1 and col[0]==OLD[h])
        occ.append((i,h,tag,ok,[n for n in near if n]+col))
  return els,occ
if __name__=='__main__':
  files=sorted(f for f in glob.glob('*_img/*.svg')+glob.glob('publicada/**/*.svg',recursive=True) if re.search('|'.join(OLD),open(f,encoding='utf8').read(),re.I))
  res={}
  for f in files:
    s=open(f,encoding='utf8').read(); _,occ=analiza(s)
    ok=sum(o[3] for o in occ); res[f]=(ok,len(occ))
  full=[f for f,(a,b) in res.items() if a==b]; none=[f for f,(a,b) in res.items() if a==0]; part=[f for f,(a,b) in res.items() if 0<a<b]
  print('total',len(res),'| todas las ocurrencias junto a su nota:',len(full),'| ninguna:',len(none),'| mixtas:',len(part))
  json.dump({'full':full,'none':none,'part':part,'res':res},open(sys.argv[1],'w'))
