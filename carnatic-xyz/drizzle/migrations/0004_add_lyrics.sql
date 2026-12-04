-- Lyrics for compositions whose composers are long out of copyright, as given on the
-- source page recorded with each one (karnatik.com unless stated), in roman transliteration.
-- Translations and meanings are not copied. lyrics_source keeps the page for attribution.

ALTER TABLE compositions ADD COLUMN lyrics_source text;

UPDATE compositions SET lyrics_transliterated = 'Pallavi:
nagumOmu ganalEni nAjAli telisi nanu brOvaga rAdA shrI raghuvara nI

Anupallavi:
nagarAjadhara nIdu paraivAra lella ogibOdhana jEsE vAralu gArE yiTu luNDudure

Charanam:
khagarAju nI yAnati vini vEga canalEdO gaganAni kilaku bahu dUrambaninAdO
jagamEle paramAtma evaritO moraliDudu vaga jUpaku tALanu nannElukOra tyAgarAjanuta nI', lyrics_source = 'https://www.karnatik.com/c1329.shtml' WHERE id = 4 AND title = 'Nagumomu Ganaleni';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
raghuvamsha sudhAmbudhi candra shrI rAma rAja rAjEshvara

Anupallavi:
agha mEgha mAruta shrIkara asurEndra mrgEndra vara jagannAtha

Charanam 1:
jamadagnija garva khaNDana jaya rudrAdi vismita bhaNDana
kamalAp-tAnvaya maNDana agaNita arputa shurya shrI venkatEshvara

Charanam 2:
bhrgunandanA kavibhanjanA brndArakA brndAhitA
nigamAntava su-budhAvanA nIrajAkSa shrI venkaTEshvara', lyrics_source = 'https://www.karnatik.com/c1031.shtml' WHERE id = 5 AND title = 'Raghuvamsa Sudhambudhi';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
vAtApi gaNapatim bhajEham vAraNAsyam vara pradam shrI

Anupallavi:
bhUtAdi samsEvita caraNam bhUta bhautika prapancabharaNam
vItarAgiNam vinuta yOginam vishvakAram vighna vAraNam

Charanam:
purA kumbha sambhava munivara prapUjitam trikONa madhyagatam
murAri pramukhAdy-upAsitam mUlAdhAra kSEtra sthitam
parAdi catvAri vAgAtmakam praNavasvarUpa vakratuNDam
nirantaram niTila candragaNDam nijavAmakara vidhrtEkSu daNDam

Madhyamakala Sahityam:
karAmbuja pAsha bIjApUram kaluSavidUram bhUtAkAram
harAdi guruguha tOSita bimbam hamsadhvani bhUSita hErambam', lyrics_source = 'https://www.karnatik.com/c6029.shtml' WHERE id = 6 AND title = 'Vatapi Ganapatim Bhajeham';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
banTu reeti kOlu viyavaiyya raama | (banTu)

Anupallavi:
tuNTa viNTi vaani modalaina madaa- |
dula goTTi nela goola jEyu nija ||
(banTu)

Charanam:
rOmaanca manu ghana kancukamu |
raama bhaktuDanu mudra biLLayu ||
raama naama manu vara khaDga mivi |
raajillu naiyya tyaagaraajuni kE ||
(bunTu)', lyrics_source = 'https://www.karnatik.com/c1003.shtml' WHERE id = 8 AND title = 'Bantureethi Kolu';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
cakkani rAja mArgamu lunDaga sandula dUranela O manasA

Anupallavi:
cikkani pAlu mIgada unDaga chIyanu gangA sAgara mElE

Charanam:
kanTiki sundarataramagu rUpamE mukkaNTi nOTa celagE nAmamE tyAgarAjintanE
nelakonnadi daivamE iTuvaNTi shrI sAkEta rAmunimuni bhaktiyanE', lyrics_source = 'https://www.karnatik.com/c2230.shtml' WHERE id = 9 AND title = 'Chakkani Raja Margamu';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
kAlaharaNa mElarA harE sItArAma

Anupallavi:
kAlaharaNa mEla suguNa jAla karuNAlavAla

Charanam 1:
cuTTi cuTTi pakSulella ceTTu vedaku rIti bhuvini
puTTulEka nE nI padamula baTTu konna nannu brOva

Charanam 2:
poDavuna entADukonna bhUmini tyAgambu rIti
kaDu vElpula nIvugAka evaru nannu brOva

Charanam 3:
dina dinamu tirigi tirigi dikkulEka sharanu jocci
tanuvu dhanamu nIdEyaNTi tyAgarAja vinuta rAma

Charanam 4:
iSTa daivamA manObhISTa mIyalEka inka kastamA
tyAgarAju kAmitArtha phala mosanga', lyrics_source = 'https://www.karnatik.com/c31064.shtml' WHERE id = 10 AND title = 'Kalaharana Melara';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
O rangashAyi pilacitE O yanucu rA rAdA

Anupallavi:
sAranga varuDu jUci kailAsAdhipuDu gAlEdA

Charanam:
bhUlOka vaikuNTham idiyani nIlOna nIvE yuppongi
shrI lOluDai yuNTe mA cintadire dennaDo mElOrva
lEni janulalO nE migula nOgili divya rUpamunu mutyAla
saruLa yuramunu gana vacciti tyAgarAja hrd-bhUSaNa', lyrics_source = 'https://www.karnatik.com/c2685.shtml' WHERE id = 11 AND title = 'O Rangasayee';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
nidhicAla sukhamA rAmuni sannidhi sEva sukhamA nijamuga balku manasA
(nidhicAla)

Anupallavi:
dadhi navanIta kSIramulu ruciyO dAsharathi dhyAna bhajana sudhArasamu ruciyO
(nidhicAla)

Charanam:
dama shamamanu gangA snAnamu sukhamA kardama durviSaya kUpa snAnamu sukhamA
mamata bandhana yuta narastuti sukhamA surapati tyAgarAja nutuni kIrtana sukhamA
(nidhicAla)', lyrics_source = 'https://www.karnatik.com/c1478.shtml' WHERE id = 12 AND title = 'Nidhi Chala Sukhama';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shObhillu saptasvara sundarula bhajimpavE manasA

Anupallavi:
nAbhi hrt-kaNTha rasana nAsadulu andu

Charanam:
dhara rksAmAdulalO vara gAyatri hrdayamuna
sura bhUsura mAnasamuna shubha tyAgarAjuni eDa', lyrics_source = 'https://www.karnatik.com/c1044.shtml' WHERE id = 13 AND title = 'Sobhillu Saptasvara';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
darini telusukoNti tripurasundari ninnE sharaNaNTi
(darini)

Anupallavi:
maruni janakuDaina mA dasharatha kumAruni sOdari dayApari mOkSa
(darini)

Charanam 1:
amba trijagadIshvari mukhajita vidhubimba yAdi puramuna nelakonu kanakAmbari
namminavAri kabhIStha varambu losagu dInalOka rakSaki ambujabhava puruhUta
sanandana tumburu nAradulandaru nIdu padambunu kOri sadA nityAnandAmbudhilO nolalADucuNDu
(darini)

Charanam 2:
mahadaishvarya mosagi toli karma gahnamunu goTTi brOcu talli guha gajamukha janani
yaruna pankEruha nayanE yOgi hrtsadanE tuhinAcala tanaya nI
cakkani mahimAti shayambula
cEtanu yImahilO muni gaNamulu prakrti virahitulai nityAnadulaina
(darini)

Charanam 3:
rajita maNigaNa bhUSaNi mada gajarAja gamani lOka shankari danuja rAja guruni vAsara
sEva tanakE janma phalamO kanugoNtini ajnAnamu peddalu tama mahilO nI japamE
mukti mArgamanukona rAja shEkharuNDagu shrI rAjamanOhari gauri parAtpari
(darini)', lyrics_source = 'https://www.karnatik.com/c1448.shtml' WHERE id = 14 AND title = 'Darini Telusukonti';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
jnAna mosaga rAdA garuDa gamana vAdA

