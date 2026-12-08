### Epoca 36 — Prima Rivoluzione Industriale (Lumen smascherato)

**Sinossi**
La squadra giunge nella Prima Rivoluzione Industriale, tra officine fumanti, ciminiere e ruote idrauliche che pulsano al ritmo del vapore. Elizabeth Fry affronta l'asprezza delle condizioni e la tutela dei più vulnerabili con dignità operosa, mentre James Watt, alterato dal frammento in un boss-macchina a vapore, trasforma la potenza del vapore e del calcolo meccanico in un controllo rigido e possessivo che vorrebbe trattenere ogni pistone, ogni ciclo e ogni presenza in un ingranaggio immobile. Qui avviene lo smascheramento di Lumen: messo alle strette dalle eroine, confessa di essere stato l'apprendista del Collezionista (Teodoro) a Vespero, di essere fuggito quando Vespero si stava spegnendo abbandonando il maestro, e di conoscere da sempre chi c'è dietro il furto delle Pietre; la squadra decide se perdonarlo (`lumen_perdonato` = sì, bilancia +2, scelta doppia) o lasciarlo andare da solo (`lumen_perdonato` = no, bilancia -2). Compare anche Gnocco, in un primo sprazzo più malinconico e devoto verso il Collezionista. Sconfitto il boss-macchina a vapore, ritrova misura e Elizabeth Fry entra a far parte del gruppo.

**Livelli 1-7**

* **Livello 1.1: ciminiere e cortili di vapore**
* **Situazione:** Lungo un cortile industriale attraversato da tubature e sbuffi di vapore, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Osserva un tubo che sbuffa* ... Qui il vapore corre più veloce delle chiacchiere: almeno la strada è chiara.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Sente il tremore delle assi sotto i piedi* ... Talia, questo rimbombo somiglia a un battito che non si ferma mai.`
* *(Se `custodi_liberati` = sì)* `[talia] *Guarda le proprie mani segnate dal tempo* ... Il mio passo si fa più lento, Orfeo, ma voglio restare con voi.`
* *(Se `custodi_liberati` = no)* `[nerea] *Sfiora la boccetta azzurra con un brivido* ... La boccetta brucia appena: usarla per aprire la teca avrà un prezzo alto.`


* **Dopo la battaglia:**
* `[brace] Primo cortile tra le ciminiere ripulito!`
* `[voltaire] *Osserva il fumo salire* ... La potenza del vapore non ha senso se schiaccia chi la fa girare.`




* **Livello 1.2: la cura operosa di Elizabeth Fry**
* **Situazione:** Elizabeth Fry affronta nemici legati al frammento lungo una passerella, difendendo la dignità di chi lavora e soffre in luoghi chiusi.
* **Prima della battaglia:**
* `[elizabethfry] Chi è rinchiuso o piegato dalla fatica non ha bisogno di sbarre più strette, ma di ascolto e giustizia!`
* `[katharina] *Annuncia con calma* ... La dignità di chi patisce il quotidiano chiede rispetto concreto.`
* `[brace] Ehi, signora, hai la voce ferma di chi non chiude gli occhi davanti a un sopruso!`
* `[nerea] Il frammento ha spinto Watt a bloccare ogni ciclo della macchina in un assetto rigido.`


* **Dopo la battaglia:**
* `[elizabethfry] Quando si teme che il lavoro sfugga, si trasforma il motore in una gabbia d'acciaio.`
* `[gnocco] *Spunta da dietro un cilindro con l'aria impacciata ma triste* ... Non è colpa del vapore se il padrone vuole tenere tutto al sicuro... anche se a volte fa male.`




* **Livello 1.3: la confessione di Lumen — l'apprendista di Teodoro a Vespero**
* **Situazione:** In una sala appartata tra valvole e ingranaggi, Silvana, Nerea, Brace e le compagne stringono Lumen alle strette sulle sue esitazioni; Lumen cede e confessa la propria storia a Vespero con il Collezionista (Teodoro) e il furto delle Pietre.
* **Prima della battaglia:**
* `[silvana] *Si ferma di colpo sbarrando la via a Lumen, lo sguardo duro e lucido* ... Basta girarci intorno, Lumen. Hai saputo fin dal principio cosa teme il Collezionista e come agisce. Chi sei davvero rispetto a lui?`
* `[lumen] *Resta in silenzio per un lungo istante, le spalle che si incurvano* ... Ero il suo apprendista a Vespero. Il suo nome era Teodoro... prima che il frammento e l'ossessione lo consumassero.`
* `[nerea] *Fa un passo avanti stringendo la boccetta azzurra* ... E tu sapevi chi c'è dietro il furto delle Pietre. Perché non l'hai detto subito?`
* `[lumen] *Voce roca, carica di vergogna* ... Quando Vespero si stava spegnendo, ho avuto paura. Sono fuggito, lasciando il maestro a spegnersi da solo... e ho portato con me quel silenzio per paura che la verità ci travolgesse tutti.`
* `[brace] *Fissa Lumen con rabbia e incredulità* ... Ci hai guidate sapendo già tutto questo?!`


* **Dopo la battaglia:**
* `[silvana] *Guarda Lumen con gli occhi fissi e il cuore che batte forte* ... Ora la verità è qui. Dobbiamo decidere cosa fare di te.`
* `[gnocco] *Mormora da un angolo con voce rotta* ... Il maestro voleva solo non perdere nessuno... anche se ha sbagliato tutto.`




* **Livello 1.4: le valvole della sala macchine**
* **Situazione:** Lungo i condotti principali, guardie del frammento bloccano leve e manometri per impedire l'accesso al cuore della sala.
* **Prima della battaglia:**
* `[galileo] *Osserva la pressione sulle valvole* ... Se la pressione non trova sfogo, rischia di far scoppiare il sistema.`
* `[brace] *Afferra l'elsa* ... Apriamo quelle valvole e andiamo avanti!`


* **Dopo la battaglia:**
* `[brace] Valvole superate!`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Cammina un passo indietro, lo sguardo basso* ... Resto con voi se me lo concedete.`




* **Livello 1.5: l'eco tra le ruote del mulino**
* **Situazione:** Tra le grandi ruote idrauliche risuona un'eco della voce del Collezionista legata all'immobilità garantita dal controllo assoluto.
* **Prima della battaglia:**
* `[coll] Ciò che è fissato in un ciclo immutabile non conosce il logorio del tempo.`
* `[elizabethfry] E ciò che è fissato in un ciclo immutabile soffoca chi ha bisogno di vita e respiro!`


* **Dopo la battaglia:**
* `[silvana] *Guarda il portone d'acciaio* ... Watt è lì davanti.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Mormora piano* ... Il frammento amplifica ciò che già brucia dentro.`




* **Livello 1.6: l'ultima soglia verso il cuore del vapore**
* **Situazione:** Davanti alla sala del vapore, sentinelle alterate dal frammento serrano le file intorno ai pistoni.
* **Prima della battaglia:**
* `[elizabethfry] Il frammento ha irrigidito il suo desiderio di tenere fermo ogni movimento della macchina.`
* `[brace] Apriamo il varco senza esitare!`


* **Dopo la battaglia:**
* `[nerea] *Tiene la guardia* ... Watt è davanti a noi.`
* `[okuni] Prepariamoci a spezzare quel vincolo.`




* **Livello 1.7: James Watt, il motore immobile del vapore**
* **Situazione:** Prima dello scontro, Watt — fuso con il proprio boss-macchina a vapore alterato dal frammento — fa scattare una gabbia di luce e vapore incandescente che blocca e trattiene ogni pistone, ogni ingranaggio e ogni presenza in un assetto immutabile perché nulla esca dal suo controllo; sconfitto, il frammento si spezza.
* **Prima della battaglia:**
* `[watt] *Fa scattare una gabbia di luce e vapore dalla macchina* Nessun ciclo si fermerà e nessun ingranaggio uscirà dal mio comando! Tutto resta bloccato qui per sempre, immobile!`
* `[silvana] Una macchina che toglie il respiro non è progresso, Watt!`
* `[elizabethfry] Lascia che le persone respirino fuori da questo vapore soffocante!`
* `[brace] Ehi, inventore, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[watt] *La gabbia di luce e vapore si dissolve mentre la macchina rallenta* ... Stavo bloccando ogni cosa perché avevo paura che il mio sistema perdesse il controllo.`
* `[elizabethfry] *Abbassa la guardia con un respiro calmo* ... Hai lasciato che la macchina tornasse a servire la vita, James.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Sente il calore calare* ... Anche questo fragore si è quietato.`





**Dilemma A (Livello 36.3 — Scelta su Lumen dopo la confessione)**

* **Situazione:** Dopo la confessione di Lumen sul suo passato come apprendista di Teodoro a Vespero, la fuga quando il maestro si stava spegnendo e la conoscenza del furto delle Pietre: perdonarlo e tenerlo come guida (`lumen_perdonato` = sì, bilancia +2, scelta doppia) oppure non perdonarlo lasciandolo andare da solo (`lumen_perdonato` = no, bilancia -2).
* **Opzione A — Perdonarlo e tenerlo come guida (`lumen_perdonato` = sì):**
* `[silvana] *Guarda Lumen con gli occhi stanchi ma aperti* ... Hai sbagliato a scappare e a tacere. Ma se resti con noi, voglio che tu cammini alla luce e ci aiuti a chiudere ciò che hai lasciato aperto.`
* *Effetti:* `lumen_perdonato = sì`, `aff(silvana,brace) +2`, `bilancia +2` (verso Libertà — scelta doppia); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Opzione B — Non perdonarlo: Lumen se ne va da solo (`lumen_perdonato` = no):**
* `[nerea] *Voce fredda e ferma* ... Ci hai nascosto la verità mentre ci esponevamo a ogni colpo. Non posso fidarmi di chi è scappato quando serviva restare.`
* *Effetti:* `lumen_perdonato = no`, `aff(nerea,silvana) +2`, `bilancia -2` (verso Custodia — scelta doppia); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Varianti di dialogo successive:**
* *(Se scelto `lumen_perdonato` = sì)* `[lumen] *Inchina il capo in silenzio* ... Non chiedo sconti. Vi guiderò fino in fondo.`
* *(Se scelto `lumen_perdonato` = no)* `[lumen] *Fa un passo indietro e si volta verso l'ombra senza guardare indietro* ... Allora la mia strada finisce qui. Che il vostro cammino non abbia bisogno di me.` *(Lumen esce dal gruppo e non parla più nei capitoli successivi.)*



**Dilemma B (Livello 36.7 — Dilemma della storia: Prima Rivoluzione Industriale)**

* **Situazione:** Liberato Watt, si definisce l'orientamento verso il lavoro e la vita nelle città industriali: favorire tutele aperte e dignità per chi lavora pur affrontando mutamenti rapidi oppure mantenere un controllo stretto sull'organizzazione per evitare disordini.
* **Opzione A — Favorire tutele aperte e dignità del lavoro (`tutele_lavoro_industriale` = sì):**
* `[silvana] Proteggere chi lavora senza spegnerne la libertà rende più solida qualunque società.`
* *Effetti:* `aff(silvana,brace) +1`, `bilancia +1` (verso Libertà); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Opzione B — Mantenere un controllo stretto per l'ordine (`tutele_lavoro_industriale` = no):**
* `[nerea] Un controllo saldo può evitare che mutamenti bruschi travolgano chi cerca stabilità.`
* *Effetti:* `aff(nerea,silvana) +1`, `bilancia -1` (verso Custodia); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Varianti di dialogo successive:**
* *(Se scelto `tutele_lavoro_industriale` = sì)* `[silvana] La dignità non si misura in ore di lavoro, ma nel rispetto.`
* *(Se scelto `tutele_lavoro_industriale` = no)* `[nerea] La cautela serve quando tutto cambia in fretta.`



**Varianti per presenza**

* Se è presente **Leonardo da Vinci (Ep. 26)**: `[leonardo] Una macchina è utile quando serve l'ingegno e la vita, non quando li imprigiona.`
* Se è presente **Galileo Galilei (Ep. 31)**: `[galileo] Conoscere il funzionamento delle cose aiuta a liberarle, non a chiuderle.`

**Boss**

