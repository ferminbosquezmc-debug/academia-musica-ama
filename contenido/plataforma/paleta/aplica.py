import re,json,sys,os,shutil,hashlib
sys.path.insert(0,os.path.dirname(__file__)); from analiza import analiza,TAG
OLD2NEW={'F57C00':'F07C1B','FFD21F':'F2C41B','2E9E4F':'3FAE4A','2AA7E8':'3FB6E8','283593':'4B4FC4','8E3BB8':'9B4FD1'}
NOTE=['E5312B','F07C1B','F2C41B','3FAE4A','3FB6E8','4B4FC4','9B4FD1']
def L(h):
  h=h.lstrip('#');h=''.join(c*2 for c in h) if len(h)==3 else h;c=[int(h[i:i+2],16)/255 for i in (0,2,4)];c=[x/12.92 if x<=.03928 else ((x+.055)/1.055)**2.4 for x in c];return .2126*c[0]+.7152*c[1]+.0722*c[2]
def cr(a,b):
  x,y=L(a),L(b);return (max(x,y)+.05)/(min(x,y)+.05)
NTXT={c:'#000' for c in NOTE}; NTXT['4B4FC4']='#fff'; NTXT['9B4FD1']='#fff'
def transforma(s):
  out=s; cambios=0; letras=0; color_txt=[]
  for o,n in OLD2NEW.items():
    out,k=re.subn('#'+o,'#'+n,out,flags=re.I); cambios+=k
  # letra sobre una figura de color de nota: el <text> inmediatamente siguiente toma NTXT
  els=[(m.start(),m.end(),m.group(2),m.group(3)) for m in TAG.finditer(out) if not m.group(1)]
  rep=[]
  for i,(a,b,tag,at) in enumerate(els):
    f=re.search(r'fill="#([0-9A-Fa-f]{6})"',at)
    if tag in('rect','circle','ellipse') and f and f.group(1).upper() in NOTE and i+1<len(els) and els[i+1][2]=='text':
      ta=els[i+1][3]; tf=re.search(r'fill="(#[0-9A-Fa-f]{3,6}|white|black)"',ta)
      want=NTXT[f.group(1).upper()]
      cur={'white':'#fff','black':'#000'}.get(tf.group(1).lower(),tf.group(1)) if tf else None
      if tf and cr(cur,f.group(1))<4.5:
        rep.append((els[i+1][0],els[i+1][1],tf.group(0),'fill="'+want+'"'))
    if tag=='text':
      tf=re.search(r'fill="#([0-9A-Fa-f]{6})"',at)
      if tf and tf.group(1).upper() in NOTE: color_txt.append(tf.group(1).upper())
  for a,b,old,new in sorted(rep,reverse=True):
    seg=out[a:b].replace(old,new,1); out=out[:a]+seg+out[b:]; letras+=1
  return out,cambios,letras,color_txt
if __name__=='__main__':
  r=json.load(open(sys.argv[1])); modo=sys.argv[2]; RESP=sys.argv[3] if len(sys.argv)>3 else None
  tot={}; ct=[]
  for f in r['full']:
    s=open(f,encoding='utf8').read(); t,c,l,cx=transforma(s)
    if cx: ct.append((f,cx))
    tot[f]=(c,l)
    if modo=='aplicar' and t!=s:
      d=os.path.join(RESP,f); os.makedirs(os.path.dirname(d),exist_ok=True)
      if not os.path.exists(d): shutil.copy2(f,d)
      open(f,'w',encoding='utf8').write(t)
  print('archivos',len(tot),'| colores cambiados',sum(v[0] for v in tot.values()),'| letras ajustadas a NTXT',sum(v[1] for v in tot.values()))
  print('textos escritos en color de nota (revisar contraste):',len(ct),[ (x[0].split('/')[-1],sorted(set(x[1]))) for x in ct][:12])