Anupallavi:
nI nAmamucE nAmadi nirmalamainadi

Charanam:
paramAtmuDu jIvAtmuDu padinAlugu lOkamulu nara kinnara kimpuruSulu nAradAdi munulu
paripUrNa niSkaLanka niravadhi sukha dAyaka vara tyAgarAjarcita varamu tAnanE', lyrics_source = 'https://www.karnatik.com/c2377.shtml' WHERE id = 15 AND title = 'Jnanamosagarada';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
ETi janmamidi hA O rAma

Anupallavi:
ETi janmamidi enduku galigEnO entani sairintu hA O rAma

Charanam 1:
sATi lEni mArakOTi lAvaNyuni mATi mATiki jUci mATalADani tana

Charanam 2:
sAreku mutyAlahAra uramu pAlu gAru mOmunu kannulAra jUDani tana

Charanam 3:
ingita merigina sangIta lOluni pongucu danivAra gaugilincani tana

Charanam 4:
sAgara shayanuni tyAgarAjanutuni vEgamE jUDaka vEgEni hrdayamu', lyrics_source = 'https://www.karnatik.com/c2314.shtml' WHERE id = 16 AND title = 'Eti Janmamidi';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
sItamma mAyamma shrI rAmuDu mA taNDri

Anupallavi:
vAtAtmaja saumitri vainatEya ripu mardana dhAta bharatAdulu sOdraulu mAku O manasa

Charanam:
paramEsha vashiSTha parAshara nArada shaunaka suka surapati gautama lambOdara guha sanakAdulu
dharaija bhAgavatA-grEsaru levvarO vArellaru vara tyAgarAjuniki parama bAndhavulu manasA', lyrics_source = 'https://www.karnatik.com/c1037.shtml' WHERE id = 17 AND title = 'Sitamma Mayamma';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
rAma nannu brOvarA vEmakO lOkAbhi

Anupallavi:
cimalO brahmalO shiva kEshavAdulalO prEma mIra melugu cuNDe birudu vAhincina sItA

Charanam:
meppulakai kannatAvu-nappu baDaga virravIgi tappu panulu lEka unDE tyAgarAja vinuta sItA', lyrics_source = 'https://www.karnatik.com/c2757.shtml' WHERE id = 18 AND title = 'Rama Nannu Brovara';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
naDaci naDaci cUcera ayOdhya nagaramu gAnarE

Anupallavi:
puDamisuta sahAyuDai celangE pUrNuni AtmArAmuni gUDi ADa

Charanam:
aTTE kannulu gUrci teraci sUtramu baTTi veliki vESadharulai puTTu cAvulEni tAvu teliyaka pogaDEdaru tyAgarAja vinutuni', lyrics_source = 'https://www.karnatik.com/c2574.shtml' WHERE id = 19 AND title = 'Nadachi Nadachi';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
kaddanuvAriki kaddu kaddani morala nIDu peddala mATalu nEDabaddhamaunO

Anupallavi:
addampu cekkillacE muddugAru mOmu jUDa buddhi galiginaTTi mA vadda ravadEmirA

Charanam:
niddura nirAkarinci mudduga tambura baTTi shuddhamaina manasucE susvaramutO
baddu tappaka bhajiyincE bhakta pAlanamu sEyu taddaya shAlivi nIvE tyAgarAja sannuta', lyrics_source = 'https://www.karnatik.com/c2380.shtml' WHERE id = 20 AND title = 'Kaddanuvariki';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
duDuku gala nannE dora koDuku brOcurA entO

Anupallavi:
kaDu durviSayA krSTuDai-gaDiya gaDiyaku ninDAru

Charanam 1:
shrI vanitA hrtkumudAbjA vAngmAnasa gOcara

Charanam 2:
sakala bhUtamula andu nI vaiyuNDaga madilEka pOyina

Charanam 3:
ciruta prAyamu nADe bhajanAmrta rasavihIna kutarkuDaina

Charanam 4:
para dhanamula koraku nOrula madini karaga-baliki kaDupu nimpa diriginaTTi

Charanam 5:
tanamadini bhuvini saukhyapu jIvanamE anucu sadA dinamulu gaDipE

Charanam 6:
telayani naTaviTa kSUdrulu vanitalu sva vashamauta- kupadEshinci santasilli
svaralayambu lerungakanushIlAtmuDai su-bhaktulaku samanamanu

Charanam 7:
druSTiki sArambagu lalanA sadanArbhaka sEnAmita dhanAdulanu dEvadi dEva
nera nammitini gAkanI padAbja bhajanambu maracina

Charanam 8:
cakkani mukha kamalambunu sadA nA midilO smaraNa lEkanE durmadAndha-
janula kOri paritApamulacE dagili nogili durvisaya durAsalanu rOyalEka
satata maparAdhinai capala cittuDanaina

Charanam 9:
mAnavatanu durlabha manucu nEnci paramAnanda mondaleka mada matsara
kAma lObha mOhamulaku dAsuDai mOsabOti gAka modaTi kulajuDagucu bhuvini
shUdula panulu salpucunu uNTinigAka nArAdamulu kOri sArahIna matamulanu sAdhimpa dArumAru

Charanam 10:
satulakai konnALLAstikai sutulakai konnALLu dhana tatulakai tirigiti nayya tyAgarAjApta ituvaNTi', lyrics_source = 'https://www.karnatik.com/c1004.shtml' WHERE id = 21 AND title = 'Dudukugala Nanne';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
jagadAnanda kAraka jaya jAnaki prANa nAyaka

Anupallavi:
gaganAdhipa satkulaja rAja rAjEshvara suguNAkara surasEvya bhavya dAyaka sadA sakala
(jagadAnanda)

Charanam 1:
amara tAraka nicaya kumuda hita paripUrNA naga sura surabhUja
dadhi payOdhi vAsa haraNa sundaratara vadana sudhAmaya vacO
brnda gOvinda sAnanda mA varAjarApta shubhakar A nEka

Charanam 2:
nigama nirajAmrutaja pOSakA nimiSavairi vArida samIraNa
khaga turanga satkavi hrdAlayA gaNita vAnarAdhipa natAnghri yuga

Charanam 3:
indra nIlamaNi sannibhApa ghana candra sUrya nayanApramEya vA-
gIndra janaka sakalEsha subhra nAgEndra shayana shamana vairi sannuta

Charanam 4:
pAda vijita mauni shApa sava paripAla vara mantra grahaNa lOla
parama shAnta citta janakajAdhipa sarOjabhava varadAkhila

Charanam 5:
shrSTi sthityantakAra kAmita kAmita phaladA samAna gAtra sha-
cIpati nutAbdhi mada harAnurA garAga rAjita kathA sArahita

Charanam 6:
sajjana mAnasAbdhi sudhAkara kusuma vimAna surasAripu karAbja
lAlita caranAva guNA suragaNa mada haraNa sanAtanA januta

Charanam 7:
OmkAra panjara kIra pura hara sarOja bhava kEshavAdi rUpa vAsavaripu janakAntaka kalA
dharApta karuNAkara sharaNAgata janapAlana sumanO ramaNa nirvikAra nigama sAratara

Charanam 8:
karadhrta sharajAlA sura madApa haraNa vanIsura surAvana
kavIna bilaja mauni krta caritra sannuta shrI tyAgarAjanuta

Charanam 9:
purANa puruSa nrvarAtmajA shrita parAdhIna kara virAdha rAvaNa
virAvaNA nagha parAshara manOharA vikrta tyAgarAja sannuta

Charanam 10:
agaNita guNa kanaka cEla sAla viDalanAruNAbha samAna caraNApAra
mahimAdbhuta su-kavijana hrtsadana sura munigaNa vihita kalasha nIra
nidhijA ramaNa pApa gaja nrsimha vara tyAgarAjAdhinuta
(jagadAnanda)', lyrics_source = 'https://www.karnatik.com/c1011.shtml' WHERE id = 22 AND title = 'Jagadanandakaraka';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
koluvamare gada kOdaNDapANi