* **Ossessione e azione del frammento:** James Watt è un inventore legato alla potenza del vapore e del calcolo meccanico; il frammento trasforma questa potenza in controllo possessivo, spingendolo a far scattare una gabbia di luce e vapore dal boss-macchina a vapore per bloccare ogni presenza in un assetto immobile.
* **Scena di liberazione:**
* `[watt] La gabbia di luce e vapore svanisce... la macchina rallenta lasciando filtrare la luce del cortile.`
* `[elizabethfry] *Sorride con calore misurato* ... Anche la forza più grande trova pace quando rispetta chi la fa muovere.`
* `[watt] *Sospira chinando il capo con gravità* ... Ho stretto troppo i freni per paura di perdere il comando. Passate pure oltre.`
* `[brace] *Ripone la spada con un respiro lungo* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** Elizabeth Fry decide di unirsi alla squadra per accompagnare le eroine e portare cura concreta, giustizia e dignità attraverso le epoche.
* **Ricordo 1 (Leggero):** Da giovane annotavo rimedi e appunti su un quaderno mentre camminavo tra le aiuole prima che facesse buio, finché una volta mi impigliai in un rovo con la mantella e dovetti liberarmi piano mentre i fratelli osservavano trattenendo a fatica un sorriso.
* **Ricordo 2 (Medio):** Ho imparato che offrire aiuto vero non significa mettersi su un piedistallo, ma ascoltare chi soffre con rispetto e fare ciò che è giusto anche quando costa fatica.
* **Ricordo 3 (Intimo):** Quando entravo in ambienti chiusi e freddi portando una parola di conforto a chi era stato dimenticato, capii che anche una piccola luce può restituire dignità a un essere umano.

**Scena del menu Trama (Punto di vista: Silvana)**
Smascherare Lumen ha scosso tutto ciò che credevo di aver capito. Sapere che era l'apprendista di Teodoro a Vespero, che è scappato quando il maestro si stava spegnendo e che conosceva il furto delle Pietre mi lascia un peso profondo. Se l'abbiamo perdonato (`lumen_perdonato` = sì), dovrà guadagnarsi ogni passo alla luce; se se n'è andato (`lumen_perdonato` = no), dovremo camminare senza la sua guida. Intanto la mia mente torna ai Custodi e alla salute di Nerea.

---

### Filler 36 — Gotico romantico

**Sinossi**
In un mondo gotico romantico, tra castelli nebbiosi, laboratori notturni e vette spazzate dal vento, Elizabeth Lavenza affronta le prove con dolcezza coraggiosa e lucidità, mentre Victor Frankenstein, alterato dal frammento, trasforma il proprio desiderio di creare, dominare la vita e non perdere ciò che ama in un controllo rigido e possessivo che vorrebbe trattenere ogni creatura, ogni esperimento e ogni presenza in un ordine immobile. Il tono è gotico, malinconico e lievemente ironico, offrendo respiro dopo l'Epoca 36. Prosegue la gestione di `custodi_liberati`, di `lumen_perdonato` (Lumen non parla se `lumen_perdonato` = no) e dell'arco di Aurea. Fermato Victor Frankenstein, ritrova misura e Elizabeth Lavenza si unisce alla squadra.

**Livelli 1-5**

* **Livello 1.1: corridoi di pietra e nebbia notturna**
* **Situazione:** Lungo un corridoio in pietra illuminato da torce tremolanti, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Osserva una torcia* ... Bel castello gotico. Almeno qui nessuno fa finta che le ombre non esistano.`
* *(Se `custodi_liberati` = sì)* `[talia] *Guarda le proprie mani con un sospiro lento* ... Anche noi sentiamo il peso del tempo che passa in fretta.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Parla a voce bassa* ... L'ossessione di creare senza accettare il limite somiglia molto al vecchio errore di Vespero.`
* `[elizabethfry] *Tiene lo sguardo calmo* ... La luce vera non ha bisogno di chiudere le finestre.`


* **Dopo la battaglia:**
* `[brace] Primo corridoio ripulito!`
* `[gnocco] *Sussurra da dietro una colonna* ... Il padrone voleva solo che nulla andasse perduto... anche quando faceva paura.`




* **Livello 1.2: la lucidità coraggiosa di Elizabeth Lavenza**
* **Situazione:** Elizabeth Lavenza affronta nemici legati al frammento lungo una scalinata, mostrando affetto saldo e coraggio lucido.
* **Prima della battaglia:**
* `[elizabethlavenza] L'amore non è una catena per trattenere qualcuno contro la sua libertà, ma il coraggio di restargli vicino senza soffocarlo!`
* `[katharina] *Annuncia con calma* ... L'affetto autentico custodisce senza spegnere la vita dell'altro.`
* `[brace] Ehi, hai lo sguardo dolce ma fermo di chi non si lascia intimidire dalle ombre!`
* `[nerea] Il frammento ha spinto Victor a bloccare ogni creatura in una posa rigida.`


* **Dopo la battaglia:**
* `[elizabethlavenza] Quando si teme che ciò che si è creato sfugga, si trasforma il laboratorio in una prigione.`
* *(Se `custodi_liberati` = no)* `[nerea] *Sfiora la boccetta azzurra con fatica* ... Usarla per aprire la teca mi costerà cara.`




* **Livello 1.3: il limite tra creare e trattenere**
* **Situazione:** Durante una breve sosta presso una finestra affacciata sulla valle, si riflette su come il desiderio di controllare la vita renda rigido ogni legame.
* **Prima della battaglia:**
* `[elizabethlavenza] Chi cerca di trattenere tutto per paura di perderlo finisce per spegnere ciò che voleva salvare.`
* *(Se `aurea_perdonata` = sì o `aurea_rientrata` = sì)* `[aurea] *Voce più franca* ... Anch'io ho imparato che trattenere qualcuno con la paura non lo fa restare davvero.`
* *(Se `aurea_esca` = sì)* `[nerea] *Più distesa* ... Almeno ora non scappi davanti a una scelta.`


* **Dopo la battaglia:**
* `[brace] Bene: non restiamo fermi a guardare la nebbia!`
* `[galileo] *Osserva la rampa verso la torre* ... Proseguiamo con attenzione.`




* **Livello 1.4: le porte del laboratorio notturno**
* **Situazione:** Davanti alle porte del laboratorio, le guardie del frammento fanno scattare sbarre e chiavistelli per bloccare l'accesso.
* **Prima della battaglia:**
* `[nayeli] *Tiene ferma l'arma* ... Nessun chiavistello ferma chi avanza con passo deciso.`
* `[brace] *Fa un cenno deciso* ... Facciamo saltare quei chiavistelli!`


* **Dopo la battaglia:**
* `[brace] Chiavistelli superati!`
* `[elizabethlavenza] *Tiene la guardia* ... Victor è lì davanti.`




* **Livello 1.5: Victor Frankenstein, il creatore del vincolo immobile**
* **Situazione:** Prima dello scontro, Victor fa scattare un cerchio di luce elettrica e cristallo intorno al laboratorio che blocca e trattiene ogni creatura, ogni esperimento e ogni presenza in una posizione immutabile per timore di perdere il controllo; fermato, il frammento si spezza.
* **Prima della battaglia:**
* `[victor] *Fa scattare un cerchio di luce elettrica e cristallo* Nessuna creatura e nessun passo uscirà da questo laboratorio! Tutto resta fermo qui per sempre, immobile!`
* `[silvana] Un controllo che toglie il respiro non è custodia della vita, Victor!`
* `[elizabethlavenza] Lascia andare quella presa rigida, Victor! L'affetto non ha bisogno di gabbie!`
* `[brace] Ehi, scienziato, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[victor] *Il cerchio di luce elettrica e cristallo si dissolve* ... Stavo bloccando ogni cosa perché avevo paura che la mia opera mi sfuggisse di mano.`
* `[elizabethlavenza] *Abbassa la guardia con un sorriso quieto* ... Hai lasciato che l'aria tornasse a entrare, Victor.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Sente il tremore calare* ... Anche la luce più forte ha bisogno di lasciare spazio.`





**Boss**

* **Ossessione e azione del frammento:** Victor Frankenstein è uno studioso legato al desiderio di creare e dominare la vita; il frammento trasforma questa spinta in controllo possessivo, spingendolo a far scattare un cerchio di luce elettrica e cristallo per bloccare ogni presenza in una posizione immobile.
* **Scena di liberazione:**
* `[victor] Il cerchio di luce elettrica e cristallo svanisce... il vento della valle torna a muovere le tende.`
* `[elizabethlavenza] *Chinando il capo con misura* La vita ha bisogno di libertà per respirare davvero.`
* `[victor] *Sospira con un cenno composto* Ho stretto troppo il controllo per paura di perdere tutto. La vostra strada resti libera.`
* `[silvana] *Guarda il gruppo con calma* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** Elizabeth Lavenza decide di unirsi alla squadra per accompagnare le eroine e portare dolcezza coraggiosa, ascolto e misura attraverso le epoche.
* **Ricordo 1 (Leggero):** Da ragazza leggevo libri di fiabe seduta sul davanzale mentre il vento muoveva le pagine, finché una volta una folata fece volare il segnalibro proprio sul cappello di un giardiniere che dovette trattenere un sorriso per non spaventarmi.
* **Ricordo 2 (Medio):** Ho imparato che volere bene a qualcuno non significa trattenerlo contro la sua volontà, ma restargli vicino con sincerità anche quando la strada è incerta.
* **Ricordo 3 (Intimo):** Quando guardavo la valle immersa nella nebbia al tramonto sentendo il silenzio attorno, capii che il coraggio più dolce è quello di non chiudere il cuore nemmeno quando ciò che ami sembra sfuggire.

**Cosa cambia nelle relazioni**
L'arco di Aurea prosegue nel ramo scelto, mentre Elizabeth Lavenza porta dolcezza coraggiosa e ascolto al gruppo.

**Scena del menu Trama (Punto di vista: Aurea)**
Tra questi corridoi d'ombra e queste luci elettriche ho pensato a quanto sia facile legare qualcuno per paura di perderlo. Se il cammino mi vede ancora con voi, voglio esserci con il cuore più sincero possibile; se resto un passo indietro, non voglio più fuggire appena la strada diventa ripida.

---

### Epoca 37 — Rivoluzione Americana (Crisi di Nerea)

**Sinossi**
La squadra giunge nell'epoca della Rivoluzione Americana, tra piazze di assemblea, strade acciottolate e mura in costruzione. George Washington agisce con senso del dovere e misura istituzionale, mentre Abigail Adams, alterata dal frammento, trasforma il proprio desiderio di giustizia, ordine e tutela delle famiglie e dei diritti in un controllo rigido e possessivo che vorrebbe fissare ogni parola, ogni istituzione e ogni presenza in un assetto immobile. Qui esplode la crisi di Nerea: i frammenti della boccetta azzurra la stanno consumando e rischia la vita, crollando in mezzo al gruppo mentre Brace (la sorella) la regge e la sostiene con angoscia vera. Sconfitta Abigail, ritrova misura e George Washington entra a far parte del gruppo.

**Livelli 1-7**

* **Livello 1.1: piazze d'assemblea e mura in pietra**
* **Situazione:** Lungo una strada fiancheggiata da edifici in pietra e piazze aperte, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Osserva una piazza con un sorriso misurato* ... Qui si discute ad alta voce di libertà e regole: speriamo che ci sia spazio per tutti.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Cammina piano accanto a Talia* ... Il tempo passa più in fretta qui fuori, ma sento che stiamo imparando a camminare.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Parla a voce bassa* ... Anche la spinta verso un ordine nuovo può irrigidirsi sotto il frammento.`
* `[elizabethfry] *Tiene lo sguardo calmo* ... Le istituzioni hanno senso quando tutelano la dignità delle persone.`


* **Dopo la battaglia:**
* `[brace] Primo tratto sulla piazza ripulito!`
* `[gnocco] *Mormora da un angolo* ... Anche al Collezionista piacerebbe tenere tutto fermo senza che si rompa nulla... ma fa male.`




* **Livello 1.2: la misura ferma di George Washington**
* **Situazione:** George Washington affronta nemici legati al frammento lungo un viale, mostrando senso del dovere, calma e responsabilità.
* **Prima della battaglia:**
* `[washington] Il comando ha valore quando resta al servizio della misura e del rispetto comune, non quando schiaccia chi cammina accanto a te!`
* `[matilde] *Annuncia con calma* ... La fermezza istituzionale regge quando non dimentica chi difende.`
* `[brace] Ehi, generale, hai la schiena dritta e il passo calmo di chi non perde la testa!`
* `[nerea] Il frammento sta spingendo Abigail a bloccare ogni parola e ogni ruolo in un assetto rigido.`


* **Dopo la battaglia:**
* `[washington] Quando si teme che un ordinamento crolli, si trasforma la tutela in una gabbia.`
* *(Se `custodi_liberati` = no)* `[nerea] *Porta una mano al petto con un lieve respiro affannoso* ... La boccetta... pesa sempre di più.`




* **Livello 1.3: il crollo di Nerea — i frammenti della boccetta azzurra la consumano**
* **Situazione:** Durante una breve sosta lungo il viale, Nerea viene travolta da una fitta lancinante legata ai frammenti della boccetta azzurra e crolla a terra; Brace corre subito a reggerla tra le braccia mentre la paura che Nerea rischi la vita si fa reale e bruciante.
* **Prima della battaglia:**
* `[nerea] *Si ferma di colpo portando entrambe le mani sul petto, il respiro spezzato e la boccetta azzurra che brilla a scatti freddi* ... Brace... sento... sento come se il freddo mi entrasse nelle ossa...`
* `[nerea] *Vacilla e si accascia sulle ginocchia, il viso pallido* ... I frammenti... mi stanno consumando...`
* `[brace] *Si getta subito in ginocchio afferrando Nerea per le spalle e reggendola con forza* ... Nerea! Ehi, guardami! Respira, ci sono io qui, non ti lascio andare!`
* `[silvana] *Si avvicina in fretta con il volto teso* ... Nerea! Resisti! Non lasciarci proprio adesso!`
* `[brace] *Stringe Nerea a sé con gli occhi lucidi e la voce che trema di paura* ... Ti prego, Nerea, non fare scherzi! Sei la mia sorella, resta qui con me!`


* **Dopo la battaglia:**
* `[nerea] *Riapre gli occhi a fatica, appoggiata a Brace con il respiro ancora corto* ... Scusate... non volevo farvi fermare...`
* `[brace] *La sorregge con dolcezza e fermezza* ... Non devi scusarti di nulla. Appoggiati pure a me.`




* **Livello 1.4: le barricate lungo la via**
* **Situazione:** Lungo la via verso il municipio, le guardie del frammento dispongono assi e stendardi per bloccare l'avanzata.
* **Prima della battaglia:**
* `[nayeli] *Tiene ferma l'arma* ... Nessuna barriera ferma chi avanza con passo deciso.`
* `[brace] *Fa un cenno deciso* ... Facciamo largo tra quelle assi!`


* **Dopo la battaglia:**
* `[brace] Assi superate!`
* `[washington] *Tiene la guardia* ... Abigail è lì davanti.`




