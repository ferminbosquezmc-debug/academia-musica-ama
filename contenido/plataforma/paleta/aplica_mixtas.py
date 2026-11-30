"""G1-16 · láminas mixtas (orden AMA-ML-05C). Cambia SOLO los elementos que identifican notas:
   - los que van junto a la etiqueta de su misma nota (analiza.py);
   - las cabezas de nota (ellipse) en el pentagrama;
   - todos en J1_santos y AMA_cifrado_compases (pulsos con el color de la nota del acorde) y en Personajes_AMA (personajes y franja de las notas).
   Se conservan grados (1, 3, 5, 8, ♭7), dedos, bombo, voces y funciones armónicas.
   Letras sobre una figura de nota cambiada (o DO junto a su nombre) con contraste < 4,5:1 → NTXT. Idempotente. Uso: python3 aplica_mixtas.py r.json simular|aplicar RESPALDO"""
import re,json,sys,os,shutil
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from analiza import analiza,OLD,TAG,note
from aplica import OLD2NEW,NTXT,cr
TODAS={'J1_santos.svg','AMA_cifrado_compases.svg','Personajes_AMA.svg'}
def procesa(f,s):
  els,occ=analiza(s); todo=os.path.basename(f) in TODAS
  cambia={i for i,h,tag,ok,_ in occ if ok or tag=='ellipse' or todo}
  allel=[(m.start(),m.end(),m.group(2),m.group(3)) for m in TAG.finditer(s) if not m.group(1)]
  rep=[];cuenta=0;letras=0
  for i in sorted(cambia):
    a,b,tag,at=allel[i]; seg=s[a:b]
    for o,n in OLD2NEW.items(): seg,k=re.subn('#'+o,'#'+n,seg,flags=re.I); cuenta+=k
    rep.append((a,b,seg))
  for i,(a,b,tag,at) in enumerate(allel):
    if tag not in('rect','circle','ellipse') or i+1>=len(allel) or allel[i+1][2]!='text': continue
    f2=re.search(r'fill="#([0-9A-Fa-f]{6})"',at); 
    if not f2: continue
    hx=f2.group(1).upper(); nu=OLD2NEW.get(hx)
    if i in cambia and nu: col=nu
    elif hx=='E5312B' and note(s[allel[i+1][1]:s.find('<',allel[i+1][1])])=='Do': col=hx
    else: continue
    ta=allel[i+1][3]; tf=re.search(r'fill="(#[0-9A-Fa-f]{3,6}|white|black)"',ta)
    if not tf: continue
    cur={'white':'#fff','black':'#000'}.get(tf.group(1).lower(),tf.group(1))
    if cr(cur,col)<4.5: rep.append((allel[i+1][0],allel[i+1][1],s[allel[i+1][0]:allel[i+1][1]].replace(tf.group(0),'fill="'+NTXT[col]+'"',1))); letras+=1
  for a,b,seg in sorted(rep,reverse=True): s=s[:a]+seg+s[b:]
  quedan=len(occ)-len(cambia)
  return s,cuenta,letras,quedan
if __name__=='__main__':
  r=json.load(open(sys.argv[1])); modo=sys.argv[2]; RESP=sys.argv[3]; T=[0,0,0]
  for f in r['part']:
    s=open(f,encoding='utf8').read(); t,c,l,q=procesa(f,s); T[0]+=c;T[1]+=l;T[2]+=q
    if modo=='aplicar' and t!=s:
      d=os.path.join(RESP,f); os.makedirs(os.path.dirname(d),exist_ok=True)
      if not os.path.exists(d): shutil.copy2(f,d)
      open(f,'w',encoding='utf8').write(t)
  print('mixtas',len(r['part']),'| colores de nota cambiados',T[0],'| letras ajustadas',T[1],'| usos conservados (otra función)',T[2])