Anupallavi:
naluvaku balukula celiyaku rukmiNiki lalitaku sItaku lakSmaNuni karudaina

Charanam 1:
vEkuvajAmuna velayucu tambura jEkoni guNamula jeluvonda bADacu
shrIkarunikA shrta cintAmaNuniki nAkalid ra pAlAragimpanu jEsE

Charanam 2:
vinavayya sariprodduvEla nAthuniki canuvuna pann Ta snAnamu gAvinci
ghanuniki divya bhOjanamunu beTTi kammani viDa mosangucu maravaka sEvincEDu

Charanam 3:
bhAgavatalu gUDi bAguga ghananaya rAgamulacE dIpArAdhana monarinci
vEgamE shrI hari virulapai pavvaLinci jOkotti tyAgarAju sumukhuni lEpEdu', lyrics_source = 'https://www.karnatik.com/c2405.shtml' WHERE id = 23 AND title = 'Koluvamaregada';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
sogasugA mrdanga tALamu jatagUrci ninu sokkajEyu dhIruDevvaDO

Anupallavi:
nigama shirOttama galgina nija vAkkulatO svara shuddhamutO

Charanam:
yati vishrama sadbhakti virati drAkSArasa nva rasayuta
krticE bhanjiyincE yukti tyAgarAjuni taramA shrI rAma', lyrics_source = 'https://www.karnatik.com/c2870.shtml' WHERE id = 25 AND title = 'Sogasuga Mridanga Talamu';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
vandanamu raghunandana sEtu bandhana bhakta candana rAma

Anupallavi:
shrIdamA nAtO vAdamA nE bhEdamA idi mOdamA rAma

Charanam 1:
shrI rAma hrccaramA brOva bhAramA rAya bAramA rAma

Charanam 2:
viNTini nammu koNTini sharraNaNtini rammaNTini rAma

Charanam 3:
Odanu bhakti vIDanu orula vEDanu nIvADanu rAma

Charanam 4:
kammani viDa mimmani varamu kommani paluka rammani rAma

Charanam 5:
nyAyamA nIku dAyamA inka hEyamA munigEyamA rAma

Charanam 6:
cUDumi kApADumi mammu pODimigaA gUDumi rAma

Charanam 7:
kSEmamu divya dhAmamu nitya nEmamu rAma nAmamu rAma

Charanam 8:
vEgarA karuNa sAgarA shrI tyAgarAja hrdayAgArA rAma', lyrics_source = 'https://www.karnatik.com/c1450.shtml' WHERE id = 26 AND title = 'Vandanamu Raghunandana';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
palukavEminA deivamA parulu navvEdi nyAyamA

Anupallavi:
aluka kAraNamEmirA rAma nI vADincinaTlu ADina nAtO

Charanam:
talli taNDri bhakti nosagi rakSinciri takkina vAralentO himsinciri
telisi UrakuNDEdi ennALLurA dEvAdi dEva tyAgarAjunitO', lyrics_source = 'https://www.karnatik.com/c2705.shtml' WHERE id = 27 AND title = 'Palukavemi Na Daivama';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
dAsharathI nI rNamu dIrpa nA taramA parama pAvana nAma

Anupallavi:
AshadIra dUra dEshamulanu prakAshimpa jEsina rasika shirOmaNi

Charanam:
bhaktilEni kavijAla varEnyulu bhAva meruga lErani kalilOna jani
bhukti mukti galgunani kIrtanamula bOdhincina tyAgarAja karArcita', lyrics_source = 'https://www.karnatik.com/c2251.shtml' WHERE id = 28 AND title = 'Dasarathi Nee Runamu';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
mAnasa guruguharUpam bhajarE rE mAyAmaya hrt-tApam tyajarE

Anupallavi:
mAnava janmani samprAptE satipara mAtmani niratishaya sukham vrajarE

Charanam:
satva guNOpAdhi sahita sadAshivam svAvidyA samEta jIvOdbhavam tatvam tAmasayuta
vishva vaibhavam tArakEshvaramAnandabhairavam natvA shrI gurucaraNam krtvA
nAma smaraNamjitvA mOhAvaraNam matvAtvadEka sharaNam', lyrics_source = 'https://www.karnatik.com/c5784.shtml' WHERE id = 29 AND title = 'Manasa Guruguha';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
rAma rAma guNasImA rAma hrdayAbhirAma sitA

Anupallavi:
sOmAnana ghanashyAma hEmAmbarAri virAma

Charanam 1:
vAsava mukha dEva vandyamAna caraNa vasa mE hrdi sadA vAraNa mOhanagatE
bhASita hEmakalpa pATita khalATOpa nAshita samsAra tApa nayana bharita krpa

Charanam 2:
pLavaga samudAya parivrta kalaya vibhO mama kushalam dinamanu
nav amaNimaya hAra nIradhi madahara bhavasaridIshapAra bhUsuri sundarAkAra

Charanam 3:
dInabandhO mAmava dashamukha vidaLana vinata kalpatarO vArija nAbha rUpa
muni mAnasa dhAma mrgamada sulalAma vanijApAnga sudAma vaidEhi sakAma', lyrics_source = 'https://www.karnatik.com/c1817.shtml' WHERE id = 30 AND title = 'Rama Rama Gunaseema';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
AnandanaTana prakAsham citsabhEsham AshrayAmi shivakAma vallIsham

Anupallavi:
bhAnukOTi kOTi sankAsham bhukti muktiprada daharAkAsham dInajana samrakSaNa caNam divya patannjali vyAghrapAda darshita kunjitAbja caraNam

Charanam:
shItAmshu gangAdharam nIla kandharam shrI kEdArAdi kSEtrAdhAram
bhUtEsham shArddUla carmAmbaram cidambaram bhUsura tri-sahasra munIshvaram
vishvEshvaram navanIta hrdayama sadaya guruguha mAdyam vEdavEdyam vItarAgiNam
apramEyAdvaita pratipAdyam sangIta vAdya vinOda tANDavajAta bahutara bhEda cOdyam', lyrics_source = 'https://www.karnatik.com/c1420.shtml' WHERE id = 31 AND title = 'Ananda Natana Prakasam';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI mahAgaNapati ravatu mAm siddhi vinAyakO mAtaNgamukha

Anupallavi:
kAmajanaka vidhIndra sannuta kamalAlaya taTanivAsO kOmaLatara pallava pada kara guruguhAgraja shivAtmaja

Charanam:
suvarNAkarSaNa vighnarAjO pAdAmbujO gowra varNa vasana dharO
phAlacandrO narAdivinuta lambOdarO kuvalaya svaviSANa pAshANkushamOdaka
prakAshakarO bhavajaladhinAvO mUlaprakRiti svabhAva sukhatarO
ravisahasra sannibhadEhO kavijananuta mUSikavAhO
avanata dEvatAsamUhO avinAsha kaivalya gEhO', lyrics_source = 'https://www.karnatik.com/c3577.shtml' WHERE id = 33 AND title = 'Sri Mahaganapatiravatu Mam';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
himAdrisutE pAhimAm
varadE paradEvatE

Anupallavi:
sumErumaddhya vAsini (amba)
shrI kAmAkSI

Charanam 1:
hEmagAtri paNkajanEtri
mataNgAtma-
jE sarOjabhava harIsha
sura munIndranutE

Charanam 2:
ambujAri nibhavadanE
mauktikamaNi-
hArahObhamAna gaLE
bhakta kalpa latE

Charanam 3:
shyAmakRSNa sOdari gauri
paramEshvari giri-
jAla nIlavENi kIra-
vANi shrI lalitE', lyrics_source = 'https://www.karnatik.com/c1009.shtml' WHERE id = 34 AND title = 'Himadri Suthe';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
cEtah shrI bAlakrSNam bhaja rE rE cintitArttha prada caraNAravindam mukundam

Anupallavi:
nUtana nIrada sadrsha sharIram nanda kishOram pIta vasana dharam kambu kandharam giridharam

Anupallavi Madhyamakala Sahityam:
pUtanAdi samhAram puruSOttamAvatAram shItaLa hrdaya vihAram shrI rukmiNI dAram