* **Livello 1.5: l'eco tra le colonne del portico**
* **Situazione:** Tra le colonne del portico risuona un'eco della voce del Collezionista legata all'immobilità garantita da un ordine assoluto.
* **Prima della battaglia:**
* `[coll] Ciò che è fissato in un ordine immutabile non conosce il tumulto del cambiamento.`
* `[washington] E ciò che è fissato in un ordine immutabile perde la vita che lo fa vibrare!`


* **Dopo la battaglia:**
* `[silvana] *Guarda la soglia* ... Abigail è lì davanti.`
* `[brace] Facciamola tornare in sé!`




* **Livello 1.6: l'ultima soglia verso la sala dell'assemblea**
* **Situazione:** Davanti alla sala dell'assemblea, sentinelle alterate dal frammento serrano le file intorno al perimetro.
* **Prima della battaglia:**
* `[washington] Il frammento ha irrigidito il suo desiderio di tenere fermo ogni principio.`
* `[brace] Apriamo il varco senza esitare!`


* **Dopo la battaglia:**
* `[nerea] *Tiene la guardia con fatica ma con ostinazione* ... Abigail è davanti a noi.`
* `[okuni] Prepariamoci a spezzare quel vincolo.`




* **Livello 1.7: Abigail Adams, la custode dell'ordine immobile**
* **Situazione:** Prima dello scontro, Abigail fa scattare un perimetro di luce e pietra intorno alla sala che blocca e trattiene ogni parola, ogni decisione e ogni presenza in un assetto immutabile perché nulla sfugga al suo controllo; sconfitta, il frammento si spezza.
* **Prima della battaglia:**
* `[abigail] *Fa scattare un perimetro di luce e pietra* Nessuna parola verrà più mossa e nessun passo uscirà da questo ordine! Tutto resta fissato qui per sempre, immobile!`
* `[silvana] Un ordine che toglie il respiro non è giustizia, Abigail!`
* `[washington] Lascia che le persone respirino fuori da una regola rigida!`
* `[brace] Ehi, signora, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[abigail] *Il perimetro di luce e pietra si dissolve* ... Stavo bloccando ogni cosa perché avevo paura che il mio ordine si spezzasse.`
* `[washington] *Abbassa la guardia con un cenno calmo* ... Hai lasciato che la misura tornasse a guidare il passo, Abigail.`
* *(Se `custodi_liberati` = sì)* `[talia] *Guarda la sala schiarirsi* ... Anche noi eravamo fermi in un tempo che non ci apparteneva.`





**Dilemma (Livello 37.7)**

* **Situazione:** Liberata Abigail, si definisce l'orientamento verso le istituzioni e le comunità dell'epoca: favorire partecipazione aperta e ascolto delle diverse voci oppure mantenere un controllo stretto sulle regole per preservare la stabilità.
* **Opzione A — Favorire partecipazione aperta e ascolto (`partecipazione_aperta_americana` = sì):**
* `[silvana] Ascoltare le diverse voci senza soffocarle rende più solida qualunque comunità.`
* *Effetti:* `aff(silvana,brace) +1`, `bilancia +1` (verso Libertà); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Opzione B — Mantenere un controllo stretto per la stabilità (`partecipazione_aperta_americana` = no):**
* `[nerea] Un controllo saldo evita che il disordine travolga chi cerca sicurezza.`
* *Effetti:* `aff(nerea,silvana) +1`, `bilancia -1` (verso Custodia); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Varianti di dialogo successive:**
* *(Se scelto `partecipazione_aperta_americana` = sì)* `[silvana] La libertà di parola rende più viva la giustizia.`
* *(Se scelto `partecipazione_aperta_americana` = no)* `[nerea] La misura serve a non perdere ciò che è fragile.`



**Varianti per presenza**

* Se è presente **Ottaviano Augusto (Ep. 11)**: `[augusto] Un ordinamento dura quando sa lasciare spazio a chi vi partecipa.`
* Se è presente **Luigi XIV (Ep. 34)**: `[luigixiv] L'autorità più solida rispetta il respiro di chi la segue.`

**Boss**

* **Ossessione e azione del frammento:** Abigail Adams è una donna lucida e legata alla giustizia e all'ordine della casa e della società; il frammento trasforma questa spinta in controllo possessivo, spingendola a far scattare un perimetro di luce e pietra per bloccare ogni presenza in un assetto immobile.
* **Scena di liberazione:**
* `[abigail] Il perimetro di luce e pietra svanisce... la brezza torna a muovere le tende della sala.`
* `[washington] *Chinando il capo con misura* La giustizia più vera lascia respirare chi cammina sotto le stesse leggi.`
* `[abigail] *Sospira con un cenno composto* Ho stretto troppo la regola per paura del disordine. La vostra strada resti libera.`
* `[brace] *Resta vicino a Nerea tenendole una mano sulla spalla* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** George Washington decide di unirsi alla squadra per accompagnare le eroine e portare senso del dovere, calma e misura istituzionale attraverso le epoche.
* **Ricordo 1 (Leggero):** Da giovane tracciavo mappe e appunti sui terreni all'aperto mentre il vento muoveva i fogli, finché una volta una raffica fece volare il mio cappello proprio sopra un cespuglio di more e dovetti recuperarlo tra le risate dei compagni.
* **Ricordo 2 (Medio):** Ho imparato che assumersi una responsabilità non significa volere tutto sotto il proprio pugno, ma avere la disciplina di restare saldi e giusti anche quando nessuno ti applaude.
* **Ricordo 3 (Intimo):** Quando restavo sveglio nella tenda ascoltando il rumore della pioggia prima di una giornata decisiva, capii che il comando più degno è quello che protegge senza spegnere la libertà dell'altro.

**Scena del menu Trama (Punto di vista: Brace)**
Quando ho visto Nerea crollare per quei frammenti maledetti, mi si è gelato il sangue. Io non ho mai avuto paura di tirare un colpo, ma averla tra le braccia così pallida e senza fiato mi ha fatto capire quanto rischiamo davvero. Non importa quanto sia dura la strada: io reggo Nerea, e non la lascio sola un secondo.

---

### Filler 37 — Folklore coloniale

**Sinossi**
In un mondo ispirato al folklore coloniale, tra boschi autunnali, ponti di legno e sentieri avvolti nella nebbia, Ichabod Crane affronta le prove con timore superstizioso e slancio inatteso, mentre Katrina Van Tassel, alterata dal frammento e affiancata dal Cavaliere senza testa, trasforma la custodia della propria tenuta, della propria corte e del proprio fascino in un controllo rigido e possessivo che vorrebbe trattenere ogni corteggiatore, ogni ospite e ogni passo in un perimetro immobile. Il tono è folclorico, suggestivo e lievemente ironico, offrendo respiro dopo l'Epoca 37. Prosegue la crisi di Nerea e la gestione di `custodi_liberati` e `lumen_perdonato`. Fermata Katrina, ritrova misura e Ichabod Crane si unisce alla squadra.

**Livelli 1-5**

* **Livello 1.1: boschi d'autunno e ponti sulla nebbia**
* **Situazione:** Lungo un sentiero tra foglie cadute e ponti di legno immersi nella nebbia, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Guarda le foglie cadute con un sorriso misurato* ... Bel bosco d'autunno. Almeno qui le leggende hanno un ritmo lento.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Guarda l'acqua sotto il ponte* ... Qui sembra che anche l'ombra abbia un peso.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Parla a voce bassa* ... Le leggende nascono spesso da ciò che si teme di perdere.`
* `[washington] *Tiene lo sguardo sul sentiero* ... L'ordine nasce dalla calma anche in mezzo alle dicerie.`


* **Dopo la battaglia:**
* `[brace] Primo tratto sul ponte ripulito!`
* `[gnocco] *Mormora da dietro un tronco* ... Anche il Cavaliere sembra trattenuto da un filo che non si vede.`




* **Livello 1.2: l'ardore superstizioso di Ichabod Crane**
* **Situazione:** Ichabod Crane affronta nemici legati al frammento lungo un viottolo, unendo paura delle leggende e coraggio inatteso.
* **Prima della battaglia:**
* `[ichabod] Anche se le storie notturne fanno rizzare i capelli, non lascerò che un'ombra decida chi deve restare in piedi o cadere!`
* `[tancredi] *Annuncia con calma* ... Il coraggio vero si vede quando si va avanti nonostante i brividi.`
* `[brace] Ehi, maestro, hai la faccia di chi ha già visto dieci fantasmi ma non scappa!`
* `[nerea] *Regge il fianco con un respiro corto* ... Katrina vuole bloccare ogni passo in un perimetro rigido.`


* **Dopo la battaglia:**
* `[ichabod] Quando si teme che la tenuta sfugga, si trasforma l'accoglienza in una gabbia.`
* *(Se `custodi_liberati` = no)* `[nerea] *Sfiora la boccetta azzurra con fatica* ... La boccetta brucia sempre di più.`




* **Livello 1.3: il confine tra fascino e prigione**
* **Situazione:** Durante una breve sosta presso una staccionata nel bosco, si riflette su come il desiderio di controllare tutto irrigidisca anche il fascino e l'affetto.
* **Prima della battaglia:**
* `[ichabod] Non si trattiene il cuore di nessuno chiudendo il cancello a doppia mandata.`
* *(Se `aurea_perdonata` = sì o `aurea_rientrata` = sì)* `[aurea] *Voce più franca* ... Anch'io ho imparato che trattenere qualcuno con la paura non lo fa restare davvero.`
* *(Se `aurea_esca` = sì)* `[nerea] *Più distesa* ... Almeno ora non scappi davanti a una scelta.`


* **Dopo la battaglia:**
* `[brace] Bene: non restiamo fermi a guardare la nebbia!`
* `[galileo] *Osserva il sentiero verso la radura* ... Proseguiamo con attenzione.`




* **Livello 1.4: le barriere verso la radura**
* **Situazione:** Davanti alla radura, le guardie del frammento dispongono pali e sbarre per bloccare l'avanzata.
* **Prima della battaglia:**
* `[nayeli] *Tiene ferma l'arma* ... Nessuna sbarra ferma chi avanza con passo deciso.`
* `[brace] *Fa un cenno deciso* ... Facciamo saltare quelle sbarre!`


* **Dopo la battaglia:**
* `[brace] Sbarre superate!`
* `[ichabod] *Tiene la guardia* ... Katrina è lì davanti con il Cavaliere senza testa.`




* **Livello 1.5: Katrina Van Tassel e il Cavaliere senza testa, il cerchio immobile**
* **Situazione:** Prima dello scontro, Katrina — affiancata dal Cavaliere senza testa — fa scattare un cerchio di luce dorata e ombre che blocca e trattiene ogni ospite, ogni corteggiatore e ogni passo in una posizione immutabile perché nulla esca dal suo controllo; fermata, il frammento si spezza.
* **Prima della battaglia:**
* `[katrina] *Fa scattare un cerchio di luce dorata col Cavaliere senza testa* Nessuno uscirà da questa tenuta! Ogni ospite e ogni passo restano bloccati qui per sempre, immobile!`
* `[silvana] Un controllo che toglie il respiro non è custodia, Katrina!`
* `[ichabod] Lascia andare quella presa rigida, Katrina! L'affetto non ha bisogno di prigioni!`
* `[brace] Ehi, signora, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[katrina] *Il cerchio di luce dorata e ombre si dissolve e il Cavaliere abbassa la posa* ... Stavo bloccando ogni cosa perché avevo paura che la mia tenuta perdesse il controllo.`
* `[ichabod] *Abbassa la guardia con un sorriso quieto* ... Hai lasciato che la misura tornasse a guidare il passo, Katrina.`
* *(Se `custodi_liberati` = sì)* `[talia] *Sente il vento calare* ... Anche le ombre più lunghe hanno bisogno di spazio.`





**Boss**

