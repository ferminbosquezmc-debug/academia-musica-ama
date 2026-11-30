/* G1-16 · fase A (orden AMA-ML-05A): colores de nota en una sola fuente, NCOL/NTXT, con los valores de AMA_VISUAL_STANDARD.md §2.
   Letra: negra (contraste ≥ 4,5:1), blanca sobre LA y SI. Uso: node subir_paleta.js IN OUT  (idempotente)
   Después: subir_piloto.js y subir_mastil.js, que vuelven a insertar piloto.js e instrumento.js (ya leen NCOL). */
const fs = require('fs'); const [IN, OUT] = process.argv.slice(2); let t = fs.readFileSync(IN, 'utf8');
const NUEVO = "const NCOL={Do:'#E5312B',Re:'#F07C1B',Mi:'#F2C41B',Fa:'#3FAE4A',Sol:'#3FB6E8',La:'#4B4FC4',Si:'#9B4FD1'},NTXT={'#E5312B':'#000','#F07C1B':'#000','#F2C41B':'#000','#3FAE4A':'#000','#3FB6E8':'#000','#4B4FC4':'#fff','#9B4FD1':'#fff'},";
const VIEJO = "const NCOL={Do:'#E5312B',Re:'#F57C00',Mi:'#FFD21F',Fa:'#2E9E4F',Sol:'#2AA7E8',La:'#283593',Si:'#8E3BB8'},NTXT={'#E5312B':'#fff','#F57C00':'#1A1A1A','#FFD21F':'#1A1A1A','#2E9E4F':'#1A1A1A','#2AA7E8':'#1A1A1A','#283593':'#fff','#8E3BB8':'#fff'},";
const n = t.split(NUEVO).length - 1, v = t.split(VIEJO).length - 1;
if (n + v !== 1) throw new Error('Esperaba una sola definición de NCOL/NTXT (nueva ' + n + ', antigua ' + v + ')');
if (v) t = t.replace(VIEJO, NUEVO);
fs.writeFileSync(OUT, t); console.log('ok', OUT, v ? 'paleta actualizada' : 'ya estaba');