Charanam:
navanIta gandhavAha vadanam mrdu gadanam naLina patra nayanam vaTa patra shayanam
nava campaka nAsikam atasI suma bhAsakam natEndrAdi lOka pAlakam mrga mada tilakam

Charanam Madhyamakala Sahityam:
nava tulasI vanamAlam nAradAdi muni jAlam kuvalayAdi paripAlam guruguhanuta gOpAlam', lyrics_source = 'https://www.karnatik.com/c5667.shtml' WHERE id = 35 AND title = 'Chetah Sri Balakrishnam';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI subrahmaNyAya namastE namastE manasija kOTi kOTi lAvaNyAya dIna sharaNyAya

Anupallavi:
bhUsurAdi samasta jana pUjitAbja caraNAya vAsuki takSakAdi sarpa svarUpa dharaNAya vAsavAdi sakala dEva vanditAya varENyAya dAsa janAbhISta prada dakSatarAgra gaNyAya

Charanam:
tAraka simha mukha shUra padmAsura sam hartrE tApatraya haraNa nipuNa tatvOpadEsha kartrE
vIranuta guruguhAyA jnAna dhvAnta savitrE vijayavallI bhartrE saktyAyudha dhartrE
dhIrAya nata vidhAtrE dEvarAja jAmAtrE bhUrAdi bhuvana bhOktrE bhOga mOkSa pradAtrE', lyrics_source = 'https://www.karnatik.com/c5970.shtml' WHERE id = 37 AND title = 'Sri Subrahmanyaya Namaste';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
mAyE tvam yAhi mAm bAdhitum kAhi

Anupallavi:
dhyEyE dEyE tvamEhi mudam dEhi mAm pAhi

Charanam 1:
gAyE gEyE yAhi kAhi Ehi dEhi pAhi

Charanam 2:
upAyE upEyE sarasa kAyE rasa kAyE sa kAyE AyE

Charanam 3:
samudAyE guruguhOdayE sudhA tarangiNi antarangini', lyrics_source = 'https://www.karnatik.com/c5798.shtml' WHERE id = 40 AND title = 'Maye Tvam Yahi';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
pAlincu kAmAkSi pAvani pApa shamani

Anupallavi:
cAla bahu vidhamugA ninu sadA vEDukonaDina
endEla iLAgu sEvu veta harincavE vEgamE nanu

Charanam 1:
svAntambulOna ninnE dalacE sujanula kellanE vELa santOSamu
losagEvani nIvu manOratha phaladAyinivani kAntamagu pEru ponditivi
kAruNya mUrti vaijagamu kApADina talli gadA nEnu nIdu biTTanu lAlinci

Charanam 2:
I mUrti inta tEjOmayamai iTuvale kIrti visphUrti viTalAnaya guNa
mUrti trilOkamulO jUcindaina galadA Emi toli nOmu nOcitinO nI pAda
padma darshanamu vEmAru labhinci krtArtuDainati nA manaviyAlinci

Charanam 3:
rAjAdhirAja rAjanmakuTI taTamaNi rAj abhAjAla nija sannidhi
dEvi samasta janula kella varadA rAjamukhi shyAmakrSNanuta
kAnci purIshvari vikaca rAjIva daLAkAi jagat sAkSiyau prasanna parAshakti

Svara Sahityam:
kanaka giri sadana lalita ninu bhajana santatamu jEya nijanuDana vinumu
nikhila bhuvana janavini ipuDu mA duritamu dIrcci varAlicci', lyrics_source = 'https://www.karnatik.com/c8822.shtml' WHERE id = 41 AND title = 'Palinchu Kamakshi';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
dEvI brOva samayamidE ati vEgamE vacci

Anupallavi:
nA vetalu dIrci karuNincavE shankari kAmAkSI

Charanam 1:
lOka jananI nApai dayalEdA (mAyammA) nI dAsuDu gadA shrI kAnci vihAriNi kalyANI
EkAmrEshvaruni priya bhAmayaiyunna nIkEmammAyantO bhAramA vinumA nAtalli

Charanam 2:
rEpu mA pani ceppitE nE vinanu (dEvI) ika tALanu nEnu I proddu daya cEyavE krpa
jUDavE nI padAbjamulE madilO sadA enci nI prApu kOriyunnAnammA mudamutO mA tallI

Charanam 3:
shyAmakrSNa sOdarI kaumArI (shankarI) bimbAdharI gaurI hEmAcalajE lalitE paradEvatE
kAmAkSi ninnuvinA bhuvilO prEmatO kApADevarunnArammA vinumA mA tallI', lyrics_source = 'https://www.karnatik.com/c8780.shtml' WHERE id = 42 AND title = 'Devi Brova Samayamide';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
karuNa jUDu ninnu nammina vADUgadA inta parAkElanamma
(karuNa)

Anupallavi:
sarasijAsana mAdhava shambhu nata caraNA brhannAyaki vEgamE
(karuNa)

Charanam 1:
dIna janAvana mUrtini nIvani nEnu ninnu neranammitini
gAna vinOdini ghana nibha vENi kAmita phaladA samayamidE
(karuNa)

Charanam 2:
nI mahima atishayambula entani nE jeppudunu O lalitA
hEmapAngi himagiri putri mahEshvari girIsha ramaNi nI
(karuNa)

Charanam 3:
shyAmakrSNa paripAlini shUlini sAmaja gamana kundaradana
tAmasambiDula sEyaka nA paritApamulani pariharinci
(karuna)', lyrics_source = 'https://www.karnatik.com/c1144.shtml' WHERE id = 43 AND title = 'Karuna Judu';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
sarojadaLa nEtri himagiri putri nee
padaambhujamulE
sadaanamminaanamma shubhamimma shree meenaakshamma

Anupallavi:
paraakusEyaka varadaayakini valEdaivamulokamulo
galadaa
puraaNi sukhapaani madhukaravENi sadaashivuniki
raaNi
(sarOja)

Charanam 1:
korivaccina vaarikellanu korkalosage birudugadaa
adibhaarama
nannubrova talli kripaalavaalanE taalajaalanE
(sarOja)

Charanam 2:
indu muki karunincumani ninnendOveDu konTini naa
yantu jaagElanamma mariyaada kaadu dayaavati neevu
(sarOja)

Charanam 3:
saamagaana vinodini gunadaama shyaamakrishNanutE (amba)
sukha
shyaamaLaam devi neeve gatirati kaamakaamyada
kaavavE nannu
(sarOja)', lyrics_source = 'https://www.karnatik.com/c1111.shtml' WHERE id = 44 AND title = 'Saroja Dala Netri';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
kAmAkSi (amba) bangAru kAmAkSi nanu brOvavE

Anupallavi:
tAmasamEla rAvE sAmagAna lOlE sushIlE

Charanam 1:
kAmakAla priya bhAmini kAmya kAmadE kalyANI kAmAkSi kancadaLAyatAkSi trikONa vAsini kAruNya rUpiNi

Charanam 2:
pAvanI mrdu bhASiNI bhakta pAlinI bhavamOcanI hEmAngi himagiri putrI mahEshvarI hrImkAra rUpiNI

Charanam 3:
shyAmakrSNa paripAlini shuka shyAmaLE shivashankarI shUlinI sadAshivuniki rANI vishAlAkSa taruNI shAshvata rUpiNI

Svara Sahityam:
nA manavini vinu dEvI nIvE gatiyani namminAnu mAyammA vEgamE karuNajUDavammA bangAru bommA', lyrics_source = 'https://www.karnatik.com/c8792.shtml' WHERE id = 46 AND title = 'Kamakshi Bangaru';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
brOv(av)ammA tAmasam(E)lE amba
dEvI tALa lEnE birAna (brOva)

Anupallavi:
nIvE anAdaraNa jEsitE ambA
nirvahimpa vaSamA kAmAkshI (brOva)

Charanam 1:
jAlam(E)la vinOdamA Siva
SankarI idi sammatamA
SUlinI nIvE bhakta
paripAlini gadA birAna (brOva)