* **Ossessione e azione del frammento:** Katrina Van Tassel è una giovane donna legata alla propria tenuta e al proprio fascino, affiancata dal Cavaliere senza testa; il frammento trasforma questa custodia in controllo possessivo, spingendola a far scattare un cerchio di luce dorata e ombre per bloccare ogni presenza in una posizione immobile.
* **Scena di liberazione:**
* `[katrina] Il cerchio di luce dorata e ombre svanisce... la brezza del bosco torna a muovere le foglie.`
* `[ichabod] *Chinando il capo con misura* La libertà vale più di qualunque incanto o leggenda.`
* `[katrina] *Sospira con un cenno composto* Ho stretto troppo il confine per paura di perdere il controllo. La vostra strada resti libera.`
* `[silvana] *Guarda il gruppo con calma* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** Ichabod Crane decide di unirsi alla squadra per accompagnare le eroine e portare osservazione, ironia e coraggio inatteso attraverso le epoche.
* **Ricordo 1 (Leggero):** Da giovane leggevo racconti di mistero seduto sotto un melo prima che facesse buio, finché una volta una mela matura mi cadde proprio sul cappello facendomi fare un salto tale che i compagni risero fino a sera.
* **Ricordo 2 (Medio):** Ho imparato che avere paura delle ombre non significa arrendersi, ma cercare di guardare con chiarezza ciò che si ha davanti senza farsi paralizzare.
* **Ricordo 3 (Intimo):** Quando camminavo lungo il sentiero nel buio ascoltando il fruscio delle fronde, capii che il coraggio più vero nasce quando decidi di restare saldo per chi ti sta accanto anche quando ti tremano le gambe.

**Cosa cambia nelle relazioni**
L'arco di Aurea prosegue nel ramo scelto, mentre Ichabod Crane porta osservazione, ironia e coraggio inatteso al gruppo.

**Scena del menu Trama (Punto di vista: Aurea)**
Tra questi boschi d'autunno e queste ombre ho pensato a quanto sia facile nascondersi dietro una storia o una battuta quando hai paura di deludere. Se il cammino mi vede ancora con voi, voglio esserci con il cuore più sincero possibile; se resto un passo indietro, non voglio più fuggire appena la strada diventa ripida.

---

### Epoca 38 — Rivoluzione e Napoleone

**Sinossi**
La squadra giunge nell'epoca della Rivoluzione e di Napoleone, tra piazze cariche di fermento, archi di pietra e campi attraversati da spinte rivoluzionarie e ambizioni imperiali. Olympe de Gouges difende i diritti e la parola libera con coraggio civile, mentre Napoleone Bonaparte, alterato dal frammento, trasforma la propria grande spinta di comando e ordinamento in un controllo rigido e possessivo che vorrebbe fissare ogni campagna, ogni legge e ogni passo sotto un'unica volontà immobile. Prosegue la crisi di Nerea sorretta da Brace, insieme a `custodi_liberati` e `lumen_perdonato`. Sconfitto Napoleone, ritrova misura e Olympe de Gouges entra a far parte del gruppo.

**Livelli 1-7**

* **Livello 1.1: piazze rivoluzionarie e archi di pietra**
* **Situazione:** Lungo una piazza lastricata attraversata da vessilli e voci concitate, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Osserva una piazza con un sorriso misurato* ... Qui l'aria ha il sapore delle grandi parole e dei grandi cambiamenti: speriamo di non perdere la misura.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Cammina piano accanto a Talia* ... Qui tutto corre così in fretta che mi sento ancora più fragile.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Parla a voce bassa* ... L'ambizione che vuole piegare tutto a sé è una trappola che conosco fin troppo bene.`
* `[washington] *Tiene lo sguardo sul sentiero* ... L'autorità ha senso quando rispetta chi vi partecipa.`


* **Dopo la battaglia:**
* `[brace] Primo tratto sulla piazza ripulito!`
* `[gnocco] *Mormora da un angolo* ... Anche il maestro voleva che nulla cambiasse senza il suo consenso... ma così nessuno cresce più.`




* **Livello 1.2: la voce libera di Olympe de Gouges**
* **Situazione:** Olympe de Gouges affronta nemici legati al frammento lungo un viale, difendendo i diritti e la dignità di chi viene escluso.
* **Prima della battaglia:**
* `[olympe] I diritti e la dignità non sono concessioni da trattenere in una stanza chiusa, ma il respiro di chi cammina con pari valore!`
* `[elizabethfry] *Annuncia con calma* ... Difendere chi non ha voce rende più giusta qualunque comunità.`
* `[brace] Ehi, cittadina, hai la voce chiara di chi non si lascia zittire facilmente!`
* `[nerea] Il frammento sta spingendo Napoleone a bloccare ogni passo in un comando rigido.`


* **Dopo la battaglia:**
* `[olympe] Quando si teme che l'imperio sfugga, si trasforma il comando in una gabbia.`
* *(Se `custodi_liberati` = no)* `[nerea] *Porta una mano al petto con un respiro affannoso* ... La boccetta... brucia sempre di più.`




* **Livello 1.3: il respiro corto di Nerea e la mano ferma di Brace**
* **Situazione:** Durante una breve sosta lungo la piazza, Nerea accusa un nuovo cedimento legato ai frammenti della boccetta azzurra, ma Brace le resta accanto con fermezza senza lasciarla cadere.
* **Prima della battaglia:**
* `[nerea] *Si appoggia a un muretto con il viso pallido e la boccetta azzurra che brilla a scatti freddi* ... Brace... i frammenti mi stanno consumando... sento che mi manca l'aria...`
* `[brace] *Si ferma subito mettendole un braccio intorno alle spalle e reggendola con forza* ... Ci sono io qui, Nerea. Non ti lascio andare. Respira piano, una boccata alla volta.`
* `[silvana] *Guarda Nerea con profonda apprensione* ... Dobbiamo trovare una via per liberare i Custodi senza distruggere te, Nerea.`
* `[olympe] *Si avvicina con sguardo attento* ... Chi porta un peso così grande merita rispetto e riparo.`


* **Dopo la battaglia:**
* `[nerea] *Riprende un respiro più regolare appoggiata a Brace* ... Grazie... non so come farei senza di te.`
* `[brace] *Sorride con calore trattenuto* ... Non devi provarci. Ci sono io.`




* **Livello 1.4: le barricate verso il comando**
* **Situazione:** Lungo la via verso il comando, le guardie del frammento dispongono sbarre e stendardi per bloccare l'avanzata.
* **Prima della battaglia:**
* `[nayeli] *Tiene ferma l'arma* ... Nessuna sbarra ferma chi avanza con passo deciso.`
* `[brace] *Fa un cenno deciso* ... Facciamo largo tra quelle sbarre!`


* **Dopo la battaglia:**
* `[brace] Sbarre superate!`
* `[olympe] *Tiene la guardia* ... Napoleone è lì davanti.`




* **Livello 1.5: l'eco tra le colonne dell'arco**
* **Situazione:** Tra le colonne dell'arco risuona un'eco della voce del Collezionista legata all'immobilità garantita da un comando assoluto.
* **Prima della battaglia:**
* `[coll] Ciò che è fissato sotto un unico comando non conosce il tumulto del cambiamento.`
* `[olympe] E ciò che è fissato sotto un unico comando perde la libertà che lo fa vivere!`


* **Dopo la battaglia:**
* `[silvana] *Guarda la soglia* ... Napoleone è lì davanti.`
* `[brace] Facciamolo tornare in sé!`




* **Livello 1.6: l'ultima soglia verso la sala del comando**
* **Situazione:** Davanti alla sala del comando, sentinelle alterate dal frammento serrano le file intorno al perimetro.
* **Prima della battaglia:**
* `[olympe] Il frammento ha irrigidito il suo desiderio di tenere fermo ogni passo.`
* `[brace] Apriamo il varco senza esitare!`


* **Dopo la battaglia:**
* `[nerea] *Tiene la guardia con fatica ma con ostinazione* ... Napoleone è davanti a noi.`
* `[okuni] Prepariamoci a spezzare quel vincolo.`




* **Livello 1.7: Napoleone Bonaparte, il condottiero del comando immobile**
* **Situazione:** Prima dello scontro, Napoleone fa scattare un cerchio di luce dorata e ferro intorno alla sala che blocca e trattiene ogni campagna, ogni legge e ogni passo in un assetto immutabile perché nulla sfugga al suo comando; sconfitto, il frammento si spezza.
* **Prima della battaglia:**
* `[napoleone] *Fa scattare un cerchio di luce dorata e ferro* Nessuna campagna andrà perduta e nessun passo uscirà dal mio comando! Tutto resta fissato qui per sempre, immobile!`
* `[silvana] Un comando che toglie il respiro non è grandezza, Napoleone!`
* `[olympe] Lascia che le persone siano libere fuori da un ordine imposto a forza!`
* `[brace] Ehi, generale, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[napoleone] *Il cerchio di luce dorata e ferro si dissolve* ... Stavo bloccando ogni cosa perché avevo paura che il mio ordine andasse in frantumi.`
* `[olympe] *Abbassa la guardia con un cenno calmo* ... Hai lasciato che la misura tornasse a guidare il passo, Napoleone.`
* *(Se `custodi_liberati` = sì)* `[talia] *Guarda la sala schiarirsi* ... Anche noi eravamo fermi in un tempo che non ci apparteneva.`





**Dilemma (Livello 38.7)**

* **Situazione:** Liberato Napoleone, si definisce l'orientamento verso le leggi e le comunità dell'epoca: favorire libertà civili e confronto aperto pur accettando fermenti oppure mantenere un controllo stretto sull'ordine per evitare fratture.
* **Opzione A — Favorire libertà civili e confronto aperto (`liberta_civili_rivoluzione` = sì):**
* `[silvana] Difendere la libertà delle persone rende più forte qualunque società.`
* *Effetti:* `aff(silvana,brace) +1`, `bilancia +1` (verso Libertà); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Opzione B — Mantenere un controllo stretto per l'ordine (`liberta_civili_rivoluzione` = no):**
* `[nerea] Un controllo saldo evita che fratture brusche travolgano chi cerca stabilità.`
* *Effetti:* `aff(nerea,silvana) +1`, `bilancia -1` (verso Custodia); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Varianti di dialogo successive:**
* *(Se scelto `liberta_civili_rivoluzione` = sì)* `[silvana] La libertà rende più viva la giustizia.`
* *(Se scelto `liberta_civili_rivoluzione` = no)* `[nerea] La cautela serve quando tutto cambia in fretta.`



**Varianti per presenza**

* Se è presente **Voltaire (Ep. 35)**: `[voltaire] La libertà di parola e di esame rende più lucido qualunque ordine.`
* Se è presente **George Washington (Ep. 37)**: `[washington] La misura del comando si vede nel rispetto per chi cammina con te.`

**Boss**

* **Ossessione e azione del frammento:** Napoleone Bonaparte è un condottiero legato alla spinta di comando e all'ordinamento; il frammento trasforma questa spinta in controllo possessivo, spingendolo a far scattare un cerchio di luce dorata e ferro per bloccare ogni presenza in un assetto immobile.
* **Scena di liberazione:**
* `[napoleone] Il cerchio di luce dorata e ferro svanisce... la brezza torna a muovere i drappi della sala.`
* `[olympe] *Chinando il capo con misura* La vera grandezza rispetta la libertà di chi vive sotto le stesse leggi.`
* `[napoleone] *Sospira con un cenno composto* Ho stretto troppo il comando per paura di perderne il filo. La vostra strada resti libera.`
* `[brace] *Resta vicino a Nerea tenendole una mano sulla spalla* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** Olympe de Gouges decide di unirsi alla squadra per accompagnare le eroine e portare coraggio civile, parola libera e dignità attraverso le epoche.
* **Ricordo 1 (Leggero):** Da giovane annotavo pensieri su fogli sparsi mentre passeggiavo lungo il viale prima di sera, finché una volta una folata di vento fece volare le mie pagine proprio verso un gruppo di passanti che dovettero aiutarmi a raccoglierle ridendo.
* **Ricordo 2 (Medio):** Ho imparato che difendere i diritti e la dignità di chi viene escluso non significa alzare la voce per dominare, ma restare fedeli alla verità anche quando è scomoda.
* **Ricordo 3 (Intimo):** Quando restavo sveglia a scrivere nel silenzio della notte ascoltando il rumore della città, capii che la parola più forte è quella che non chiede permesso per difendere chi ha bisogno di giustizia.

**Scena del menu Trama (Punto di vista: Brace)**
Vedere Nerea che non riesce quasi a respirare per quei frammenti mi fa stringere lo stomaco ogni volta. Non mi interessa chi comanda o quale epoca attraversiamo: io resto lì, a reggerla quando le tremano le gambe, e spero con tutta l'anima che troviamo una via per liberarla da quel peso.

---

### Filler 38 — Napoleonic Fantasy

**Sinossi**
In un mondo di Napoleonic Fantasy, tra bastioni illuminati da lanterne magiche, strade d'inverno e saloni d'intrigo, Aurore de Valmont, comandante della guardia, affronta le prove con disciplina leale e coraggio, mentre Edmond Dantès, conte di Montecristo alterato dal frammento, trasforma il proprio disegno di controllo, misura e resa dei conti in un vincolo rigido e possessivo che vorrebbe trattenere ogni filo, ogni destino e ogni presenza in un assetto immobile. Il tono è avventuroso, elegante e lievemente ironico, offrendo respiro dopo l'Epoca 38. Prosegue la crisi di Nerea e la gestione di `custodi_liberati` e `lumen_perdonato`. Fermato Edmond Dantès, ritrova misura e Aurore de Valmont si unisce alla squadra.

**Livelli 1-5**

* **Livello 1.1: bastioni d'inverno e lanterne di fuoco**
* **Situazione:** Lungo un bastione spazzato dal vento freddo e illuminato da lanterne, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Osserva una lanterna con un sorriso misurato* ... Bel bastione. Almeno qui nessuno fa finta di non avere un piano.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Stringe il mantello* ... Qui l'aria fredda punge, ma camminare insieme ci aiuta a non perdere il passo.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Parla a voce bassa* ... Anche chi cerca di reggere tutto da solo finisce per irrigidirsi sotto il frammento.`
* `[olympe] *Tiene lo sguardo sul parapetto* ... La giustizia ha bisogno di misura per non diventare vendetta.`


* **Dopo la battaglia:**
* `[brace] Primo tratto sul bastione ripulito!`
* `[gnocco] *Mormora da un angolo* ... Anche il maestro voleva che nulla cambiasse senza il suo consenso... ma così nessuno cresce più.`




* **Livello 1.2: la disciplina leale di Aurore de Valmont**
* **Situazione:** Aurore de Valmont affronta nemici legati al frammento lungo un camminamento, mostrando prontezza d'armi e lealtà verso chi difende.
* **Prima della battaglia:**
* `[aurore] Una guardia onora la propria divisa quando protegge le persone, non quando chiude ogni varco con la paura!`
* `[bradamante] *Annuncia con calma* ... Il coraggio sul campo ha forza quando non dimentica l'umanità.`
* `[brace] Ehi, comandante, hai la spada ferma e il passo sicuro!`
* `[nerea] *Regge il fianco con un respiro corto* ... Dantès vuole bloccare ogni filo e ogni passo in un assetto rigido.`


