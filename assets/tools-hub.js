
(()=>{
'use strict';
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
const D={
gobuster:{name:'Gobuster',intro:'Enumeración web, DNS, VHOST, fuzz, S3, GCS y TFTP · Gobuster 3.8.2. Prácticas en localhost y objetivos autorizados.',setup:'gobuster --version',options:[["Versión", "gobuster --version", "Muestra versión instalada."], ["Ayuda general", "gobuster help", "Enumera los siete modos."], ["Ayuda de directorios", "gobuster help dir", "Consulta flags de enumeración web."], ["Ayuda DNS", "gobuster help dns", "Consulta flags DNS."], ["Ayuda VHOST", "gobuster help vhost", "Consulta flags de virtual hosts."], ["Ayuda fuzz", "gobuster help fuzz", "Consulta FUZZ y cuerpo."], ["Ayuda S3", "gobuster help s3", "Consulta enumeración de buckets S3."], ["Ayuda GCS", "gobuster help gcs", "Consulta enumeración de buckets GCS."], ["Ayuda TFTP", "gobuster help tftp", "Consulta enumeración de archivos TFTP."], ["Servidor local", "python3 -m http.server 8765 --bind 127.0.0.1", "Inicia servidor en loopback desde directorio de prueba."], ["Crear wordlist", "printf \"admin\\ndocs\\nlogin\\n\" > /tmp/cw-rutas.txt", "Crea un diccionario pequeño."], ["Directorios locales", "gobuster dir -u http://127.0.0.1:8765 -w /tmp/cw-rutas.txt -t 2", "Enumera rutas del laboratorio."], ["Extensiones", "gobuster dir -u http://127.0.0.1:8765 -w /tmp/cw-rutas.txt -x txt,html -t 2", "Añade extensiones."], ["Filtro por códigos", "gobuster dir -u http://127.0.0.1:8765 -w /tmp/cw-rutas.txt -s 200,301,403 -t 2", "Muestra estados seleccionados."], ["Guardar resultados", "gobuster dir -u http://127.0.0.1:8765 -w /tmp/cw-rutas.txt -o /tmp/cw-resultados.txt -t 2", "Guarda hallazgos."], ["Reducir ritmo", "gobuster dir -u http://127.0.0.1:8765 -w /tmp/cw-rutas.txt -t 1 -d 500ms", "Limita solicitudes."], ["Fuzz de rutas", "gobuster fuzz -u http://127.0.0.1:8765/FUZZ -w /tmp/cw-rutas.txt -t 2", "Sustituye FUZZ en rutas."], ["Reanudar wordlist", "gobuster dir -u http://127.0.0.1:8765 -w /tmp/cw-rutas.txt --wordlist-offset 2 -t 2", "Continúa desde posición indicada."], ["Depurar", "gobuster dir -u http://127.0.0.1:8765 -w /tmp/cw-rutas.txt --debug -t 2", "Inspecciona problemas de la ejecución."], ["Examinar cabeceras", "gobuster help dir", "Consulta cookies, autenticación y cabeceras."], ["Exclusión de tamaños", "gobuster help dir", "Revisa --exclude-length."], ["Wildcard DNS", "gobuster help dns", "Revisa --wildcard y --check-cname."], ["Dominio VHOST", "gobuster help vhost", "Revisa --append-domain y --domain."], ["Body HTTP", "gobuster help fuzz", "Revisa --body/-B."], ["Salida silenciosa", "gobuster dir -u http://127.0.0.1:8765 -w /tmp/cw-rutas.txt -q -t 2", "Evita ruido de terminal."], ["Sin barra de progreso", "gobuster dir -u http://127.0.0.1:8765 -w /tmp/cw-rutas.txt --no-progress -t 2", "Útil para informes."]]},

metasploit:{name:'Metasploit Framework',intro:'Framework modular de pentesting: búsqueda, auxiliares, explotación en laboratorio, payloads, sesiones, base de datos y evidencias. Referencia msfconsole 6.5.7-dev.',setup:'msfconsole -v',options:[
['Versión','msfconsole -v','Confirma la versión instalada.'],['Ayuda de arranque','msfconsole --help','Opciones de inicio.'],['Inicio limpio','msfconsole -q','Consola sin banner.'],['Ayuda interna','help','Lista comandos disponibles.'],['Búsqueda de auxiliares','search type:auxiliary name:scanner','Filtra por categoría y nombre.'],['Buscar por CVE','search cve:2021 type:exploit','Consulta módulos sin ejecutarlos.'],['Ver módulo','info auxiliary/scanner/portscan/tcp','Inspecciona finalidad y referencias.'],['Seleccionar módulo','use auxiliary/scanner/portscan/tcp','Entra en el contexto de escaneo.'],['Opciones','show options','Identifica parámetros requeridos.'],['Opciones avanzadas','show advanced','Muestra parámetros adicionales.'],['Escaneo local','set RHOSTS 127.0.0.1','Restringe el objetivo al equipo local.'],['Puertos locales','set PORTS 22,80,443','Define puertos del escáner TCP.'],['Ejecución auxiliar','run','Ejecuta solo después de configurar el escáner local.'],['Volver','back','Sale del contexto del módulo.'],['Sesiones','sessions -l','Enumera sesiones activas.'],['Trabajos','jobs','Consulta trabajos.'],['Base de datos','db_status','Comprueba conexión.'],['Proyectos','workspace','Lista workspaces.'],['Nmap integrado local','db_nmap -sT -p 22,80,443 127.0.0.1','Escaneo local con registro si la base de datos está conectada.'],['Registro','spool informe-msf.txt','Guarda salida para informe.'],['Detener registro','spool off','Finaliza la captura de salida.'],['Scripts','help resource','Consulta ejecución de scripts .rc.'],['Depuración','debug','Obtiene información de diagnóstico.'],['Guardar datos','db_export informe-lab.xml','Exporta evidencias de laboratorio.']]},
sqlmap:{name:'sqlmap',intro:'Auditoría de inyección SQL en aplicaciones propias: GET/POST, detección, técnicas, evidencias y mitigación. Basado en sqlmap 1.10.10#stable.',setup:'sqlmap --version',options:[
['Ayuda básica','sqlmap -h','Sintaxis esencial.'],['Ayuda avanzada','sqlmap -hh','Opciones de la versión instalada.'],['Dependencias','sqlmap --dependencies','Verifica dependencias opcionales.'],['GET local','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id --level=1 --risk=1 --batch','Detección en aplicación local deliberadamente vulnerable.'],['POST local','sqlmap -u "http://127.0.0.1:8000/login" --data="usuario=demo&clave=demo" -p usuario --level=1 --risk=1 --batch','Comprueba un campo POST con datos sintéticos.'],['Solicitud guardada','sqlmap -r peticion-lab.txt -p id --batch','Reproduce una petición propia guardada.'],['Técnicas acotadas','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id --technique=BE --batch','Boolean-based y error-based.'],['Motor SQL','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id -b --batch','Identifica el banner del motor.'],['Base actual','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id --current-db --batch','Consulta la base de datos actual del laboratorio.'],['Registro HTTP','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id -t trafico-sqlmap.txt --batch','Registra el tráfico de la prueba.'],['Informe JSON','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id --report-json=informe.json --batch','Exporta un informe estructurado.'],['Ritmo prudente','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id --delay=1 --timeout=10 --retries=1 --batch','Limita ritmo y reintentos.'],['Repetir desde cero','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id --flush-session --batch','Limpia resultados almacenados.'],['Offline','sqlmap --offline','Usa únicamente sesiones almacenadas.'],['Parámetro específico','sqlmap -u "http://127.0.0.1:8000/item?id=1&vista=grid" -p id --batch','Evita probar parámetros fuera de alcance.'],['Errores SQL','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id --parse-errors --batch','Inspecciona errores SQL en respuestas.']]},
nmap:{name:'Nmap',intro:'Descubrimiento, puertos, servicios, NSE y reporting.',setup:'nmap --version',options:[
['Descubrir hosts','-sn','Inventario de hosts activos sin sondeo de puertos.'],
['Puertos frecuentes','-F','Escaneo de los puertos más frecuentes.'],
['Puertos TCP concretos','-sT -p 22,80,443','Conexión TCP estándar sin sockets raw.'],
['Todos los puertos TCP','-sT -p-','Revisión exhaustiva; puede tardar y generar registros.'],
['Versiones','-sV -p 22,80,443','Identifica servicios y versiones aproximadas.'],
['Scripts por defecto','-sC -sV -p 80,443','Scripts NSE por defecto y detección de versiones.'],
['Resultados completos','-sV -oA auditoria','Guarda formatos normal, XML y greppable.'],
['UDP dirigido','-sU -p 53,123,161','Consulta servicios UDP comunes; puede requerir sudo.']]},
wireshark:{name:'Wireshark / TShark',intro:'Filtros de captura, visualización y análisis reproducible.',setup:'tshark --version',options:[
['DNS','dns','Muestra consultas y respuestas DNS.'],
['HTTP','http','Muestra mensajes HTTP sin cifrar.'],
['TLS','tls','Tráfico identificado como TLS.'],
['Handshake TCP','tcp.flags.syn == 1','Segmentos con SYN activo; incluye SYN/ACK.'],
['Errores TCP','tcp.analysis.retransmission','Retransmisiones detectadas por el analizador.'],
['ARP','arp','Resolución de direcciones IPv4 en LAN.'],
['EAPOL','eapol','Mensajes de autenticación 802.1X, incluidos handshakes Wi-Fi.'],
['ICMP','icmp','Echo, errores y otros mensajes ICMP.']]},
aircrack:{name:'Aircrack-ng',intro:'Inventario 802.11, análisis de capturas y defensa inalámbrica.',setup:'aircrack-ng --help',options:[
['Ver interfaces','iw dev','Lista interfaces Wi-Fi.'],
['Ver capacidades','iw list','Inspecciona modos admitidos por el adaptador.'],
['Diagnóstico de monitor','sudo airmon-ng check','Detecta procesos que pueden interferir.'],
['Monitor en adaptador propio','sudo airmon-ng start wlan0','Activa monitor si el controlador lo permite.'],
['Captura pasiva','sudo airodump-ng wlan0mon','Observa balizas, canales y estaciones en el entorno autorizado.'],
['Restaurar interfaz','sudo airmon-ng stop wlan0mon','Vuelve a modo administrado.'],
['Analizar captura propia','aircrack-ng laboratorio.cap','Lee información de capturas de laboratorio.'],
['Inspeccionar EAPOL','tshark -r laboratorio.cap -Y eapol','Analiza mensajes EAPOL sin generar tráfico.']]},
mailaccess:{name:'MailAccess',intro:'OSINT de cuentas propias, cobertura, confianza y exposición.',setup:'mailaccess --help',options:[
['Diagnóstico','mailaccess doctor','Revisa dependencias y configuración.'],
['Comandos','mailaccess commands','Enumera comandos instalados.'],
['Claves configuradas','mailaccess keys list','Consulta qué proveedores están configurados sin revelar secretos.'],
['Investigación propia','mailaccess investigate usuario@ejemplo.com','Ejemplo con dirección ficticia; sustituir solo por cuenta propia.'],
['Consultar ayuda','mailaccess investigate --help','Verifica parámetros de tu versión.'],
['Historial','mailaccess history','Revisa ejecuciones registradas.'],
['Configuración','mailaccess configure','Inspecciona opciones disponibles.'],
['Diagnóstico de módulos','mailaccess modules','Comprueba módulos disponibles si la versión lo admite.']]},
zphisher:{name:'Zphisher',intro:'Arquitectura de phishing, inspección de código y defensa.',setup:'bash --version',options:[
['Inspección de sintaxis','bash -n zphisher.sh','Comprueba sintaxis sin ejecutar el programa.'],
['Hash de evidencia','sha256sum zphisher.sh','Identifica una copia concreta del script.'],
['Revisión de funciones','grep -nE "^[a-zA-Z_]+\\(\\)" zphisher.sh','Localiza funciones para auditoría estática.'],
['Búsqueda de rutas sensibles','grep -nE "auth/|ip.txt|usernames.txt" zphisher.sh','Detecta puntos de almacenamiento de información sensible.'],
['Procesos y puertos','ss -lntp','Observa servicios locales que escuchan conexiones.'],
['Cabeceras de un servidor propio','curl -I http://127.0.0.1:8080','Inspecciona un servicio de laboratorio local.'],
['Verificación Git','git rev-parse HEAD','Registra revisión exacta del repositorio.'],
['Comprobación de dependencias','command -v php curl git unzip','Comprueba herramientas instaladas.']]}
};
const scenarios=[
['Explorar módulos sin ejecutarlos','metasploit','Consulta filtros de búsqueda y documentación antes de seleccionar un módulo.','search type:auxiliary name:scanner'],
['Escanear solo localhost','metasploit','Selecciona el escáner TCP y restringe RHOSTS a 127.0.0.1.','use auxiliary/scanner/portscan/tcp'],
['Comprobar base de datos','metasploit','Consulta estado y workspaces sin modificar objetivos.','db_status'],
['Error SQL en aplicación local','sqlmap','Revisa la entrada y comprueba consultas parametrizadas.','sqlmap -u "http://127.0.0.1:8000/item?id=1" -p id --batch'],
['Reproducir un POST','sqlmap','Captura tu petición y prueba solo el campo autorizado.','sqlmap -r peticion-lab.txt -p id --batch'],
['Resultado inconsistente','sqlmap','Limpia caché y limita el ritmo.','sqlmap --flush-session --delay=1 --batch'],
['Documentar hallazgo','sqlmap','Guarda el tráfico y exporta evidencia sin datos personales.','sqlmap --report-json=informe.json -t trafico-sqlmap.txt --batch'],
['Un host no responde a ping','nmap','Diferencia bloqueo de ICMP, host inactivo y ausencia de ruta.','nmap -Pn -sT -p 22,80 192.168.56.10'],
['La web parece lenta','wireshark','Inspecciona retransmisiones y latencias antes de atribuir causa.','tcp.analysis.retransmission'],
['El AP no aparece en la captura','aircrack','Revisa canal, banda, chipset, antena y modo monitor.','iw dev'],
['Un módulo OSINT figura SKIPPED','mailaccess','Comprueba requisitos y claves; no confundas ausencia de datos con ausencia de exposición.','mailaccess doctor'],
['Un script descargado parece sospechoso','zphisher','Comprueba origen, integridad y rutas de almacenamiento antes de ejecutarlo.','bash -n zphisher.sh'],
['El puerto UDP aparece open|filtered','nmap','La falta de respuesta no demuestra que esté abierto; verifica con sondas específicas.','nmap -sU -p 53 192.168.56.10'],
['El handshake no aparece','aircrack','Comprueba canal, tráfico EAPOL y captura pasiva en tu AP.','tshark -r laboratorio.cap -Y eapol'],
['Dos perfiles comparten alias','mailaccess','No atribuyas identidad sin corroboración independiente.','mailaccess investigate --help'],
['Necesitas exportar evidencia','nmap','Guarda formatos procesables y fecha de ejecución.','nmap -sV -oA auditoria 192.168.56.10'],
['Una captura incluye credenciales','wireshark','Reduce alcance, protege archivos y evita distribuir datos sensibles.','tshark -r laboratorio.pcapng -Y http']
];
let current='nmap',q='';
function markup(){
return `<section class="cw-hub"><div class="cw-hub-hero"><span class="pill">CENTRO DE OPERACIONES · OFFLINE</span><h2>Laboratorio de herramientas</h2><p>${Object.values(D).reduce((n,v)=>n+v.options.length,0)} recetas técnicas, ${scenarios.length} casos prácticos y ${Object.keys(D).length} fichas especializadas. Los comandos se generan para revisión y se ejecutan únicamente en tu terminal.</p><div class="cw-hub-metrics"><span>${Object.keys(D).length} herramientas</span><span>${Object.values(D).reduce((n,v)=>n+v.options.length,0)} recetas</span><span>${scenarios.length} casos</span><span>Sin dependencias externas</span></div></div>
<div class="cw-hub-tabs" role="tablist">${Object.entries(D).map(([k,v])=>`<button type="button" class="cw-hub-tab ${current===k?'on':''}" data-hub-tool="${k}">${E(v.name)}</button>`).join('')}</div>
<div class="cw-hub-search"><label for="cw-hub-search">Buscar comando o concepto</label><input id="cw-hub-search" class="field" placeholder="Ej.: EAPOL, DNS, versión, monitor..." value="${E(q)}"></div>
<div id="cw-hub-body"></div>
<div class="cw-hub-footer"><h3>Metodología de auditoría</h3><div class="cw-hub-steps">${['Alcance y autorización','Preparación y versiones','Recopilación mínima','Análisis y validación','Informe y mitigación'].map((x,i)=>`<div><strong>${i+1}. ${x}</strong><p>${['Define activos, ventana y límites.','Comprueba adaptadores, permisos y dependencias.','Conserva únicamente evidencias necesarias.','Separa hechos, indicios e hipótesis.','Documenta impacto, remediación y verificación.'][i]}</p></div>`).join('')}</div></div></section>`;
}
function body(){
const d=D[current],term=q.toLowerCase().trim(),items=d.options.filter(x=>!term||x.join(' ').toLowerCase().includes(term));
const content=`<div class="cw-hub-toolhead"><h3>${E(d.name)}</h3><p>${E(d.intro)}</p><code>${E(d.setup)}</code></div>
<div class="cw-hub-builder"><h3>Constructor contextual</h3>${current==='metasploit'?`<div class="cw-hub-fields"><label>Acción de laboratorio<select id="cw-hub-profile" class="field"><option value="msfconsole -v">Versión</option><option value="help">Ayuda interna</option><option value="search type:auxiliary name:scanner">Buscar auxiliares</option><option value="db_status">Base de datos</option><option value="sessions -l">Sesiones</option><option value="jobs">Trabajos</option><option value="db_nmap -sT -p 22,80,443 127.0.0.1">Nmap en localhost</option></select></label></div>`:current==='sqlmap'?`<div class="cw-hub-fields"><label>URL local con parámetro<input id="cw-hub-host" class="field" value="http://127.0.0.1:8000/item?id=1"></label><label>Perfil<select id="cw-hub-profile" class="field"><option value="detect">Detección controlada</option><option value="banner">Banner del motor</option><option value="db">Base actual</option><option value="report">Informe JSON</option></select></label></div>`:current==='nmap'?`<div class="cw-hub-fields"><label>Host de laboratorio<input id="cw-hub-host" class="field" value="192.168.56.10" placeholder="IP o dominio autorizado"></label><label>Perfil<select id="cw-hub-profile" class="field"><option value="-sn">Descubrimiento</option><option value="-sT -p 22,80,443">TCP habitual</option><option value="-sV -p 22,80,443">Servicios</option><option value="-sT -p-">Todos los puertos TCP</option></select></label></div>`:current==='wireshark'?`<div class="cw-hub-fields"><label>Protocolo<select id="cw-hub-profile" class="field"><option value="dns">DNS</option><option value="tcp">TCP</option><option value="tls">TLS</option><option value="eapol">EAPOL</option><option value="arp">ARP</option></select></label><label>IP opcional<input id="cw-hub-host" class="field" placeholder="192.168.56.10"></label></div>`:current==='aircrack'?`<div class="cw-hub-fields"><label>Actividad<select id="cw-hub-profile" class="field"><option value="iw dev">Inventario de interfaces</option><option value="iw list">Capacidades del adaptador</option><option value="sudo airmon-ng check">Diagnóstico</option><option value="sudo airodump-ng wlan0mon">Observación pasiva</option><option value="tshark -r laboratorio.cap -Y eapol">Análisis de EAPOL</option></select></label></div>`:current==='mailaccess'?`<div class="cw-hub-fields"><label>Actividad<select id="cw-hub-profile" class="field"><option value="mailaccess doctor">Diagnóstico</option><option value="mailaccess keys list">Claves disponibles</option><option value="mailaccess history">Historial</option><option value="mailaccess investigate usuario@ejemplo.com">Investigar cuenta propia (ejemplo)</option></select></label></div>`:`<div class="cw-hub-fields"><label>Actividad<select id="cw-hub-profile" class="field"><option value="bash -n zphisher.sh">Sintaxis Bash</option><option value="sha256sum zphisher.sh">Huella de archivo</option><option value="git rev-parse HEAD">Versión Git</option><option value="ss -lntp">Servicios locales</option></select></label></div>`}
<div class="cw-hub-command"><code id="cw-hub-command"></code><button class="btn secondary small" id="cw-hub-copy" type="button">Copiar</button></div><small class="muted">No se ejecuta ningún comando desde CyberWiki. Usa exclusivamente equipos, redes y cuentas propios o autorizados.</small></div>
<h3>Recetario técnico · ${items.length} resultados</h3><div class="cw-hub-recipes">${items.map(([name,cmd,desc])=>`<article class="cw-hub-recipe"><h4>${E(name)}</h4><p>${E(desc)}</p><div class="cw-hub-command"><code>${E(cmd)}</code><button type="button" class="btn secondary small" data-hub-copy="${E(cmd)}">Copiar</button></div></article>`).join('')||'<p>No hay recetas con ese filtro. Prueba otra palabra.</p>'}</div>
<h3>Casos prácticos relacionados</h3><div class="cw-hub-cases">${scenarios.filter(x=>x[1]===current).map(([name,,desc,cmd])=>`<details><summary>${E(name)}</summary><p>${E(desc)}</p><code>${E(cmd)}</code></details>`).join('')}</div>
${current==='metasploit'?`<div class="cw-hub-next"><a class="btn secondary" href="assets/metasploit-manual.html">Manual Metasploit · 24 capítulos →</a> <a class="btn secondary" href="assets/metasploit-test.html">Examen Metasploit · 30 preguntas →</a></div>`:''}
${current==='sqlmap'?`<div class="cw-hub-next"><a class="btn secondary" href="assets/sqlmap-manual.html">Manual sqlmap · 12 capítulos →</a> <a class="btn secondary" href="assets/sqlmap-test.html">Test sqlmap · 15 preguntas →</a></div>`:''}
<div class="cw-hub-next" ${(current==='sqlmap'||current==='metasploit')?'style="display:none"':''}><button type="button" class="btn secondary" data-hub-manual="${current}">Abrir manual completo de ${E(d.name)} →</button></div>`;
document.getElementById('cw-hub-body').innerHTML=content;update();
}
function update(){
let el=document.getElementById('cw-hub-command');if(!el)return;
const p=document.getElementById('cw-hub-profile')?.value||'',host=document.getElementById('cw-hub-host')?.value.trim()||'';
if(current==='sqlmap'){try{const u=new URL(host);if(!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||!['http:','https:'].includes(u.protocol)||!u.searchParams.size){el.textContent='Introduce URL local con parámetro GET';return;}const par=[...u.searchParams.keys()][0];const suffix={detect:'--level=1 --risk=1',banner:'-b',db:'--current-db',report:'--report-json=informe.json'}[p]||'--level=1 --risk=1';el.textContent=`sqlmap -u "${u.href}" -p "${par}" ${suffix} --batch`;}catch{el.textContent='URL no válida';}return;}
if(current==='nmap')el.textContent=/^[a-zA-Z0-9.:-]+$/.test(host)?`nmap ${p} ${host}`:'Introduce una IP o nombre de host válido';
else if(current==='wireshark')el.textContent=host?( /^\d{1,3}(\.\d{1,3}){3}$/.test(host)?`${p} && ip.addr == ${host}`:'Introduce una IPv4 válida'):p;
else el.textContent=p;
}
function render(){const holder=document.getElementById('cw-hub-mount');if(!holder)return;holder.innerHTML=markup();body()}
function copy(v,b){if(navigator.clipboard?.writeText)navigator.clipboard.writeText(v).then(()=>{b.textContent='Copiado ✓';setTimeout(()=>b.textContent='Copiar',1200)}).catch(()=>prompt('Copia:',v));else prompt('Copia:',v)}
document.addEventListener('click',e=>{
const b=e.target.closest('[data-hub-tool],[data-hub-copy],[data-hub-manual],#cw-hub-copy');if(!b)return;
if(b.dataset.hubTool){current=b.dataset.hubTool;render()}
else if(b.dataset.hubCopy!==undefined)copy(b.dataset.hubCopy,b);
else if(b.id==='cw-hub-copy')copy(document.getElementById('cw-hub-command').textContent,b);
else if(b.dataset.hubManual){document.querySelector(`[data-open="${b.dataset.hubManual}"]`)?.click();if(!document.querySelector(`[data-open="${b.dataset.hubManual}"]`)){const nav=document.querySelector('[data-page="library"]');nav?.click();setTimeout(()=>document.querySelector(`[data-open="${b.dataset.hubManual}"]`)?.click(),0)}}
});
document.addEventListener('input',e=>{if(e.target.id==='cw-hub-search'){q=e.target.value;body()}if(e.target.id==='cw-hub-host')update()});
document.addEventListener('change',e=>{if(e.target.id==='cw-hub-profile')update()});
new MutationObserver(()=>{const m=document.getElementById('cw-hub-mount');if(m&&!m.dataset.ready){m.dataset.ready='1';render()}}).observe(document.getElementById('content')||document.body,{childList:true,subtree:false});
})();