Charanam 2:
dIna rakshaki nIvE(y)ani nI
divya nAmamE dhyAnamu
vErE mantra japamul-
(e)ruganE birAna (brOva)

Charanam 3:
SyAma kRshNa sahOdarI Suka
SyAmaLE tripura sundarI ambA
I mahilO nI samAna daivamu
endu gAna lEnE birAna (brOva)', lyrics_source = 'https://syamakrishnavaibhavam.blogspot.com/2011/05/syama-sastry-kriti-brovavamma.html' WHERE id = 47 AND title = 'Brovavamma Tamasamele';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
marivErE gati evarammA mahilO nannu brOcuTaku

Anupallavi:
sharaNAgata rakSaki nIvEyani sadA nammiti nammiti mInAkSI

Charanam 1:
madurApuri nilayA vANI ramA sEvita padakamalA
madhukaitabha bhanjanI kAtyAyanI marALagamanA nigamAnta vAsini

Charanam 2:
varamicci tIvramE brOvu shivA ambA idi nIku baruvA
nera dAtavu nIvugadA shankarI sarOja bhavAdi nIvE rakSimpa

Charanam 3:
shuka shyAmaLA ghana shyAmakrSNa sOdari kaumArI
akaLanka kaLAdharI bimbAdharI apAra krpAnidhi nIvE rakSimpa

Svara Sahityam:
pAda yugamu madilO dalaci kOriti vinamu madagaja gamanA
parulu nutimpaganE varamosagu satatamu ninumati maruvakanE
madana ripu sati nanu hrdayamulO gatiyani dalaci stuti salipitE
mudamutO phalamosaguguTaku dharalO natAvana kutUhala nIvEga', lyrics_source = 'https://www.karnatik.com/c8801.shtml' WHERE id = 48 AND title = 'Mari Vere Gati';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
jagadOddhAraNa ADisidaLe yashOde
(jagadO)

Anupallavi:
jagadOddhAraNa maganendu tiLiyuta suguNAnta ranganA AdisidaLe yashOde
(jagadO)

Charanam 1:
nigamakE silukada agaNita mahimana magugaLa mANikyana ADisidaLa yashOde
(jagadO)

Charanam 2:
aNOraNIyana mahatO mahImana apramEyana na ADisidaLa yashOde
(jagadO)

Charanam 3:
parama puruSana paravAsudEvana purandara viThalana ADisidaLu yashOde
(jagadO)', lyrics_source = 'https://www.karnatik.com/c1279.shtml' WHERE id = 50 AND title = 'Jagadoddharana';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
lambOdara lakumikara
ambaasuta amaravinuta

Charanam 1:
shree gaNanaatha sindoora varNa
karuNa saagara karivadana
(lambOdara)

Charanam 2:
siddha caaraNa gaNa sEvita
siddhi vinaayaka tE namO namO
(lambOdara)

Charanam 3:
sakala vidyaadi poojita
sarvOttama tE namO namO
(lambOdara)', lyrics_source = 'https://www.karnatik.com/c1806.shtml' WHERE id = 51 AND title = 'Lambodara Lakumikara';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
venkatEshA ninu sEvimpanu padivELa kanulu gAvalenayya

Anupallavi:
pankajAkSa paripAlita munijana bhAvukamagu divya rUpamu gonna

Charanam 1:
ekkuva nIvani dikkula bogaDa akkaragoni madi sokki kanugona
nikkamu nIvE grakkuna brOtuva lukkani merasE cakka tanamu gala

Charanam 2:
EnOmu phalamO nI nAmAmrta pAnamu anu sOpAnamu dorikenu
shrI nAyaka paramAnanda nI sari gAnamu shObhAya mAnAnghrulu gala

Charanam 3:
yOgi hrdaya nIvE gatiyanu jana bhAgadEya vara bhOgIsha shayana
bhAgavata priya tyAgarAjanuta nAgacalampumai bAguga nelakonna', lyrics_source = 'https://www.karnatik.com/c1346.shtml' WHERE id = 52 AND title = 'Venkatesa Ninu Sevimpanu';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
I vasudha nIvaNTi daivamu nendu gAnarA

Anupallavi:
bhAvukamu galgi vardhillu kOvUri sundarEsha girIsha

Charanam:
AsacE ara nimiSamu nI puravAsa mOnara jEyuvAri madi vEsaTa lellanu dolaginci
dhana rAsula nAyuvunu bhUsura bhaktiyu tEjamunu nosagi bhuvanamandu kIrti
galgajEyu dAsavarada tyAgarAja hrdaya nivAsa cidvilAsa sundarEsha', lyrics_source = 'https://www.karnatik.com/c2369.shtml' WHERE id = 53 AND title = 'Ee Vasudha Neevanti';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI rAma pAdamA nI krpa jAlunE cittAniki rAvE

Anupallavi:
vArijabhava sanaka sanandana vAsavAdi nAradAdu lella pUjince

Charanam:
dArini silayai tApamu tALaka vAramu kannIrunu rAlcaga
shUra ahalyanu jUci brOcitivi A rIti dhanyu sEyavE tyAgarAja bhAgyamA', lyrics_source = 'https://www.karnatik.com/c2848.shtml' WHERE id = 54 AND title = 'Sri Rama Padama';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
EnATi nOmu phalamO E dAna balamO

Anupallavi:
shrInAtha brahmakainanu nIdu sEva dorakunA tanaku galguTa

Charanam 1:
nEnu kOrina kOrkE lellanu nEDu tanaku neravErEnu bhAnu-
vamsha tilaka nApAli bhAgyamA sajjana yOgyamA tanak-

Charanam 2:
nIu dApu IEdu prApu dorikEnu nijamugA nE nI sommai-
tini AdidEva prANanAtha nAdanka mandunuci pUjinca

Charanam 3:
sundarEsha suguNabrnda dasharatha nandana aravinda
nayana pAvana andagADa tyAgarAjanuta sukham
anubhavinca dorikErA danakika', lyrics_source = 'https://www.karnatik.com/c1736.shtml' WHERE id = 55 AND title = 'Enati Nomu Phalamo';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI raghukulamandu buTTi sItanu ceyi konina rAmacandra

Anupallavi:
ArAmamandu munula kOrika lIDEra sEya bUnu konna rAma

Charanam:
vara ratna pIThamandu majjanamu puDami surulacEta kaikonna rAma
parama bhaktulanu pAlanamu sEyu sAkEta vAsa tyAgarAjanuta', lyrics_source = 'https://www.karnatik.com/c2454.shtml' WHERE id = 56 AND title = 'Sri Raghukulamandu';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
sundari nI divya rUpamunu jUDa tanaku dorikenamma

Anupallavi:
manda gamana kaTAkSa balamO mundaTi pUjAphalamO tripura

Charanam 1:
bhuvilO varamau shrImad Adipuramuna nelakonna nI sogasu vini suvivEkulaina
brahmAdi suralu gumpu gUDi kavi vAsarapu sEva kanungona galuguna ani karagucu
madilO divi dattaramu baDacu nuNDagA dIna janArti hArini tripura

Charanam 2:
kalilO dIna rakSaki ani sabha galigina tAvuna pogaDudunamma salalita guNa
karuNa sAgari nI sATi evaramma alasi vaccinduku nA manasu hAyicEndunA ani
uNDaga mari kalakalamani surasatulu varusagA kolucu shukravAramu muddu tripura

Charanam 3:
nannu ganna talli nA janmamu nAdu saphala mAyenamma ipuDu ghana
daridruniki paikamu vele kanula paNDuvugA vanaja nayana eNDu pairulaku jalamu
vale shubha dAyaki kAma janakuni sOdari shrI tyAgarAja manOhari gauri', lyrics_source = 'https://www.karnatik.com/c2882.shtml' WHERE id = 57 AND title = 'Sundari Nee Divya Rupamunu';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
nenaruncinAnu anniTiki nI dAsuDani nEnu nIdupai

Anupallavi:
ghanagha jImutAshuga jaladhi gambhIra ni pAdamulapai