* **Dopo la battaglia:**
* `[aurore] Quando si teme che il proprio disegno sfugga, si trasforma il controllo in una gabbia.`
* *(Se `custodi_liberati` = no)* `[nerea] *Sfiora la boccetta azzurra con fatica* ... La boccetta brucia sempre di più.`




* **Livello 1.3: il confine tra giustizia e gabbia**
* **Situazione:** Durante una breve sosta presso una torre di guardia, si riflette su come il desiderio di controllare tutto irrigidisca anche chi cerca di fare giustizia.
* **Prima della battaglia:**
* `[aurore] Chi vuole trattenere ogni filo per non lasciare nulla al caso finisce per stringere troppo anche chi gli sta vicino.`
* *(Se `aurea_perdonata` = sì o `aurea_rientrata` = sì)* `[aurea] *Voce più franca* ... Anch'io ho imparato che trattenere qualcuno con la paura non lo fa restare davvero.`
* *(Se `aurea_esca` = sì)* `[nerea] *Più distesa* ... Almeno ora non scappi davanti a una scelta.`


* **Dopo la battaglia:**
* `[brace] Bene: non restiamo fermi a guardare il vento!`
* `[galileo] *Osserva la rampa verso il salone* ... Proseguiamo con attenzione.`




* **Livello 1.4: le porte del salone d'inverno**
* **Situazione:** Davanti alle porte del salone, le guardie del frammento fanno scattare catenacci e sbarre per bloccare l'accesso.
* **Prima della battaglia:**
* `[nayeli] *Tiene ferma l'arma* ... Nessun catenaccio ferma chi avanza con passo deciso.`
* `[brace] *Fa un cenno deciso* ... Facciamo saltare quei catenacci!`


* **Dopo la battaglia:**
* `[brace] Catenacci superati!`
* `[aurore] *Tiene la guardia* ... Dantès è lì davanti.`




* **Livello 1.5: Edmond Dantès, il conte del vincolo immobile**
* **Situazione:** Prima dello scontro, Dantès fa scattare un cerchio di luce dorata e ombre intorno al salone che blocca e trattiene ogni filo, ogni destino e ogni presenza in una posizione immutabile perché nulla sfugga al suo controllo; fermato, il frammento si spezza.
* **Prima della battaglia:**
* `[dantes] *Fa scattare un cerchio di luce dorata e ombre* Nessun filo andrà sciolto e nessun passo uscirà da questo ordine! Tutto resta fissato qui per sempre, immobile!`
* `[silvana] Un controllo che toglie il respiro non è giustizia, Edmond!`
* `[aurore] Lascia andare quella presa rigida, Dantès! Il futuro non si tiene in una gabbia!`
* `[brace] Ehi, conte, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[dantes] *Il cerchio di luce dorata e ombre si dissolve* ... Stavo bloccando ogni cosa perché avevo paura che il mio controllo andasse in frantumi.`
* `[aurore] *Abbassa la guardia con un sorriso quieto* ... Hai lasciato che la misura tornasse a guidare il passo, Edmond.`
* *(Se `custodi_liberati` = sì)* `[talia] *Guarda la sala schiarirsi* ... Anche noi eravamo fermi in un tempo che non ci apparteneva.`





**Boss**

* **Ossessione e azione del frammento:** Edmond Dantès, conte di Montecristo, è un uomo segnato da prove dure e dal desiderio di controllo e resa dei conti; il frammento trasforma questa spinta in controllo possessivo, spingendolo a far scattare un cerchio di luce dorata e ombre per bloccare ogni presenza in un assetto immobile.
* **Scena di liberazione:**
* `[dantes] Il cerchio di luce dorata e ombre svanisce... la brezza torna a muovere le tende del salone.`
* `[aurore] *Chinando il capo con misura* La libertà vale più di qualunque controllo o rivalsa.`
* `[dantes] *Sospira con un cenno composto* Ho stretto troppo i fili per paura di perdere il controllo. La vostra strada resti libera.`
* `[silvana] *Guarda il gruppo con calma* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** Aurore de Valmont decide di unirsi alla squadra per accompagnare le eroine e portare disciplina leale, coraggio e misura attraverso le epoche.
* **Ricordo 1 (Leggero):** Da giovane mi allenavo con la spada lungo il cortile della caserma prima che sorgesse il sole mentre la brina luccicava sulle pietre, finché una volta scivolai su una lastra gelata e dovetti rialzarmi con un salto goffo tra le risate delle reclute.
* **Ricordo 2 (Medio):** Ho imparato che il coraggio non consiste nel non avere paura, ma nel non lasciare che la paura ti chiuda il cuore verso chi ti sta accanto.
* **Ricordo 3 (Intimo):** Quando facevo la ronda notturna osservando le lanterne accendersi nella nebbia, capii che la lealtà più vera è restare saldi per proteggere chi ha bisogno di riparo senza perdere la propria umanità.

**Cosa cambia nelle relazioni**
L'arco di Aurea prosegue nel ramo scelto, mentre Aurore de Valmont porta disciplina leale e coraggio al gruppo.

**Scena del menu Trama (Punto di vista: Aurea)**
Tra questi bastioni freddi e queste lanterne ho pensato a quanto sia facile legare tutto a un piano per non restare feriti. Se il cammino mi vede ancora con voi, voglio esserci con il cuore più sincero possibile; se resto un passo indietro, non voglio più fuggire appena la strada diventa ripida.

---

### Epoca 39 — Restaurazione e Moti

**Sinossi**
La squadra giunge nell'epoca della Restaurazione e dei Moti, tra salotti discreti, piazze sorvegliate e strade cariche di attesa e riscatto. Cristina Trivulzio di Belgiojoso affronta le tensioni con impegno civile, cultura e slancio verso la libertà, mentre Klemens von Metternich, alterato dal frammento, trasforma il proprio desiderio di equilibrio e stabilità diplomatica in un controllo rigido e possessivo che vorrebbe fissare ogni confine, ogni moto e ogni presenza in un assetto immobile. Prosegue la crisi di Nerea sorretta da Brace, insieme a `custodi_liberati` e `lumen_perdonato`. Sconfitto Metternich, ritrova misura e Cristina Trivulzio di Belgiojoso entra a far parte del gruppo.

**Livelli 1-7**

* **Livello 1.1: viali sorvegliati e cortili d'attesa**
* **Situazione:** Lungo un viale alberato sorvegliato da sentinelle, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Osserva il viale con un sorriso misurato* ... Qui l'aria ha il profumo delle cose che aspettano di cambiare: speriamo di tenere il passo.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Cammina piano accanto a Talia* ... Qui tutto sembra trattenuto come dentro un respiro lungo.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Parla a voce bassa* ... Anche il desiderio di mantenere tutto com'era può irrigidirsi sotto il frammento.`
* `[olympe] *Tiene lo sguardo sul viale* ... La libertà ha bisogno di spazio per non spezzarsi.`


* **Dopo la battaglia:**
* `[brace] Primo tratto sul viale ripulito!`
* `[gnocco] *Mormora da un angolo* ... Anche il maestro voleva che nulla cambiasse senza il suo consenso... ma così nessuno cresce più.`




* **Livello 1.2: l'impegno civile di Cristina Trivulzio di Belgiojoso**
* **Situazione:** Cristina Trivulzio di Belgiojoso affronta nemici legati al frammento lungo un cortile, unendo cultura, coraggio e dedizione verso la libertà.
* **Prima della battaglia:**
* `[cristinabelgiojoso] La cultura e il coraggio civile non si spengono chiudendo una porta: si rafforzano quando si difende la dignità di chi cerca libertà!`
* `[matilde] *Annuncia con calma* ... L'impegno che rispetta chi cammina con te regge anche nelle prove più dure.`
* `[brace] Ehi, principessa, hai lo sguardo vivo di chi non si lascia intimidire dalle cancellate!`
* `[nerea] *Regge il fianco con un respiro corto* ... Metternich vuole bloccare ogni moto e ogni confine in un assetto rigido.`


* **Dopo la battaglia:**
* `[cristinabelgiojoso] Quando si teme che l'assetto si muova, si trasforma la stabilità in una gabbia.`
* *(Se `custodi_liberati` = no)* `[nerea] *Porta una mano al petto con un respiro affannoso* ... La boccetta... brucia sempre di più.`




* **Livello 1.3: il sostegno di Brace mentre Nerea resiste**
* **Situazione:** Durante una breve sosta lungo il cortile, Nerea vacilla per la fatica legata ai frammenti della boccetta azzurra e Brace le resta accanto con mano ferma e affetto sincero.
* **Prima della battaglia:**
* `[nerea] *Si ferma appoggiandosi a un pilastro, il respiro corto e il volto segnato dalla stanchezza* ... Brace... sento che ogni passo pesa come piombo...`
* `[brace] *Le si mette subito al fianco sostenendola con decisione* ... Ci sono io qui, Nerea. Appoggiati pure, non ti mollo.`
* `[silvana] *Guarda Nerea con gravità* ... Dobbiamo trovare la chiave per liberare i Custodi senza che tu debba pagare questo prezzo.`
* `[cristinabelgiojoso] *Guarda Nerea con rispetto* ... Chi affronta una prova così grande merita cura e lealtà.`


* **Dopo la battaglia:**
* `[nerea] *Riprende un respiro più calmo accanto a Brace* ... Grazie... restare qui è possibile solo perché ci sei tu.`
* `[brace] *Le stringe la mano con calore* ... Sempre.`




* **Livello 1.4: le cancellate della cancelleria**
* **Situazione:** Davanti alle cancellate della cancelleria, le guardie del frammento fanno scorrere sbarre e catenacci per bloccare l'accesso.
* **Prima della battaglia:**
* `[nayeli] *Tiene ferma l'arma* ... Nessun catenaccio ferma chi avanza con passo deciso.`
* `[brace] *Fa un cenno deciso* ... Facciamo saltare quei catenacci!`


* **Dopo la battaglia:**
* `[brace] Catenacci superati!`
* `[cristinabelgiojoso] *Tiene la guardia* ... Metternich è lì davanti.`




* **Livello 1.5: l'eco tra le colonne del salone**
* **Situazione:** Tra le colonne del salone risuona un'eco della voce del Collezionista legata all'immobilità garantita da un equilibrio assoluto.
* **Prima della battaglia:**
* `[coll] Ciò che è fissato in un equilibrio immutabile non conosce il tumulto del cambiamento.`
* `[cristinabelgiojoso] E ciò che è fissato in un equilibrio immutabile soffoca la vita che chiede libertà!`


* **Dopo la battaglia:**
* `[silvana] *Guarda la soglia* ... Metternich è lì davanti.`
* `[brace] Facciamolo tornare in sé!`




* **Livello 1.6: l'ultima soglia verso la sala diplomatica**
* **Situazione:** Davanti alla sala diplomatica, sentinelle alterate dal frammento serrano le file intorno al perimetro.
* **Prima della battaglia:**
* `[cristinabelgiojoso] Il frammento ha irrigidito il suo desiderio di tenere fermo ogni confine.`
* `[brace] Apriamo il varco senza esitare!`


* **Dopo la battaglia:**
* `[nerea] *Tiene la guardia con fatica ma con ostinazione* ... Metternich è davanti a noi.`
* `[okuni] Prepariamoci a spezzare quel vincolo.`




* **Livello 1.7: Klemens von Metternich, il custode dell'assetto immobile**
* **Situazione:** Prima dello scontro, Metternich fa scattare una barriera di luce e pietra intorno alla sala che blocca e trattiene ogni confine, ogni moto e ogni presenza in una posizione immutabile perché nulla alteri l'equilibrio imposto; sconfitto, il frammento si spezza.
* **Prima della battaglia:**
* `[metternich] *Fa scattare una barriera di luce e pietra* Nessun confine verrà più mosso e nessun moto uscirà da questo assetto! Tutto resta fissato qui per sempre, immobile!`
* `[silvana] Un equilibrio che toglie il respiro non è pace, Metternich!`
* `[cristinabelgiojoso] Lascia che le persone siano libere fuori da un ordine imposto a forza!`
* `[brace] Ehi, cancelliere, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[metternich] *La barriera di luce e pietra si dissolve* ... Stavo bloccando ogni cosa perché avevo paura che il mio ordine andasse in frantumi.`
* `[cristinabelgiojoso] *Abbassa la guardia con un cenno calmo* ... Hai lasciato che la misura tornasse a guidare il passo, Klemens.`
* *(Se `custodi_liberati` = sì)* `[talia] *Guarda la sala schiarirsi* ... Anche noi eravamo fermi in un tempo che non ci apparteneva.`





**Dilemma (Livello 39.7)**

* **Situazione:** Liberato Metternich, si definisce l'orientamento verso le libertà e le comunità dell'epoca: favorire spazi di libertà e partecipazione pur affrontando tensioni oppure mantenere un controllo stretto sull'assetto per preservare la quiete.
* **Opzione A — Favorire spazi di libertà e partecipazione (`liberta_moti_restaurazione` = sì):**
* `[silvana] Difendere la libertà delle persone rende più forte qualunque comunità.`
* *Effetti:* `aff(silvana,brace) +1`, `bilancia +1` (verso Libertà); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Opzione B — Mantenere un controllo stretto per la quiete (`liberta_moti_restaurazione` = no):**
* `[nerea] Un controllo saldo evita che fratture brusche travolgano chi cerca stabilità.`
* *Effetti:* `aff(nerea,silvana) +1`, `bilancia -1` (verso Custodia); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Varianti di dialogo successive:**
* *(Se scelto `liberta_moti_restaurazione` = sì)* `[silvana] La libertà rende più viva la giustizia.`
* *(Se scelto `liberta_moti_restaurazione` = no)* `[nerea] La cautela serve quando tutto cambia in fretta.`



