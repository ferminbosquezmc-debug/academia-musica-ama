"""Modelo de referencia local, datos ficticios. No conexión ni persistencia."""
from decimal import Decimal, ROUND_HALF_UP
from fractions import Fraction
D=Decimal

def calcular(k,p,i,t,defensa=False,incidencias=False):
    if (len(k),len(p),len(i))!=(6,24,6): raise ValueError('Cantidad de evidencias incorrecta')
    vals=[*k,*p,*i,t]
    def nota(v):
        if v is None: return None
        if isinstance(v,bool): raise ValueError('Nota inválida')
        x=D(str(v))
        if not x.is_finite() or not 0<=x<=100 or x!=x.quantize(D('.01')): raise ValueError('Nota inválida: 0–100, máximo 2 decimales')
        return Fraction(x)
    n=[nota(v) for v in vals]
    done=sum(v is not None for v in n)
    if done!=37: return {'estado':'pendiente','evidencias':done,'nota_final':None,'certificado':False}
    K=sum(n[:6])/6; P=sum(n[6:30])/24; I=sum(n[30:36])/6; T=n[36]
    g=K/5+P*3/10+I*3/10+T/5
    shown=(D(g.numerator)/D(g.denominator)).quantize(D('.01'),rounding=ROUND_HALF_UP)
    estado='aprobado_academicamente' if g>=80 and T>=80 and defensa and not incidencias else 'requiere_revision_o_recuperacion'
    return {'estado':estado,'evidencias':done,'nota_final':str(shown),'umbral_global_alcanzado':g>=80,'certificado':False}

if __name__=='__main__':
    def run(k=80,p=80,i=80,t=80,defensa=True,incidencias=False): return calcular([k]*6,[p]*24,[i]*6,t,defensa,incidencias)
    assert run()['estado']=='aprobado_academicamente'
    assert run(100,100,100,79)['estado']=='requiere_revision_o_recuperacion'
    assert run(79,79,79,80)['umbral_global_alcanzado']==False
    assert run(defensa=False)['estado']=='requiere_revision_o_recuperacion'
    assert run(incidencias=True)['estado']=='requiere_revision_o_recuperacion'
    assert run(p=None)['nota_final'] is None
    assert run(p=0)['evidencias']==37
    assert run(90,85,88,92)['nota_final']=='88.30'
    assert run(79.99,80,79.99,80)['nota_final']=='80.00' and not run(79.99,80,79.99,80)['umbral_global_alcanzado']
    assert not run(100,100,100,100)['certificado']
    for invalid in [-1,101,float('nan'),float('inf'),True,80.001]:
        try: run(t=invalid)
        except ValueError: pass
        else: raise AssertionError('Nota inválida aceptada')
    try: calcular([80]*5,[80]*24,[80]*6,80,True)
    except ValueError: pass
    else: raise AssertionError('Cantidad inválida aceptada')
    print('17 pruebas de cálculo y validación superadas; no emite certificados.')