Charanam:
kalilO mATala nErcukoni kAntalanu tanayula brOcuTakai
shIlAtmuDai balka nenanura tyAgarAjApta nyeDa', lyrics_source = 'https://www.karnatik.com/c2598.shtml' WHERE id = 58 AND title = 'Nenarunchinanu';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
sAramaina mATalanda cAlu cAlu rA

Anupallavi:
sArasAkSa mImentO santOSamu mElu

Charanam 1:
sOmuDu daya mAyanEmi sudatiki mahA bhAgya
mAyanE kAmakOTi sundara mA bhAgya miTulAyanE

Charanam 2:
maru nAda ni sharabhangamu gAvOdU nIku mAyendu
dayakA nArada virahamaina vAridhilO muni kAyanunTAnanantO

Charanam 3:
manavi vinara sAmi ninnu nammiyunnAnu marEmi
ghanuDaina shESuNivai velayu shrI padmanAbha', lyrics_source = 'https://www.karnatik.com/c6922.shtml' WHERE id = 61 AND title = 'Saramaina Matalento';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI narasimha mAm pAhi kSIrAbdhi kanyakA ramaNa

Anupallavi:
dInArtti nivAraNa bhavya guNaditi tanaya timira sUrya trinEtra

Charanam:
prahlAda parAshara nArada hrt-pankERuha nIraja bandhO
ahlAda kara bhavarOga samhAra varada tyAgarAjAdi vinuta', lyrics_source = 'https://www.karnatik.com/c2840.shtml' WHERE id = 62 AND title = 'Sri Narasimha Mam Pahi';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI cAmunDEswari pAlaya mAm kripAkari shankari
shritajanapAlini mahAbalAdrivAsini
mahishAsuramardini

Anupallavi:
vAcAmagOcara mahimavirAjitE varaguNabharitE
vAkpatimukhasura vanditE vAsudEva sahajAtE

Charanam:
rAkanishAkara sannibhavadanE rAjIvalOcanE
ramanIya kundaradanE rakshitabhuvanE maNisadanE
mUkavAkpradhAna vikhyAtE munijananuta suprItE
shrIkaratAraka mantra toshita cittE', lyrics_source = 'https://www.karnatik.com/c1130.shtml' WHERE id = 63 AND title = 'Sri Chamundeshwari';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
dEva dEva kalayAmi tE caraNAmbuja sEvanam
(dEva)

Anupallavi:
bhuvanatraya nAyaka bhUri karuNayA mama
bhavatApamAkhilam vAraya ramA kAnta
(dEva)

Charanam 1:
parama hamsALigEya pavitratara ghOra duraita carita dinamanu shravaNa nirata-
pari jananikara kAmitArtha paripUraNa lOlupa bhUri manOjnapAnga
(dEva)

Charanam 2:
vAraNa dussahAryi vAraNa bahu nipuNa puruhutAmara pUjita bhavya caraNayuga
viracaya shubhamayi vishadanAbhijAta bhAratisha krtanuti
parama tuSta bhagavAn
(dEva)

Charanam 3:
jAtarUpa nibhacEla janmArcitam mamAkhila pAtaka sancayamiha vAraya karuNaya
ditijALi vidaLana dInabandhO mAmava shrta vibudha sAla shrI
padmanAbha shaurE
(dEva)', lyrics_source = 'https://www.karnatik.com/c1176.shtml' WHERE id = 64 AND title = 'Deva Deva Kalayami Te';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
bhAvayAmi raghurAmam bhavya suguNA rAmam

Anupallavi:
bhAvuka vitaraNa parA pAngalIlA lasitam

Charanam 1:
dinakarAnvaya tilakam divyagAdhi suta savanA vana racita subAhu mukha vadam ahalyA pAvanam
AnaghamIsha cApabhangam janakasutA prANEsham ghana kupita bhrgu rAma garva haramita sAkEtam

Charanam 2:
vihatAbhiSEkamatha vipinagatamAryavAcA sahita sItA saumitrim shAnta tamasHilam
guha nilayagatam citrakUTA bharata dattamahita ratnamaya pAdukam madana sundarAngam

Charanam 3:
vidata daNDakAraNya gata gatavirAdadaLanam sucira ghataja dattAnupamita vaiSnavAsam
pataga vara jaTAyunutam pancavaTI vihitavAsam ati gHora sUrpaNakA vacanAgata kharAdiharam

Charanam 4:
kanakamaya rUpadhara khala mArIca haramiha sujana vimata dashAsyahrta janakajAnvESaNam
anagham pampA tIra sangatAnjanEya nabhOmaNi tanuja sakhya varam vAlitanudalanamIsham

Charanam 5:
vAnarOttama mahita vAyusUna karArpita bhAnu shata bhAsvara bhavya ratnAngulIyam
tEna punarAni tAnyUna cUDAmaNI darshanam shrInidhi-mudadhitIrE shrta vibhISaNamiLitam

Charanam 6:
kalitavara sEtubandham khala nissImapisitAshana daLanamuru dashakaNTha vitAraNamati dhIram
jvalana pUta janaka sutA sahitam yAta sAkEtam vilasita paTTAbhiSEkam vishvapAlam padmanAbham', lyrics_source = 'https://www.karnatik.com/c6706.shtml' WHERE id = 66 AND title = 'Bhavayami Raghuramam';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
gOpAlaka pAhimAm anisham tava pAdaratamayi
(gOpAlaka)

Anupallavi:
pApa vimOcana pavidharAdi nata pada pallava
(gOpAlaka)

Charanam 1:
sAdhukati tAmradashana sarOshabhIta mAtru vikasita bhudhahara jalanidhi
mukha bahuvidha bhuvana jAlalALita mukhAmbuja
(gOpAlaka)

Charanam 2:
sArasa bhava madahara satIrthya dIna bhUsurArpita pArArahita
dhanacaya nirUpama pataga rAjaratha kamalAvara
(gOpAlaka)

Charanam 3:
sA rasa rasa suvachana sarOjanAbha lOkAnyakA bhUri karuNa
tanujita manasija bhujaga rAjashaya murashAsana
(gOpAlaka)', lyrics_source = 'https://www.karnatik.com/c1177.shtml' WHERE id = 67 AND title = 'Gopalaka Pahimam';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
krpayA pAlaya shaurE karuNA rasAvAsa kaluSArtti virAma

Anupallavi:
tapanIya nibhacEla tuhinAmshu su-vadana shrI padmanAbha sarasija lOcana

Charanam 1:
amara nikara cAru hEma mauLi rAjita tAmarasa ghana mada dAraNa caNa pAda
vimala bhakti lOlupa sama sEvakAkhila kAma dAna nirata kamanIya tarApAnga

Charanam 2:
kunda dyuti lasita mandahAsa ruci nandita nuti para brndAraka sancaya
vandAru samudaya mandAra paramAravinda sAyaka sama sundarAnga bhAsita

Charanam 3:
kuru mE kushalam mudA kuruvinda nibha danta nirupama samsAra nIradhi varapOta
nArada mukha muni nikara gEya carita vAraya mamAkhila pApajAtam bhagavan', lyrics_source = 'https://www.karnatik.com/c6804.shtml' WHERE id = 68 AND title = 'Kripaya Palaya Shaure';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
nIrajAkSi kAmAkSi nIrada cikurE tripurE

Anupallavi:
shAradA ramA nayanE sArasa candrAnanE vArijapAdE varadE tAraya mAm tatvapadE

Charanam:
gaurI hindOLa dyuti hIra maNimayAbharaNE shauri virinci vinuta shiva shaktimaya navAvaraNE
nArImaNyAdyarccita nava nAdAntah karaNE sUrijana samsEvita sundara guruguha karaNE', lyrics_source = 'https://www.karnatik.com/c5829.shtml' WHERE id = 71 AND title = 'Nirajakshi Kamakshi';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI vENugOpAla shrI rukmiNIlOla dEva nAyaka shriyam dEhi dEhi madhumurahara

Anupallavi:
dEvaki sukumAra dInajana mandAra gOvardhanOddhAra gOpa yuvatI jAra