**Varianti per presenza**

* Se è presente **Matilde di Canossa (Ep. 23)**: `[matilde] La mediazione ha valore quando rispetta chi cerca libertà e dignità.`
* Se è presente **Olympe de Gouges (Ep. 38)**: `[olympe] I diritti e la parola libera non si spengono con un recinto.`

**Boss**

* **Ossessione e azione del frammento:** Klemens von Metternich è uno statista legato alla stabilità e all'equilibrio diplomatico; il frammento trasforma questa spinta in controllo possessivo, spingendolo a far scattare una barriera di luce e pietra per bloccare ogni presenza in un assetto immobile.
* **Scena di liberazione:**
* `[metternich] La barriera di luce e pietra svanisce... la brezza torna a muovere le tende della sala.`
* `[cristinabelgiojoso] *Chinando il capo con misura* La stabilità più vera nasce dal rispetto della libertà, non dalla costrizione.`
* `[metternich] *Sospira con un cenno composto* Ho stretto troppo l'assetto per paura del disordine. La vostra strada resti libera.`
* `[brace] *Resta vicino a Nerea tenendole una mano sulla spalla* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** Cristina Trivulzio di Belgiojoso decide di unirsi alla squadra per accompagnare le eroine e portare impegno civile, cultura e coraggio attraverso le epoche.
* **Ricordo 1 (Leggero):** Da giovane leggevo e annotavo pensieri seduta vicino alle finestre mentre il vento muoveva le tende, finché una volta feci cadere un calamaio su un foglio di brutta e dovetti ricopiarlo ridendo per la mia fretta.
* **Ricordo 2 (Medio):** Ho imparato che il coraggio civile non consiste nel cercare applausi, ma nel restare saldi per la libertà e la dignità anche quando il clima intorno è ostile.
* **Ricordo 3 (Intimo):** Quando ascoltavo le voci di chi sperava in un domani più libero guardando la luce del mattino entrare nella stanza, capii che la cultura e la libertà camminano insieme quando non chiudono il cuore all'altro.

**Scena del menu Trama (Punto di vista: Brace)**
Vedere Nerea che tiene duro anche quando i frammenti la logorano mi fa sentire quanto sia forte, ma anche quanto sia fragile. Non mi importa quale epoca stiamo attraversando: io resto accanto a lei e non la lascio sola un attimo.

---

### Filler 39 — Barricate di Parigi

**Sinossi**
In un mondo ispirato alle barricate di Parigi, tra strade strette, ciottoli sollevati e lanterne accese nella notte, Jean Valjean affronta le prove con compassione, forza d'animo e lealtà verso chi è in difficoltà, mentre Javert, alterato dal frammento, trasforma il proprio senso della legge, della regola e dell'ordine in un controllo rigido e possessivo che vorrebbe fissare ogni strada, ogni barricata e ogni destino in un assetto immobile. (Cosette non compare in quanto minorenne; Fantine può essere ricordata nel menu Trama). Prosegue la crisi di Nerea e la gestione di `custodi_liberati` e `lumen_perdonato`. Fermato Javert, ritrova misura e Jean Valjean si unisce alla squadra.

**Livelli 1-5**

* **Livello 1.1: ciottoli sollevati e vicoli della notte**
* **Situazione:** Lungo una strada stretta tra ciottoli e lanterne tremolanti, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Osserva una lanterna con un sorriso misurato* ... Bel vicolo notturno. Almeno qui nessuno fa finta che non ci sia nulla in gioco.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Cammina piano accanto a Talia* ... Qui l'aria è stretta, ma restiamo uniti.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Parla a voce bassa* ... Anche la legge più rigida diventa una gabbia quando perde la pietà sotto il frammento.`
* `[cristinabelgiojoso] *Tiene lo sguardo sul selciato* ... La giustizia ha bisogno di cuore per non diventare durezza cieca.`


* **Dopo la battaglia:**
* `[brace] Primo tratto sul selciato ripulito!`
* `[gnocco] *Mormora da un angolo* ... Anche il maestro voleva che nulla cambiasse senza il suo consenso... ma così nessuno cresce più.`




* **Livello 1.2: la compassione salda di Jean Valjean**
* **Situazione:** Jean Valjean affronta nemici legati al frammento lungo un passaggio, mostrando forza d'animo, pietà e coraggio.
* **Prima della battaglia:**
* `[jeanvaljean] La forza vera non serve per schiacciare chi ha sbagliato o chi soffre, ma per proteggere la dignità di chi cammina con te!`
* `[elizabethfry] *Annuncia con calma* ... La compassione che non giudica con durezza ridà respiro a chi è caduto.`
* `[brace] Ehi, hai le spalle larghe e il cuore fermo di chi non volta le spalle!`
* `[nerea] *Regge il fianco con un respiro corto* ... Javert vuole bloccare ogni strada e ogni passo in un assetto rigido.`


* **Dopo la battaglia:**
* `[jeanvaljean] Quando si teme che la regola ceda, si trasforma la legge in una gabbia.`
* *(Se `custodi_liberati` = no)* `[nerea] *Sfiora la boccetta azzurra con fatica* ... La boccetta brucia sempre di più.`




* **Livello 1.3: il peso di ciò che resta da custodire**
* **Situazione:** Durante una breve sosta presso una barricata in pietra, si riflette su come il dovere non debba cancellare la misericordia.
* **Prima della battaglia:**
* `[jeanvaljean] Seguire ciò che è giusto non significa chiudere gli occhi davanti al dolore di chi hai davanti.`
* *(Se `aurea_perdonata` = sì o `aurea_rientrata` = sì)* `[aurea] *Voce più franca* ... Anch'io ho imparato che non basta scappare per cancellare un errore: serve restare e fare la propria parte.`
* *(Se `aurea_esca` = sì)* `[nerea] *Più distesa* ... Almeno ora non scappi davanti a una scelta.`


* **Dopo la battaglia:**
* `[brace] Bene: non restiamo fermi a guardare le lanterne!`
* `[galileo] *Osserva il passaggio verso la piazza* ... Proseguiamo con attenzione.`




* **Livello 1.4: le travi e le sbarre lungo la via**
* **Situazione:** Davanti alla piazza, le guardie del frammento dispongono travi e sbarre per bloccare l'avanzata.
* **Prima della battaglia:**
* `[nayeli] *Tiene ferma l'arma* ... Nessuna sbarra ferma chi avanza con passo deciso.`
* `[brace] *Fa un cenno deciso* ... Facciamo saltare quelle sbarre!`


* **Dopo la battaglia:**
* `[brace] Sbarre superate!`
* `[jeanvaljean] *Tiene la guardia* ... Javert è lì davanti.`




* **Livello 1.5: Javert, l'esecutore della regola immobile**
* **Situazione:** Prima dello scontro, Javert fa scattare un cerchio di luce e ferro intorno alla barricata che blocca e trattiene ogni strada, ogni passo e ogni presenza in un assetto immutabile perché nulla devii dalla regola; fermato, il frammento si spezza.
* **Prima della battaglia:**
* `[javert] *Fa scattare un cerchio di luce e ferro* Nessuna deviazione e nessun passo uscirà da questa regola! Tutto resta fissato qui per sempre, immobile!`
* `[silvana] Una regola che toglie il respiro non è giustizia, Javert!`
* `[jeanvaljean] Lascia andare quella presa rigida, Javert! La pietà non spezza la legge, la rende umana!`
* `[brace] Ehi, ispettore, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[javert] *Il cerchio di luce e ferro si dissolve* ... Stavo bloccando ogni cosa perché avevo paura che la regola andasse in frantumi.`
* `[jeanvaljean] *Abbassa la guardia con un cenno calmo* ... Hai lasciato che la misura tornasse a guidare il passo, Javert.`
* *(Se `custodi_liberati` = sì)* `[talia] *Guarda la strada schiarirsi* ... Anche noi eravamo fermi in un tempo che non ci apparteneva.`





**Boss**

* **Ossessione e azione del frammento:** Javert è un uomo legato al rigore della legge e della regola; il frammento trasforma questo rigore in controllo possessivo, spingendolo a far scattare un cerchio di luce e ferro per bloccare ogni presenza in un assetto immobile.
* **Scena di liberazione:**
* `[javert] Il cerchio di luce e ferro svanisce... la brezza torna a muovere le lanterne della strada.`
* `[jeanvaljean] *Chinando il capo con misura* La giustizia più vera non dimentica mai la dignità dell'altro.`
* `[javert] *Sospira con un cenno composto* Ho stretto troppo la regola per paura del disordine. La vostra strada resti libera.`
* `[silvana] *Guarda il gruppo con calma* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** Jean Valjean decide di unirsi alla squadra per accompagnare le eroine e portare compassione, forza d'animo e lealtà attraverso le epoche.
* **Ricordo 1 (Leggero):** Da giovane lavoravo all'aperto tra gli attrezzi e le balle di fieno prima che facesse buio, finché una volta inciampai su una corda arrotolata e dovetti rialzarmi mentre i compagni mi porgevano la mano ridendo.
* **Ricordo 2 (Medio):** Ho imparato che il coraggio non consiste nel chiudere il cuore per non soffrire, ma nel restare fedeli alla bontà anche quando il mondo ti tratta con durezza.
* **Ricordo 3 (Intimo):** Quando camminavo lungo la strada nel silenzio della notte sentendo il vento tra le case, capii che il bene più grande è custodire la dignità di chi è fragile senza chiedere nulla in cambio.

**Cosa cambia nelle relazioni**
L'arco di Aurea prosegue nel ramo scelto, mentre Jean Valjean porta compassione e forza d'animo al gruppo.

**Scena del menu Trama (Punto di vista: Jean Valjean)**
Ripensando a chi ha pagato sulla propria pelle il peso della miseria e del giudizio — come Fantine, che ho portato nel cuore per il dolore ingiusto che ha patito — sento quanto sia prezioso proteggere chi è fragile senza chiuderlo in una gabbia. Qui non c'è posto per la durezza cieca: solo per il rispetto e la cura di chi cammina con noi.

---

### Epoca 40 — Risorgimento

**Sinossi**
La squadra giunge nell'epoca del Risorgimento, tra piazze, strade e dibattiti dove si intrecciano diplomazia e slancio rivoluzionario. Camillo Benso di Cavour agisce con tessitura politica e calcolo diplomatico per costruire un assetto unitario e duraturo, mentre Anita Garibaldi, alterata dal frammento, trasforma il proprio coraggio rivoluzionario e la spinta all'azione diretta in un controllo rigido e possessivo che vorrebbe fissare ogni battaglia, ogni impulso e ogni presenza in un assetto immobile (diplomazia contro rivoluzione). Prosegue la crisi di Nerea sorretta da Brace, insieme a `custodi_liberati` e `lumen_perdonato`. Sconfitta Anita, ritrova misura e Camillo Benso di Cavour entra a far parte del gruppo.

**Livelli 1-7**

* **Livello 1.1: piazze e strade del Risorgimento**
* **Situazione:** Lungo una strada fiancheggiata da portici e piazze aperte, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Osserva la piazza con un sorriso misurato* ... Qui si sente l'aria di chi vuole unire pezzi sparsi: speriamo di non perdere la misura.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Cammina piano accanto a Talia* ... Anche qui sentiamo il peso del tempo, ma non siamo soli.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Parla a voce bassa* ... Anche l'ardore più nobile si irrigidisce quando il frammento pretende di trattenere tutto a sé.`
* `[cristinabelgiojoso] *Tiene lo sguardo sulla piazza* ... La libertà ha bisogno di visione e di ascolto per durare.`


* **Dopo la battaglia:**
* `[brace] Primo tratto sulla piazza ripulito!`
* `[gnocco] *Mormora da un angolo* ... Anche il maestro voleva che nulla cambiasse senza il suo consenso... ma così nessuno cresce più.`




* **Livello 1.2: la tessitura diplomatica di Cavour**
* **Situazione:** Camillo Benso di Cavour affronta nemici legati al frammento lungo un viale, mostrando visione strategica, mediazione e calcolo politico.
* **Prima della battaglia:**
* `[cavour] La diplomazia costruisce ponti e alleanze dove la sola spinta isolata rischia di spezzarsi, purché non dimentichi la libertà delle persone!`
* `[richelieu] *Annuncia con calma* ... Il calcolo politico ha valore quando sa tenere insieme l'insieme senza soffocarlo.`
* `[brace] Ehi, statista, hai la mente veloce di chi muove le pedine con un piano preciso!`
* `[nerea] *Regge il fianco con un respiro corto* ... Il frammento sta spingendo Anita a bloccare ogni slancio rivoluzionario in un assetto rigido.`


* **Dopo la battaglia:**
* `[cavour] Quando si teme che lo slancio si disperda, si trasforma l'azione in una gabbia.`
* *(Se `custodi_liberati` = no)* `[nerea] *Porta una mano al petto con un respiro affannoso* ... La boccetta... brucia sempre di più.`




* **Livello 1.3: diplomazia e rivoluzione a confronto**
* **Situazione:** Durante una breve sosta presso una fontana nella piazza, Cavour e le compagne confrontano la via della trattativa e della mediazione con l'urgenza rivoluzionaria alterata dal frammento.
* **Prima della battaglia:**
* `[cavour] Senza accordi e mediazione si rischia di disperdere ciò che si conquista; ma una mediazione senza anima diventa solo un rinvio.`
* `[jeanvaljean] *Annuncia con calma* ... Ciò che conta è non lasciare mai indietro chi soffre mentre si decide il passo.`
* `[brace] *Regge Nerea con un braccio* ... A me basta che si apra una strada senza far fuori nessuno dei nostri.`
* `[silvana] *Guarda Cavour con attenzione* ... Ogni scelta ha un prezzo, e qui si vede quanto pesa.`