Charanam:
gOkulAmbudhi sOma gOvinda nata bhauma shrI kuranjita kAmashrita satya bhAma
kOkanda pada sOma guruguha hita shyAma shrIkara tapO hOma shrI jayantI nAma', lyrics_source = 'https://www.karnatik.com/c5983.shtml' WHERE id = 72 AND title = 'Sri Venugopala';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
varugalAMO ayya undan arugil ninru koNDADavum pADavum nAn
(varugalAmO)

Anupallavi:
parama krpAnidhi allavO inda parayan upacAram shollavO
undan paramAnanda tANDavam pArkkavE nAnangE
(varugalAmO)

Charanam:
bhUmiyil pulaiyanAi pirandE nAn puNNiyam sheyyAmal irundEnE
sAmi un sannidhi vandEnE bhavasAgarattaiyum izhandEnE karai
kaDandEnE sharaNam aDaindEnE tillai varadA paritApamum pApamum tIrvE
(varugalAmO)', lyrics_source = 'https://www.karnatik.com/c1250.shtml' WHERE id = 75 AND title = 'Varugalamo Ayya';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI pArtthasArathinA pAlitOsmyaham sadA

Charanam:
gOpa strI mOhita vENugAnEna shrI rukmiNI manOllAsa karaNEna
prapancArtti hara dAna nipuNa vaikuNTha sthitEna
tumburu nArada nutEna guruguha sammOditEna', lyrics_source = 'https://www.karnatik.com/c5956.shtml' WHERE id = 76 AND title = 'Sri Parthasarathina';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
alai pAyudE kaNNA en manam migha alai pAyudE
un Ananda mOhana vEnugAnamadil

Anupallavi:
nilai peyarAdu shilai pOlavE ninra
nEramAvadariyAmalE migha vinOdamAna muralIdharA en manam (alai)

Charanam:
teLinda nilavu paTTappaghal pOl eriyudE un dikkai nOkki enniru puruvam neriyudE
kaninda un vENugAnam kATril varugudE kaNgaL shorugi oru vidham varugudE

Madhyamakala Sahityam:
kaditta manattil urutti padattai enakku aLittu magizhtta vA oru tanitta vanattil aNaittu enakku uNarcci
koDuTTu mugizhtta vA kalai kaDal alaiyinil kadiravan oLiyena iNaiyiru kazhal-enakkaLittavA
kadari manamuruga nAn azhaikkavO idara mAdaruDan nI kaLikkavO idu taghumO idu muraiyO
idu dharumam tAnO kuzhal UdiDum pozhudu AdiDum kuzhaigaL pOlavE manadu vEdanai mighavODu
(alai)', lyrics_source = 'https://www.karnatik.com/c1000.shtml' WHERE id = 77 AND title = 'Alaipayuthey Kanna';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI satyanArAyaNam upAsmahE nityam satya jnAnAnanda mayam sarvam viSNumayam

Anupallavi:
vAsavAdi pUjitam vara muni gaNa bhAvitam dAsajana paripAlitam bhAsamAna badarI sthitam

Charanam:
vaishya jAti kAraNam vaTu vESa dhAriNam kaliyuga prasannam vasu pradAna nipuNam

Madhyamakala Sahityam:
matsya kUrma varAhAdi dashAvatAra prabhAvam shankha cakrAbja hastam guruguhanuta prasiddham', lyrics_source = 'https://www.karnatik.com/c5968.shtml' WHERE id = 79 AND title = 'Sri Satyanarayanam Upasmahe';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI lakSmI varAham bhajEham shrI lakSmI sahitam shritajana shubhapradam

Anupallavi:
nIlamEgha jaya shyAmaLa gAtram nIlA bhUdEvI stutipAtram nIlakaNTha shiva guruguha mitram nikhila bhaktajana bhayArtti dAtram

Charanam:
maNgaLAlayAbhOgi nutapadam puNgava budhajana natam vEdanutam
shankara priyakaram kubEra pratiSThitam shankha cakra dharam krpAkaram
pankajAsana pramukha sEvitam pankajamukha bhArgavI bhAvitam bhangahara
tAmraparaNI tIrastham sankaTahara sadAnanda sahitam', lyrics_source = 'https://www.karnatik.com/c5941.shtml' WHERE id = 80 AND title = 'Sri Lakshmi Varaham';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
rAma kOdaNDa rAma kalyANarAma

Charanam 1:
rAma sItApati rAma nIvE gati rAma nIku mrokkiti rAma nIcE jikkiti

Charanam 2:
rAma nIkevaru jODu rAma krIgaNTa jUDu rAma nIvADu rAma nAtO mATADu

Charanam 3:
rAma nAmamE mElu rAma cintanE cAlu rAma nIvu nannElu rAma rAyadE cAlu

Charanam 4:
rAma nIdokamATa rAma nAkOkamUt rAma nIpatE pATa rAma nI bATE bATa

Charanam 5:
rAma nEnandainanu rAma vErencalEnu rAma ennadainanu rAma bAyakalEnu

Charanam 6:
rAma virAja rAja rAma mukhajita rAja rAma bhakta samAja rakSita tyAgarAja', lyrics_source = 'https://www.karnatik.com/c2753.shtml' WHERE id = 83 AND title = 'Rama Kodanda Rama';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI rAma shrI rAma shrI manOharamA

Charanam 1:
ElarA nIdya intaina rAdayA

Charanam 2:
cAladA sadaya svAmi tALadayA

Charanam 3:
ippuDE lEdaTa ikanu brOtuvaTa

Charanam 4:
eppuDO kaTakaTa ika dayALuvaTa

Charanam 5:
inka I karmamA idi nIku dharmamA

Charanam 6:
pankaja daLa nayaya bAguga jUDamA

Charanam 7:
E janma pApamO evvari shApamI

Charanam 8:
EnATi kOpamO neriya nA pApamO

Charanam 9:
ennALLi dInaTa idi nIku yOgyaTa

Charanam 10:
paliki bongavaTa parama shantuDavaTa

Charanam 11:
bhakta kAntudaTa padma nEtrudaTa

Charanam 12:
sarvamu nIvaTa satya rUpudaTa

Charanam 13:
rAga virahita tyAgarAjanuta', lyrics_source = 'https://www.karnatik.com/c2856.shtml' WHERE id = 84 AND title = 'Sri Rama Sri Rama Sri Manoharama';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
mInAkSi mE mudam dEhi mEcakAngi rAjamAtangi

Anupallavi:
mAnamAtrumE mAyE marakata chAyE shivajAyE mInalOcani pAshamOcani mAnini kadamba vanavAsini

Charanam:
madurApuri nilayE maNivalayE malayadhvaja pANDya rAja tanayE
vidhuviDambana vadanE vijayE vINAgAna dasha gamakakriyE

Madhyamakala Sahityam:
madhu mada mOdita hrdayE sadayE mahAdEva sundarEshapriyE
madhu suraripu sOdari shAtOdari vidhi guruguha vashankari shankari', lyrics_source = 'https://www.karnatik.com/c5800.shtml' WHERE id = 92 AND title = 'Meenakshi Me Mudam Dehi';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
abhayAmbA jagadambA rakSatu Atma rUpa pratibimbA madambA

Anupallavi:
ibhavadana shrI guruguha jananI Isha mAyUranAtha ranjanI abhaya varada pANI aLivENI Ashrita mAvANI kalyANI

Charanam:
bhakta nAgalinga paripAlinI bhAsamAna navaratna mAlinI
vyakta samasta jagad vishAlinI vyadhikaraNa haraNa nipuNa shUlinI
rakta shukLa mishra prakAshinI ravi kOTi kOTi sankAshinI
bhakti mukti mAnasa nivAsinI bhAva rAga tALa vishvAsinI
bhukti phalaprada dakSa mrDAnI bhaktiprada nipuNatara bhavAnI
shakti sampradAyaka sharvANI bhukti muktivitaraNa rudrANI', lyrics_source = 'https://www.karnatik.com/c5615.shtml' WHERE id = 93 AND title = 'Abhayamba Jagadamba';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
annapUrNE vishAlAkSi akhilabhuvana sAkSi kaTAkSi rakSi

Anupallavi:
unnata garta tIra vihAriNi OmkAriNi duritAdi nivAriNi pannagAbharaNa rAjnI purANi paramEshvara vishvEshvara bhAsvari

Charanam:
pAyasAnna pUrita mANikya pAtra hEmadarvI vidhtakarE
kAyajAdi rakaSaNa nipuNatarE kAncanamaya bhUSaNambaradharE
tOyajAsanAdi sEvitaparE tumburu nArsdAdi nutavarE
trayAtIta mOkSaprada caturE tripada shObhita guruguha sAdarE', lyrics_source = 'https://www.karnatik.com/c5634.shtml' WHERE id = 94 AND title = 'Annapurne Visalakshi';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
nIlOtpalAmbikE nitya shuddhAtmikE mAmava

Anupallavi:
trilOkajanani tribhuvana mOhini trailOkya cakravAsini sadguruguha vishvAsini

Charanam:
mAyA prapancAtIta svarUpiNi mucukunda bhakta pAlini varadAyini
chAyAgauLa rAgamOdini niranjani sAyujyadAyini saccidAnanda rUpiNi', lyrics_source = 'https://www.karnatik.com/c5828.shtml' WHERE id = 95 AND title = 'Nilotpalambike';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI bAlasubrahmaNyA agacchAgragaNya shrI cidAnanda nAtha varENya

Anupallavi:
AbAla gOpA vidita dInasharaNya Atma prakAsha lAvaNya kAruNya

Charanam:
sanakAdi sannuta svAminAtha svAmi shaila sthita sOmatAta kanaka vallI dEva-
sEnOpEta kaivalya dAtas-sakrd-vibhAta vanaja vadana pada pankEruha varadAshrita
kalpa mahIruha manasija sanakAdi sEvita kumAra dhIratara hara guruguha', lyrics_source = 'https://www.karnatik.com/c5920.shtml' WHERE id = 99 AND title = 'Sri Balasubrahmanya';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI varalakSmI namastubhyam vasupradE shrI sArasapadE rasapadE sapadE padE padE

Anupallavi:
bhAvaja janaka prANa vallabhE suvarNAbhE bhAnu kOTi samAna prabhE bhakta sulabhE
sEvaka janapAlinyai shrta pankaja mAlinyai kEvala guNa shAlinyai kEshava hrt-khElinyai

Charanam:
shrAvaNa paurNamI pUrvastha shukravArE cArumatI prabhrtibhih-pUjitAkArE
dEvAdi guruguha samarpita maNimaya hArE dInajana samrakSaNa nipuNa kanakadhArE
bhAvanA bhEda caturE bhAratI sannutavarE kaivalya vitaraNaparE kAnkSita phalapradakarE', lyrics_source = 'https://www.karnatik.com/c5979.shtml' WHERE id = 100 AND title = 'Sri Varalakshmi Namastubhyam';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI sarasvati namOstutE varadE paradEvatE shrIpati gaurIpati guruguha vinutE vidhiyuvatE

Charanam:
vAsanA traya vivarjita varamuni bhAvita mUrttE vAsavAdyakhila
nirjara vara vitaraNa bahukIrttE dharahAsa yutA mukhAmburuhE adbhuta
caraNAmburuhE samsAra bhItyApahE sakala mantrAkSara guhE', lyrics_source = 'https://www.karnatik.com/c5967.shtml' WHERE id = 103 AND title = 'Sri Saraswati Namostute';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
rAma nIyeDa prEma rahitulaku nAmaruci delusunA o sItA

Anupallavi:
kAminI vESa sAdhvInadaTa lEmaina delusunA rIti sItA

Charanam:
tana saukhyamu tAnErugaka yorukalu tanu bOdhana sukhamA
ghanamagu puli gOri rUpamaina tyAgarAjanuta shishuvu pAlu galgunA', lyrics_source = 'https://www.karnatik.com/c1445.shtml' WHERE id = 104 AND title = 'Rama Niyeda';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI nAthAdi guruguhO jayati jayati shrI cidAnanda nAthOhamiti santatam hrdini bhaja

Anupallavi:
nAnAprapanca vicitrakarO namarUpa panca bhUtAkarO ajnAna dhvAnta pracaNDa bhAskarO jnAna pradAyakO mahEshvarO dInAvanOdyukta divyatarO divyaughAdi sakala dEha dharO mAnasAnandakara caturatarO mad guruvarO mangaLam karOtu

Charanam:
mAyAmaya vishvAdhiSThAnO mAtmaka kAdi matAnuSThAnO mAlinI maNDalAnta
vidhAnO mantrAdya japA hamsa dhyAnO mAyA kArya kalanA hInO mAmaka sahasra
kamalAsInO mAdhurya gAnAmrta pAnO mAdhavAdya bhaya varapradAnO mAyA
shabaLita brahma rUpO mArakOTi sundara svarUpO matimatAm hrdaya gOpura dIpO
matta shUrAdi jayapratApO mAyAmALavagauLAdi dEsha mahIpati pUjita pada pradEsha
mAdhavAdyamara brnda prakAsha mahEshasya mahArthOpadEsha', lyrics_source = 'https://www.karnatik.com/c5954.shtml' WHERE id = 120 AND title = 'Sri Nathadi Guruguho';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
mOkSamu galadA bhuvilO jIvanmuktulu gAni vAralaku

Anupallavi:
sAkSAtkAra nI sadbhakti sangIta jnAna vihInulaku

Charanam:
prANanAla sam-yOgamu valla praNava nAdamu sapta svaramulai bAraga
vINA vAdana lOluDau shivamanO vidha merugaru tyAgarAja vinuta', lyrics_source = 'https://www.karnatik.com/c1291.shtml' WHERE id = 121 AND title = 'Mokshamu Galada';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
sItA nAyaka shrtajana pOSaka shrI raghukula tilaka O rAma

Charanam 1:
nirupEda bhaktula karikOTa baDalEka giripai nekkukoNTivO (shrI venkaTa giripai)

Charanam 2:
angalrpu jUci rangapuramuna celangucu paNDitivO (rangapuramuna celangucu)

Charanam 3:
gAcina bahktula jUci A balinE yAcinci veDalitivO (A balinE yAcinci)

Charanam 4:
Asaminci ninnAshu jErErani kIshula jEritivO (jErErani kIshula vA jEritivO)

Charanam 5:
jAlitO vaccu kucEluni kani gOpi cElamu lettitivO (kani gOpi cElamu)

Charanam 6:
ingita merigi uppongucu brOce bangAru doravaitivO (nanu brOcE)

Charanam 7:
nI guNamulu gaTTu bAguga delisenu tyAgarAja vinuta (dElsenayya)', lyrics_source = 'https://www.karnatik.com/c2865.shtml' WHERE id = 123 AND title = 'Sita Nayaka';
UPDATE compositions SET lyrics_transliterated = 'Pallavi:
shrI nIlOtpala nAyikE jagadambikE shrInagara nAyikE mAmava varadAyikE

Anupallavi:
dInajanArtti prabhanjana rItigauravE dEshika pradarshita cidrUpiNi nata bhairavE AnandAtmAnubhavE adri rAja samudbhavE sUnasharAri vaibhavE jnAna sudhArNavE shivE

Charanam:
sankalpa vikalpAtmaka citta vrttijAlE sAdhujanArAdhita sadguru kaTAkSa mUlE
sankaTa hara dhurINatara guruguhAnukUlE samasta vishvOtpatti sthiti layAdi kAlE
viTanka tyAgarAja mOhita vicitra lIlE shankari krpAlavAlE hATakamaya cElE
pankajanayana vishAlE padmarAga maNimAlE shankara sannuta bAlE shAradE gAnalOlE', lyrics_source = 'https://www.karnatik.com/c5955.shtml' WHERE id = 124 AND title = 'Sri Nilotpala Nayike';