* **Dopo la battaglia:**
* `[cavour] *Osserva la piazza con gravità* ... Ora dobbiamo affrontare Anita.`
* `[nerea] *Stringe i denti con fatica* ... Restiamo unite.`




* **Livello 1.4: le sbarre lungo la via verso la piazza**
* **Situazione:** Lungo la via verso la piazza, le guardie del frammento dispongono sbarre e stendardi per bloccare l'avanzata.
* **Prima della battaglia:**
* `[nayeli] *Tiene ferma l'arma* ... Nessuna sbarra ferma chi avanza con passo deciso.`
* `[brace] *Fa un cenno deciso* ... Facciamo saltare quelle sbarre!`


* **Dopo la battaglia:**
* `[brace] Sbarre superate!`
* `[cavour] *Tiene la guardia* ... Anita è lì davanti.`




* **Livello 1.5: l'eco tra le colonne del portico**
* **Situazione:** Tra le colonne del portico risuona un'eco della voce del Collezionista legata all'immobilità garantita da un controllo assoluto.
* **Prima della battaglia:**
* `[coll] Ciò che è fissato in un controllo immutabile non conosce il tumulto del cambiamento.`
* `[cavour] E ciò che è fissato in un controllo immutabile perde la vita che lo fa vibrare!`


* **Dopo la battaglia:**
* `[silvana] *Guarda la soglia* ... Anita è lì davanti.`
* `[brace] Facciamola tornare in sé!`




* **Livello 1.6: l'ultima soglia verso la piazza centrale**
* **Situazione:** Davanti alla piazza centrale, sentinelle alterate dal frammento serrano le file intorno al perimetro.
* **Prima della battaglia:**
* `[cavour] Il frammento ha irrigidito il suo desiderio di tenere fermo ogni slancio.`
* `[brace] Apriamo il varco senza esitare!`


* **Dopo la battaglia:**
* `[nerea] *Tiene la guardia con fatica ma con ostinazione* ... Anita è davanti a noi.`
* `[okuni] Prepariamoci a spezzare quel vincolo.`




* **Livello 1.7: Anita Garibaldi, la combattente del moto immobile**
* **Situazione:** Prima dello scontro, Anita fa scattare un cerchio di luce e ferro intorno alla piazza che blocca e trattiene ogni battaglia, ogni slancio e ogni presenza in un assetto immutabile perché nulla esca dal suo controllo; sconfitta, il frammento si spezza.
* **Prima della battaglia:**
* `[anita] *Fa scattare un cerchio di luce e ferro* Nessuno fermerà questa carica e nessun passo uscirà dal mio comando! Tutto resta fissato qui per sempre, immobile!`
* `[silvana] Una spinta che toglie il respiro non è libertà, Anita!`
* `[cavour] Lascia che la libertà si costruisca senza chiudere nessuno in una gabbia!`
* `[brace] Ehi, combattente, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[anita] *Il cerchio di luce e ferro si dissolve* ... Stavo bloccando ogni cosa perché avevo paura che il mio slancio andasse perduto.`
* `[cavour] *Abbassa la guardia con un cenno calmo* ... Hai lasciato che la misura tornasse a guidare il passo, Anita.`
* *(Se `custodi_liberati` = sì)* `[talia] *Guarda la piazza schiarirsi* ... Anche noi eravamo fermi in un tempo che non ci apparteneva.`





**Dilemma (Livello 40.7)**

* **Situazione:** Liberata Anita, si definisce l'orientamento verso l'unificazione e le comunità dell'epoca: favorire mediazione aperta e autonomie locali pur accettando tempi più lunghi oppure mantenere un controllo stretto sull'accentramento per evitare dispersioni.
* **Opzione A — Favorire mediazione aperta e autonomie locali (`mediazione_aperta_risorgimento` = sì):**
* `[silvana] Costruire legami rispettando le autonomie rende più solida qualunque unione.`
* *Effetti:* `aff(silvana,brace) +1`, `bilancia +1` (verso Libertà); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Opzione B — Mantenere un controllo stretto sull'accentramento (`mediazione_aperta_risorgimento` = no):**
* `[nerea] Un controllo saldo evita che dispersioni brusche travolgano chi cerca stabilità.`
* *Effetti:* `aff(nerea,silvana) +1`, `bilancia -1` (verso Custodia); penalità automatica di `-1` tra chi ha sostenuto l'opzione scartata e chi ha sostenuto questa.


* **Varianti di dialogo successive:**
* *(Se scelto `mediazione_aperta_risorgimento` = sì)* `[silvana] L'unione vera rispetta chi la compone.`
* *(Se scelto `mediazione_aperta_risorgimento` = no)* `[nerea] La cautela serve quando tutto cambia in fretta.`



**Varianti per presenza**

* Se è presente **Cristina Trivulzio di Belgiojoso (Ep. 39)**: `[cristinabelgiojoso] La libertà civile e la dignità delle persone sono il fondamento di ogni unione vera.`
* Se è presente **Il Cardinale Richelieu (Ep. 33)**: `[richelieu] La tessitura politica ha bisogno di misura per reggere nel tempo.`

**Boss**

* **Ossessione e azione del frammento:** Anita Garibaldi è una combattente legata allo slancio rivoluzionario e all'azione diretta; il frammento trasforma questa spinta in controllo possessivo, spingendola a far scattare un cerchio di luce e ferro per bloccare ogni presenza in un assetto immobile.
* **Scena di liberazione:**
* `[anita] Il cerchio di luce e ferro svanisce... la brezza torna a muovere le bandiere della piazza.`
* `[cavour] *Chinando il capo con misura* L'azione e la misura si completano quando rispettano la libertà di chi cammina con te.`
* `[anita] *Sospira con un cenno composto* Ho stretto troppo la carica per paura di perdere il filo. La vostra strada resti libera.`
* `[brace] *Resta vicino a Nerea tenendole una mano sulla spalla* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** Camillo Benso di Cavour decide di unirsi alla squadra per accompagnare le eroine e portare tessitura politica, visione d'insieme e misura diplomatica attraverso le epoche.
* **Ricordo 1 (Leggero):** Da giovane annotavo appunti e progetti su fogli sparsi mentre passeggiavo nei campi prima di sera, finché una volta inciampai su un solco appena tracciato e dovetti rimettere in ordine i fogli tra le risate dei compagni.
* **Ricordo 2 (Medio):** Ho imparato che costruire qualcosa di duraturo richiede pazienza, ascolto e la capacità di unire forze diverse senza perdere di vista la libertà delle persone.
* **Ricordo 3 (Intimo):** Quando restavo sveglio a studiare le carte e le relazioni tra i popoli guardando la luce del mattino entrare nello studio, capii che la politica più alta non è una gabbia, ma uno strumento per far convivere la libertà con l'ordine.

**Scena del menu Trama (Punto di vista: Silvana)**
Abbiamo attraversato il confronto tra diplomazia e slancio rivoluzionario mentre il peso sulla salute di Nerea continua a farsi sentire. Ogni tappa ci avvicina alla resa dei conti finale con il Collezionista e con la verità che abbiamo scoperto su Lumen. Voglio restare lucida e vicina alle mie compagne fino in fondo.

---

### Filler 40 — Decadenza aristocratica

**Sinossi**
In un mondo ispirato alla decadenza aristocratica, tra ville in rovina, saloni polverosi e giardini abbandonati al tramonto, Rosalia, ragazza della nuova borghesia, affronta le prove con freschezza, determinazione e sguardo pratico, mentre il Principe di Montefalco, nobile al tramonto alterato dal frammento, trasforma il proprio attaccamento a un passato aristocratico ormai spento in un controllo rigido e possessivo che vorrebbe trattenere ogni titolo, ogni salone e ogni presenza in un assetto immobile. Il tono è crepuscolare, elegante e lievemente ironico, offrendo respiro dopo l'Epoca 40. Prosegue la crisi di Nerea e la gestione di `custodi_liberati` e `lumen_perdonato`. Fermato il Principe, ritrova misura e Rosalia si unisce alla squadra.

**Livelli 1-5**

* **Livello 1.1: viali d'edera e ville al tramonto**
* **Situazione:** Lungo un viale invaso dall'edera e illuminato dalla luce calda del tramonto, guardie alterate dal frammento presiedono i passaggi.
* **Prima della battaglia:**
* *(Se `aurea_perdonata` = sì o `aurea_esca` = sì o `aurea_rientrata` = sì)* `[aurea] *Osserva una statua coperta d'edera con un sorriso misurato* ... Bel tramonto decadente. Almeno qui nessuno fa finta che le cose non cambino col tempo.`
* *(Se `custodi_liberati` = sì)* `[orfeo] *Cammina piano accanto a Talia* ... Anche qui il tempo ha lasciato il segno sulle pietre.`
* *(Se `lumen_perdonato` = sì)* `[lumen] *Parla a voce bassa* ... Chi cerca di trattenere un mondo che tramonta finisce per restare prigioniero delle proprie mura sotto il frammento.`
* `[cavour] *Tiene lo sguardo sul viale* ... Ciò che non sa rinnovarsi rischia di restare fermo sulle proprie rovine.`


* **Dopo la battaglia:**
* `[brace] Primo tratto sul viale ripulito!`
* `[gnocco] *Mormora da un angolo* ... Anche il maestro voleva che nulla cambiasse senza il suo consenso... ma così nessuno cresce più.`




* **Livello 1.2: la freschezza tenace di Rosalia**
* **Situazione:** Rosalia affronta nemici legati al frammento lungo una scalinata, mostrando determinazione, spirito pratico e fiducia nel futuro.
* **Prima della battaglia:**
* `[rosalia] Un nome antico non vale più del coraggio di chi costruisce il proprio passo con le proprie mani e con cuore aperto!`
* `[cristinabelgiojoso] *Annuncia con calma* ... Chi guarda avanti con concretezza porta respiro anche dove tutto sembra fermo.`
* `[brace] Ehi, ragazza, hai lo sguardo sveglio di chi non si lascia incantare dai vecchi ritratti!`
* `[nerea] *Regge il fianco con un respiro corto* ... Il Principe vuole bloccare ogni salone e ogni passo in un assetto rigido.`


* **Dopo la battaglia:**
* `[rosalia] Quando si teme che il proprio rango svanisca, si trasforma la villa in una gabbia.`
* *(Se `custodi_liberati` = no)* `[nerea] *Sfiora la boccetta azzurra con fatica* ... La boccetta brucia sempre di più.`




* **Livello 1.3: il valore di ciò che si costruisce**
* **Situazione:** Durante una breve sosta presso una fontana asciutta nel giardino, si riflette su come il valore non stia nel trattenere un passato immobile.
* **Prima della battaglia:**
* `[rosalia] Trattenere un titolo o un salone fermo per paura del tempo non fa rivivere ciò che è passato.`
* *(Se `aurea_perdonata` = sì o `aurea_rientrata` = sì)* `[aurea] *Voce più franca* ... Anch'io ho imparato che trattenere qualcuno con la paura non lo fa restare davvero.`
* *(Se `aurea_esca` = sì)* `[nerea] *Più distesa* ... Almeno ora non scappi davanti a una scelta.`


* **Dopo la battaglia:**
* `[brace] Bene: non restiamo fermi a guardare il tramonto!`
* `[galileo] *Osserva la rampa verso il salone* ... Proseguiamo con attenzione.`




* **Livello 1.4: le porte del salone delle feste**
* **Situazione:** Davanti alle porte del salone, le guardie del frammento fanno scattare sbarre e chiavistelli per bloccare l'accesso.
* **Prima della battaglia:**
* `[nayeli] *Tiene ferma l'arma* ... Nessun chiavistello ferma chi avanza con passo deciso.`
* `[brace] *Fa un cenno deciso* ... Facciamo saltare quei chiavistelli!`


* **Dopo la battaglia:**
* `[brace] Chiavistelli superati!`
* `[rosalia] *Tiene la guardia* ... Il Principe è lì davanti.`




* **Livello 1.5: il Principe di Montefalco, il signore del salone immobile**
* **Situazione:** Prima dello scontro, il Principe fa scattare un cerchio di luce dorata e polvere d'oro intorno al salone che blocca e trattiene ogni titolo, ogni salone e ogni presenza in una posizione immutabile per timore che il proprio mondo svanisca; fermato, il frammento si spezza.
* **Prima della battaglia:**
* `[principe] *Fa scattare un cerchio di luce dorata e polvere d'oro* Nessun titolo andrà perduto e nessun passo uscirà da questo salone! Tutto resta fissato qui per sempre, immobile!`
* `[silvana] Un controllo che toglie il respiro non è nobiltà, Principe!`
* `[rosalia] Lascia andare quella presa rigida, Principe! Il tempo non si ferma chiudendo le porte!`
* `[brace] Ehi, signore, spegniamo quel blocco di luce!`


* **Dopo la battaglia:**
* `[principe] *Il cerchio di luce dorata e polvere d'oro si dissolve* ... Stavo bloccando ogni cosa perché avevo paura che il mio mondo svanisse nel nulla.`
* `[rosalia] *Abbassa la guardia con un sorriso quieto* ... Hai lasciato che l'aria tornasse a entrare, Principe.`
* *(Se `custodi_liberati` = sì)* `[talia] *Guarda la sala schiarirsi* ... Anche noi eravamo fermi in un tempo che non ci apparteneva.`





**Boss**

* **Ossessione e azione del frammento:** Il Principe di Montefalco è un nobile al tramonto legato al proprio rango e a un passato aristocratico; il frammento trasforma questa spinta in controllo possessivo, spingendolo a far scattare un cerchio di luce dorata e polvere d'oro per bloccare ogni presenza in un assetto immobile.
* **Scena di liberazione:**
* `[principe] Il cerchio di luce dorata e polvere d'oro svanisce... la brezza del tramonto torna a muovere le tende.`
* `[rosalia] *Chinando il capo con misura* La dignità vera non ha bisogno di chiudere il passato in una gabbia.`
* `[principe] *Sospira con un cenno composto* Ho stretto troppo il salone per paura di perdere tutto. La vostra strada resti libera.`
* `[silvana] *Guarda il gruppo con calma* ... Andiamo avanti.`



**Recluta**

* **Come entra in squadra:** Rosalia decide di unirsi alla squadra per accompagnare le eroine e portare freschezza, determinazione e sguardo concreto attraverso le epoche.
* **Ricordo 1 (Leggero):** Da ragazza correvo tra i cortili e le botteghe prima che facesse buio portando messaggi e quaderni, finché una volta inciampai su una cassetta di legno e dovetti raccogliere i fogli tra le risate dei compagni.
* **Ricordo 2 (Medio):** Ho imparato che il coraggio non consiste nel non avere paura, ma nel non lasciare che la paura ti chiuda il cuore verso chi ti sta accanto.
* **Ricordo 3 (Intimo):** Quando guardavo il cielo schiarirsi dopo una giornata faticosa sentendo il vento tra gli alberi, capii che il valore di una persona nasce da ciò che costruisce con lealtà e rispetto, non da ciò che trattiene per orgoglio.

**Cosa cambia nelle relazioni**
L'arco di Aurea prosegue nel ramo scelto, mentre Rosalia porta freschezza e determinazione al gruppo.

**Scena del menu Trama (Punto di vista: Aurea)**
Tra questi saloni impolverati e queste luci del tramonto ho pensato a quanto sia facile aggrapparsi a ciò che non c'è più per paura del domani. Se il cammino mi vede ancora con voi, voglio esserci con il cuore più sincero possibile; se resto un passo indietro, non voglio più fuggire appena la strada diventa ripida.

---

## Registro di continuità (aggiornato)

### Segnalini attivi / modificati dopo Epoche 36–40 e Filler 36–40

* `lumen_perdonato` (Epoca 36 — Dilemma A, scelta doppia): `sì` se scelta Opzione A (`bilancia +2`, Lumen resta e guida), `no` se scelta Opzione B (`bilancia -2`, Lumen se ne va da solo e non parla più nei capitoli successivi).
* `tutele_lavoro_industriale` (Epoca 36 — Dilemma B): `sì` se scelta Opzione A, `no` se scelta Opzione B.
* `partecipazione_aperta_americana` (Epoca 37): `sì` se scelta Opzione A, `no` se scelta Opzione B.
* `liberta_civili_rivoluzione` (Epoca 38): `sì` se scelta Opzione A, `no` se scelta Opzione B.
* `liberta_moti_restaurazione` (Epoca 39): `sì` se scelta Opzione A, `no` se scelta Opzione B.
* `mediazione_aperta_risorgimento` (Epoca 40): `sì` se scelta Opzione A, `no` se scelta Opzione B.
* Tutti i segnalini dei blocchi precedenti restano invariati (`villaggio_salutato`, `memoria_incisa`, `scorte_divise`, `legge_aperta`, `eritha_accompagnata`, `didone_liberata`, `disarmo_ashoka`, `alleati_aiutati`, `alessandro_libero`, `clemenza_cesare`, `nessuna_brama_eterna`, `verita_livia`, `aurea_perdonata`, `aurea_cacciata`, `aurea_esca`, `cura_persone_costantino`, `accordo_odoacre`, `voce_esclusi`, `territorio_libero`, `autonomia_carolingia`, `rotta_aperta_leif`, `vincoli_sciolti`, `aurea_rientrata`, `cultura_aperta_song`, `confronto_scisma`, `pace_condivisa_crociate`, `autonomie_comunali`, `liberta_steppa`, `storie_aperte_peste`, `gallerie_aperte_rinascimento`, `tutela_comunita_costantinopoli`, `scambi_aperti_scoperte`, `autonomia_altipiano`, `custodi_liberati`, `dialogo_riforma`, `scoperte_aperte_scienza`, `espressione_libera_edo`, `morto_hotaru`, `intese_aperte_trentanni`, `liberta_corte_luigi`, `indagine_aperta_illuminismo`).

### Affinità modificate e Bilancia

* **Bilancia Libertà ↔ Custodia (simmetrica tra -10 e +10):**
* Epoca 36 (Dilemma A — scelta su Lumen, valore doppio): `bilancia +2` (se `lumen_perdonato` = sì) oppure `bilancia -2` (se `lumen_perdonato` = no).
* Epoca 36 (Dilemma B — Prima Rivoluzione Industriale): `bilancia +1` (se `tutele_lavoro_industriale` = sì) oppure `bilancia -1` (se `tutele_lavoro_industriale` = no).
* Epoca 37: `bilancia +1` (se `partecipazione_aperta_americana` = sì) oppure `bilancia -1` (se `partecipazione_aperta_americana` = no).
* Epoca 38: `bilancia +1` (se `liberta_civili_rivoluzione` = sì) oppure `bilancia -1` (se `liberta_civili_rivoluzione` = no).
* Epoca 39: `bilancia +1` (se `liberta_moti_restaurazione` = sì) oppure `bilancia -1` (se `liberta_moti_restaurazione` = no).
* Epoca 40: `bilancia +1` (se `mediazione_aperta_risorgimento` = sì) oppure `bilancia -1` (se `mediazione_aperta_risorgimento` = no).


* **Affinità modificate:**
* Epoca 36 (Dilemma A): `aff(silvana,brace) +2` (se `lumen_perdonato` = sì) o `aff(nerea,silvana) +2` (se `lumen_perdonato` = no), più penalità automatica di `-1`.
* Epoca 36 (Dilemma B): `aff(silvana,brace) +1` (se `tutele_lavoro_industriale` = sì) o `aff(nerea,silvana) +1` (se `tutele_lavoro_industriale` = no), più penalità automatica di `-1`.
* Epoca 37: `aff(silvana,brace) +1` (se `partecipazione_aperta_americana` = sì) o `aff(nerea,silvana) +1` (se `partecipazione_aperta_americana` = no), più penalità automatica di `-1`.
* Epoca 38: `aff(silvana,brace) +1` (se `liberta_civili_rivoluzione` = sì) o `aff(nerea,silvana) +1` (se `liberta_civili_rivoluzione` = no), più penalità automatica di `-1`.
* Epoca 39: `aff(silvana,brace) +1` (se `liberta_moti_restaurazione` = sì) o `aff(nerea,silvana) +1` (se `liberta_moti_restaurazione` = no), più penalità automatica di `-1`.
* Epoca 40: `aff(silvana,brace) +1` (se `mediazione_aperta_risorgimento` = sì) o `aff(nerea,silvana) +1` (se `mediazione_aperta_risorgimento` = no), più penalità automatica di `-1`.



### Custodi con nome (dalla scelta all'Epoca 30)

* **Orfeo** (`orfeo`): se `custodi_liberati` = sì è sveglio e cammina con il gruppo, manifestando l'invecchiamento rapido conseguente all'uscita dalla teca e la consapevolezza che il Collezionista sa dove trovarli; se `custodi_liberati` = no resta nella teca in attesa della chiave tramite la boccetta azzurra di Nerea.
* **Talia** (`talia`): segue la stessa condizione di presenza, invecchiamento o attesa nella teca di Orfeo (`custodi_liberati`).

### Reclute ottenute finora (presenti per le varianti future)

* **Storiche (Epoche 1–40):** Uomo di Cro-Magnon (`cromagn`), Donna di Çatalhöyük (`catalhoyuk`), Enheduanna (`enheduanna`), Axotas (`axotas`), Hiram I (`hiram`), Maitreyi (`maitreyi`), Pericle (`pericle`), Alessandro Magno (`alessandro`), Giulio Cesare (`cesare`), Vedova Qing (`vedovaqing`), Ottaviano Augusto (`augusto`), Zhang Qian (`zhangqian`), Elena Flavia Giulia (`elenaflavia`), Odoacre (`odoacre`), Teodora (`teodora`), Dihya «la Kahina» (`dihya`), Dhuoda (`dhuoda`), Leif Erikson (`leif`), Al-Khwarizmi (`khwarizmi`), Li Qingzhao (`liqingzhao`), Michele Cerulario (`cerulario`), Saladino (`saladino`), Matilde di Canossa (`matilde`), Sorghaghtani Beki (`sorghaghtani`), Caterina da Siena (`caterina`), Leonardo da Vinci (`leonardo`), Mara Branković (`mara`), Cristoforo Colombo (`colombo`), La Malinche (`malinche`), Katharina von Bora (`katharina`), Galileo Galilei (`galileo`), Izumo no Okuni (`okuni`), Cardinale Richelieu (`richelieu`), Luigi XIV (`luigixiv`), Voltaire (`voltaire`), Elizabeth Fry (`elizabethfry`), George Washington (`washington`), Olympe de Gouges (`olympe`), Cristina Trivulzio di Belgiojoso (`cristinabelgiojoso`), Camillo Benso di Cavour (`cavour`).
* **Filler (Filler 1–40 attive):** Iska (`iska`), Selvaggia (`selvaggia`), Gilgamesh (`gilgamesh`), Elena di Troia (`elena`), Tanit (`tanit`), Sun Wukong (`wukong`), Eracle (`eracle`), Talestri (`talestri`), Sofonisba (`sofonisba`), Fiocco di Giada (`fioccogiada`), Tito Callido (`titocallido`), Guan Yu (`guanyu`), Ipazia (`ipazia`), Re Artù (`artu`), Crisanto (`crisanto`), Antarah ibn Shaddad (`antarah`), Bradamante (`bradamante`), Lagertha (`lagertha`), Sherazade (`sherazade`), Lin Chong (`linchong`), Teofano (`teofano`), Rashid il Silenzioso (`rashid`), Teodolinda (`teodolinda`), Sō Hayato (`sohayato`), Albane de Roche (`albane`), Tancredi Vallombrosa (`tancredi`), Giovanni Giustiniani Longo (`giustiniani`), Ramiro Lestofante (`ramiro`), Nayeli (`nayeli`), Agnese (`agnese`), Barone di Münchhausen (`munchhausen`), Simplicius Simplicissimus (`simplicius`), D'Artagnan (`dartagnan`), Lemuel Gulliver (`gulliver`), Elizabeth Lavenza (`elizabethlavenza`), Ichabod Crane (`ichabod`), Aurore de Valmont (`aurore`), Jean Valjean (`jeanvaljean`), Rosalia (`rosalia`). *(Nota: Hotaru (`hotaru`) è deceduta nel Filler 32 ed è uscita dalla squadra della storia.)*

### Morti, abbandoni e crisi in corso

* **Hotaru (`hotaru` — segnalino `morto_hotaru` = sì):** Deceduta nel **Filler 32 (Edo e yōkai)** durante lo scontro con Miyamoto Musashi; non parla più nei capitoli successivi, viene ricordata dal gruppo e la sua carta è uscita dalla squadra della storia.
* **Nuove morti in questo blocco (Epoche 36–40 e Filler 36–40):** Nessun personaggio è morto in questo blocco (Nerea è in crisi per la boccetta azzurra ma resta viva, sostenuta da Brace; i personaggi inventati Aurore e Rosalia restano in vita).
* **Lumen (`lumen`):** Smascherato all'Epoca 36 (ex apprendista di Teodoro a Vespero, fuggito quando Vespero si stava spegnendo e a conoscenza del furto delle Pietre). Se `lumen_perdonato` = no, esce dal gruppo e non parla più dai capitoli successivi; se `lumen_perdonato` = sì, resta sotto condizione e guida con il peso della confessione.
* **Nerea (`nerea`):** In crisi dalla fine dell'Epoca 36 e in modo esplosivo dall'Epoca 37 per i frammenti della boccetta azzurra che la consumano (e per il legame con l'eventuale apertura della teca se `custodi_liberati` = no), sorretta e protetta da Brace.
* **Gnocco (`gnocco`):** Tornato in scena dalle Epoche 36–40 con un passaggio verso una figura più malinconica, devota e tragica nei confronti del Collezionista.
* **Aurea:** Resta coerente con i rami dell'Epoca 12 (`aurea_perdonata`, `aurea_cacciata`, `aurea_esca`) e dell'eventuale rientro all'Epoca 20 (`aurea_rientrata`).

### Fili aperti

* Il vecchio debito e il contratto di Aurea (`aurea_perdonata`, `aurea_cacciata`, `aurea_esca`, `aurea_rientrata`).
* La crisi di salute di Nerea dovuta ai frammenti della boccetta azzurra, sostenuta da Brace, e il legame con l'apertura della teca se `custodi_liberati` = no.
* I Custodi (`orfeo`, `talia`): invecchiamento rapido se `custodi_liberati` = sì (con il Collezionista che sa dove trovarli), oppure ancora nella teca se `custodi_liberati` = no.
* La confessione di Lumen all'Epoca 36 (`lumen_perdonato` = sì/no) e il suo ruolo/assenza nei capitoli successivi.
* L'evoluzione di Gnocco da aiutante goffo a figura tragica legata al Collezionista.
* La madre di Brace e Nerea, il timore dell'abbandono e il percorso di affinità tra Silvana e Aurea.
* Il destino delle reclute nei finali (nel *Nuovo Patto* scelgono se tornare o restare come custodi dei varchi).
* Le scene di accampamento dei filler e del menu Trama con le reclute presenti.