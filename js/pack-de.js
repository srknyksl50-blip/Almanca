/* Almanca paketi: içerik + soru üreticileri */
(function(){
const X=(tr,en)=>({tr,en});
const {rnd,shuf,cap}=window.U;

const V=`der|Antrag|Anträge|başvuru (dilekçe)|application (form)|B1
die|Bewerbung|Bewerbungen|iş başvurusu|job application|B1
die|Erfahrung|Erfahrungen|deneyim|experience|B1
der|Vertrag|Verträge|sözleşme|contract|B1
die|Kündigung|Kündigungen|fesih, istifa|notice, termination|B1
die|Miete|Mieten|kira|rent|B1
der|Vermieter|Vermieter|ev sahibi|landlord|B1
die|Nebenkosten|–|yan giderler (Pl.)|utility costs (pl.)|B1
der|Termin|Termine|randevu|appointment|B1
die|Rechnung|Rechnungen|fatura|bill, invoice|B1
die|Quittung|Quittungen|makbuz|receipt|B1
die|Ermäßigung|Ermäßigungen|indirim|discount|B1
die|Verspätung|Verspätungen|gecikme|delay|B1
der|Anschluss|Anschlüsse|aktarma bağlantısı|connection (train)|B1
die|Krankenkasse|Krankenkassen|sağlık sigortası|health insurance|B1
das|Rezept|Rezepte|reçete, tarif|prescription, recipe|B1
die|Erkältung|Erkältungen|soğuk algınlığı|cold (illness)|B1
der|Schmerz|Schmerzen|ağrı|pain|B1
die|Umwelt|–|çevre|environment|B1
der|Müll|–|çöp|rubbish, waste|B1
die|Verpackung|Verpackungen|ambalaj|packaging|B1
das|Gerät|Geräte|cihaz|device|B1
die|Anzeige|Anzeigen|ilan|advert|B1
die|Veranstaltung|Veranstaltungen|etkinlik|event|B1
der|Verein|Vereine|dernek, kulüp|club, association|B1
das|Ehrenamt|Ehrenämter|gönüllü iş|volunteer work|B1
die|Ausbildung|Ausbildungen|meslek eğitimi|vocational training|B1
das|Zeugnis|Zeugnisse|karne, bonservis|certificate, reference|B1
der|Lebenslauf|Lebensläufe|özgeçmiş|CV|B1
das|Gehalt|Gehälter|maaş|salary|B1
die|Abteilung|Abteilungen|departman|department|B1
die|Besprechung|Besprechungen|toplantı|meeting|B1
das|Ergebnis|Ergebnisse|sonuç|result|B1
der|Vorteil|Vorteile|avantaj|advantage|B1
der|Nachteil|Nachteile|dezavantaj|disadvantage|B1
die|Meinung|Meinungen|görüş|opinion|B1
der|Grund|Gründe|neden|reason|B1
die|Lösung|Lösungen|çözüm|solution|B1
das|Angebot|Angebote|teklif, kampanya|offer|B1
die|Bestellung|Bestellungen|sipariş|order|B1
die|Lieferung|Lieferungen|teslimat|delivery|B1
die|Beschwerde|Beschwerden|şikâyet|complaint|B1
der|Umzug|Umzüge|taşınma|move (house)|B1
die|Behörde|Behörden|resmî daire|authority, office|B1
das|Formular|Formulare|form|form|B1
die|Unterschrift|Unterschriften|imza|signature|B1
der|Ausweis|Ausweise|kimlik|ID card|B1
die|Gebühr|Gebühren|harç, ücret|fee|B1
die|Erfahrung|Erfahrungen|deneyim|experience|B1
die|Pünktlichkeit|–|dakiklik|punctuality|B1
der|Urlaub|Urlaube|tatil, izin|holiday, leave|B1
die|Fahrkarte|Fahrkarten|bilet|ticket|B1
das|Gepäck|–|bagaj|luggage|B1
die|Nachricht|Nachrichten|mesaj, haber|message, news|B1
–|sich bewerben (um + Akk.)|–|başvurmak|to apply (for)|B1
–|sich beschweren (über + Akk.)|–|şikâyet etmek|to complain (about)|B1
–|sich kümmern (um + Akk.)|–|ilgilenmek|to take care (of)|B1
–|teilnehmen (an + Dat.)|–|katılmak|to take part (in)|B1
–|sich erkundigen (nach + Dat.)|–|bilgi almak|to enquire (about)|B1
–|absagen|–|iptal etmek|to cancel|B1
–|verschieben|–|ertelemek|to postpone|B1
–|vergleichen|–|karşılaştırmak|to compare|B1
–|erledigen|–|halletmek|to get done|B1
–|zuverlässig|–|güvenilir|reliable|B1
–|umweltfreundlich|–|çevre dostu|eco-friendly|B1
–|anstrengend|–|yorucu|exhausting|B1
die|Herausforderung|Herausforderungen|zorluk|challenge|B2
die|Voraussetzung|Voraussetzungen|ön koşul|prerequisite|B2
die|Auswirkung|Auswirkungen|etki|effect, impact|B2
die|Maßnahme|Maßnahmen|önlem|measure|B2
die|Entwicklung|Entwicklungen|gelişme|development|B2
die|Gesellschaft|Gesellschaften|toplum; şirket|society; company|B2
die|Forschung|Forschungen|araştırma|research|B2
der|Fortschritt|Fortschritte|ilerleme|progress|B2
die|Nachhaltigkeit|–|sürdürülebilirlik|sustainability|B2
der|Klimawandel|–|iklim değişikliği|climate change|B2
die|Gleichberechtigung|–|eşit haklar|equal rights|B2
die|Vereinbarkeit|–|bağdaştırma (iş-aile)|compatibility (work-life)|B2
die|Arbeitslosigkeit|–|işsizlik|unemployment|B2
die|Bedingung|Bedingungen|koşul|condition|B2
der|Zusammenhang|Zusammenhänge|bağlam, ilişki|connection, context|B2
die|Ursache|Ursachen|sebep|cause|B2
die|Folge|Folgen|sonuç|consequence|B2
der|Standpunkt|Standpunkte|bakış açısı|point of view|B2
das|Vorurteil|Vorurteile|ön yargı|prejudice|B2
die|Verantwortung|Verantwortungen|sorumluluk|responsibility|B2
die|Erwartung|Erwartungen|beklenti|expectation|B2
der|Aufwand|–|zahmet, emek|effort|B2
der|Zuschuss|Zuschüsse|maddi destek|subsidy, grant|B2
die|Erstattung|Erstattungen|geri ödeme|refund|B2
die|Frist|Fristen|süre, son tarih|deadline|B2
die|Vorschrift|Vorschriften|yönetmelik|regulation|B2
der|Datenschutz|–|veri koruma|data protection|B2
die|Sucht|Süchte|bağımlılık|addiction|B2
der|Wohlstand|–|refah|prosperity|B2
die|Einwanderung|Einwanderungen|göç|immigration|B2
das|Verhältnis|Verhältnisse|ilişki, oran|relationship, ratio|B2
der|Verbraucher|Verbraucher|tüketici|consumer|B2
der|Bedarf|–|ihtiyaç|demand, need|B2
die|Wirtschaft|–|ekonomi|economy|B2
die|Umfrage|Umfragen|anket|survey|B2
der|Nachweis|Nachweise|belge, kanıt|proof|B2
–|in Anspruch nehmen|–|faydalanmak|to make use of|B2
–|zur Verfügung stellen|–|temin etmek|to provide|B2
–|in Frage kommen|–|söz konusu olmak|to be an option|B2
–|Kritik üben (an + Dat.)|–|eleştirmek|to criticise|B2
–|beitragen (zu + Dat.)|–|katkıda bulunmak|to contribute (to)|B2
–|sich auswirken (auf + Akk.)|–|etkilemek|to affect|B2
–|verzichten (auf + Akk.)|–|vazgeçmek|to do without|B2
–|sich auseinandersetzen (mit + Dat.)|–|ele almak|to deal with|B2
–|berücksichtigen|–|dikkate almak|to take into account|B2
–|befürworten|–|desteklemek|to advocate|B2
–|gewährleisten|–|güvence altına almak|to guarantee|B2
–|nachvollziehbar|–|anlaşılır, makul|understandable|B2
–|unverzichtbar|–|vazgeçilmez|indispensable|B2
–|umstritten|–|tartışmalı|controversial|B2
–|erheblich|–|önemli ölçüde|considerable|B2`.split("\n").map(l=>{const[a,w,p,tr,en,lv]=l.split("|");return{a,w,p,m:{tr,en},lv}}).filter((x,i,arr)=>arr.findIndex(y=>y.w===x.w)===i);

const G=[
["Ich weiß nicht, ___ er morgen Zeit hat.",["ob","dass","wenn","weil"],X("Evet/hayır sorusu yan cümleye dönünce ob.","A yes/no question becomes an ob clause."),"B1"],
["___ ich ein Kind war, habe ich in Izmir gewohnt.",["Als","Wenn","Wann","Ob"],X("Geçmişte tek seferlik olay/dönem → als.","One-off event/period in the past → als."),"B1"],
["___ ich nach Hause komme, rufe ich dich an.",["Wenn","Als","Ob","Wann"],X("Şimdi/gelecek veya tekrar eden olay → wenn.","Present/future or repeated event → wenn."),"B1"],
["Der Mann, ___ ich gestern geholfen habe, ist mein Nachbar.",["dem","den","der","dessen"],X("helfen Dativ ister → dem.","helfen takes the dative → dem."),"B1"],
["Das ist die Frau, ___ Auto gestohlen wurde.",["deren","dessen","die","der"],X("Dişil iyelik ilgi zamiri → deren.","Feminine possessive relative pronoun → deren."),"B1"],
["Ich lerne Deutsch, ___ ich in Deutschland arbeiten möchte.",["weil","deshalb","trotzdem","denn"],X("weil fiili sona atar (möchte sonda).","weil sends the verb to the end."),"B1"],
["Es regnet. ___ gehen wir spazieren.",["Trotzdem","Obwohl","Weil","Damit"],X("Trotzdem 1. pozisyonda; ardından fiil gelir.","Trotzdem takes position 1; the verb follows."),"B1"],
["___ es regnet, gehen wir spazieren.",["Obwohl","Trotzdem","Deshalb","Denn"],X("Obwohl yan cümle açar, fiil sona gider.","Obwohl opens a subordinate clause, verb at the end."),"B1"],
["Ich gehe zum Arzt, ___ mich untersuchen zu lassen.",["um","damit","dass","für"],X("Özne aynı + zu-Infinitiv → um … zu.","Same subject + zu-infinitive → um … zu."),"B1"],
["Ich spreche langsam, ___ du mich verstehst.",["damit","um","dass","ob"],X("Özneler farklı → damit.","Different subjects → damit."),"B1"],
["Wenn ich mehr Zeit ___, würde ich mehr reisen.",["hätte","habe","hatte","wäre"],X("Gerçek dışı koşul → hätte.","Unreal condition → hätte."),"B1"],
["Das Haus ___ 1990 gebaut.",["wurde","wird","ist","hat"],X("Passiv Präteritum: wurde + Partizip II.","Past passive: wurde + past participle."),"B1"],
["Ich interessiere mich ___ Politik.",["für","an","über","auf"],X("sich interessieren für + Akk.","sich interessieren für + acc."),"B1"],
["Wir freuen uns ___ den Urlaub nächste Woche.",["auf","über","für","an"],X("Gelecek → sich freuen auf; geçmiş/şimdi → über.","Future → sich freuen auf; past/present → über."),"B1"],
["___ wartest du? – Auf den Bus.",["Worauf","Wofür","Woran","Wovon"],X("warten auf → worauf.","warten auf → worauf."),"B1"],
["Ich habe einen ___ Laptop gekauft.",["neuen","neue","neues","neuer"],X("Akk. eril + einen → -en.","Accusative masculine + einen → -en."),"B1"],
["Das ist ein sehr ___ Buch.",["spannendes","spannende","spannenden","spannender"],X("Nötr Nom. + ein → -es.","Neuter nominative + ein → -es."),"B1"],
["Hast du Lust, heute Abend ins Kino ___?",["zu gehen","gehen","gehst","zu geht"],X("Lust haben + zu + Infinitiv.","Lust haben + zu + infinitive."),"B1"],
["___ des schlechten Wetters fiel das Konzert aus.",["Wegen","Trotz","Während","Statt"],X("Sebep → wegen + Genitiv.","Reason → wegen + genitive."),"B1"],
["Nachdem ich gegessen ___, ging ich spazieren.",["hatte","habe","hat","war"],X("nachdem + Plusquamperfekt.","nachdem + past perfect."),"B1"],
["Gestern ___ ich leider nicht kommen.",["konnte","kann","könnte","gekonnt"],X("Modalverb geçmiş → konnte.","Modal verb past → konnte."),"B1"],
["Ich ärgere mich ___ meinen Kollegen.",["über","auf","an","mit"],X("sich ärgern über + Akk.","sich ärgern über + acc."),"B1"],
["Die Straße muss dringend repariert ___.",["werden","worden","wurde","sein"],X("Modalverb + Passiv: muss … werden.","Modal + passive: muss … werden."),"B2"],
["Der Brief ist schon gestern abgeschickt ___.",["worden","geworden","werden","wurde"],X("Passiv Perfekt: ist … worden.","Passive perfect: ist … worden."),"B2"],
["Wenn ich das gewusst ___, wäre ich gekommen.",["hätte","habe","wäre","hatte"],X("Konj. II geçmiş: hätte + Partizip II.","Past subjunctive: hätte + participle."),"B2"],
["Er tut so, als ___ er der Chef.",["wäre","ist","sei","war"],X("als + Konj. II, fiil hemen sonra.","als + subjunctive II, verb right after."),"B2"],
["Der Minister sagte, er ___ keine Zeit.",["habe","hat","hätte","hatte"],X("Dolaylı anlatım → Konj. I: habe.","Reported speech → subjunctive I: habe."),"B2"],
["___ mehr man übt, desto sicherer wird man.",["Je","Umso","Desto","Wenn"],X("je … desto …","je … desto …"),"B2"],
["Ich habe ___ Zeit noch Geld für eine Reise.",["weder","entweder","sowohl","nicht nur"],X("weder … noch = ne … ne de.","weder … noch = neither … nor."),"B2"],
["Er spricht nicht nur Deutsch, ___ auch Englisch.",["sondern","aber","sowie","und"],X("nicht nur … sondern auch.","nicht nur … sondern auch."),"B2"],
["Das Problem lässt sich leicht ___.",["lösen","gelöst","zu lösen","löst"],X("sich lassen + Infinitiv (Passiversatz).","sich lassen + infinitive (passive substitute)."),"B2"],
["Die Aufgabe ist bis Freitag ___ erledigen.",["zu","um","für","zum"],X("sein + zu + Infinitiv = yapılmalı.","sein + zu + infinitive = must be done."),"B2"],
["Er ___ krank sein, er sieht sehr blass aus.",["dürfte","soll","will","mag"],X("dürfte = büyük ihtimalle.","dürfte = probably."),"B2"],
["___ der hohen Kosten wurde das Projekt gestoppt.",["Aufgrund","Trotz","Dank","Statt"],X("aufgrund + Genitiv = … nedeniyle.","aufgrund + genitive = due to."),"B2"],
["Die Firma stellt den Mitarbeitern Laptops zur ___.",["Verfügung","Auswahl","Hilfe","Folge"],X("zur Verfügung stellen = temin etmek.","zur Verfügung stellen = to provide."),"B2"],
["Der ___ Zug hatte 20 Minuten Verspätung.",["aus München kommende","aus München gekommen","kommende aus München","aus München kommend"],X("Partizip I sıfat gibi çekimlenir, ismin önüne gelir.","Present participle declines like an adjective, before the noun."),"B2"],
["Nach ___ der Prüfung habe ich gefeiert.",["dem Bestehen","dem Bestanden","das Bestehen","bestehen"],X("Nominalisierung: nachdem ich bestanden hatte → nach dem Bestehen.","Nominalisation: nachdem … → nach dem Bestehen."),"B2"],
["Er wird wohl im Stau ___.",["stehen","gestanden","steht","stand"],X("werden + wohl + Infinitiv = tahmin.","werden + wohl + infinitive = assumption."),"B2"],
["Sie bestand darauf, ___ der Vertrag geändert wird.",["dass","ob","damit","um"],X("bestehen auf → darauf, dass …","bestehen auf → darauf, dass …"),"B2"],
["Zwar ist die Wohnung teuer, ___ sie liegt sehr zentral.",["aber","sondern","oder","denn"],X("zwar … aber.","zwar … aber."),"B2"],
["Angesichts ___ steigenden Preise sparen viele Menschen.",["der","die","den","des"],X("angesichts + Genitiv; çoğul Gen. → der.","angesichts + genitive; plural genitive → der."),"B2"],
["Viele Menschen setzen sich ___ dem Thema Klimawandel auseinander.",["mit","über","für","an"],X("sich auseinandersetzen mit + Dat.","sich auseinandersetzen mit + dat."),"B2"],
["Hinsichtlich ___ Termins melde ich mich morgen.",["des","dem","den","der"],X("hinsichtlich + Genitiv: des Termins.","hinsichtlich + genitive: des Termins."),"B2"],
["Infolge ___ Sturms fielen viele Züge aus.",["des","dem","der","den"],X("infolge + Genitiv: des Sturms.","infolge + genitive: des Sturms."),"B2"],
["Ohne ___ zu fragen, nahm er mein Fahrrad.",["mich","mir","ich","mein"],X("fragen + Akkusativ → mich.","fragen + accusative → mich."),"B1"],
["Kannst du mir sagen, wo ___?",["der Bahnhof ist","ist der Bahnhof","der Bahnhof","ist Bahnhof"],X("Dolaylı soru: fiil sona.","Indirect question: verb at the end."),"B1"]
].map(([q,o,e,lv],i)=>({q,o,e,lv,id:i}));

const CS=[
["Ich lerne Deutsch, weil ich in Berlin studieren möchte.",X("Berlin'de okumak istediğim için Almanca öğreniyorum.","I'm learning German because I want to study in Berlin."),"B1"],
["Gestern bin ich mit meiner Schwester ins Kino gegangen.",X("Dün kız kardeşimle sinemaya gittim.","Yesterday I went to the cinema with my sister."),"B1"],
["Kannst du mir sagen, wann der Kurs beginnt?",X("Kursun ne zaman başladığını söyleyebilir misin?","Can you tell me when the course starts?"),"B1"],
["Wenn das Wetter schön ist, fahren wir an den See.",X("Hava güzel olursa göle gideriz.","If the weather is nice, we'll go to the lake."),"B1"],
["Der Film, den wir gesehen haben, war sehr spannend.",X("İzlediğimiz film çok heyecanlıydı.","The film we saw was very exciting."),"B1"],
["Ich habe keine Zeit, deshalb kann ich nicht kommen.",X("Zamanım yok, bu yüzden gelemiyorum.","I have no time, so I can't come."),"B1"],
["Obwohl er krank war, ist er zur Arbeit gegangen.",X("Hasta olmasına rağmen işe gitti.","Although he was ill, he went to work."),"B1"],
["Ich freue mich darauf, dich bald wiederzusehen.",X("Seni yakında tekrar görmeyi dört gözle bekliyorum.","I look forward to seeing you again soon."),"B1"],
["Am Wochenende räume ich meine Wohnung auf.",X("Hafta sonu evimi toplarım.","At the weekend I tidy up my flat."),"B1"],
["Könnten Sie mir bitte die Rechnung schicken?",X("Bana faturayı gönderebilir misiniz?","Could you please send me the invoice?"),"B1"],
["Die Wohnung muss bis Ende des Monats renoviert werden.",X("Daire ay sonuna kadar yenilenmeli.","The flat must be renovated by the end of the month."),"B2"],
["Wenn ich früher aufgestanden wäre, hätte ich den Zug nicht verpasst.",X("Daha erken kalksaydım treni kaçırmazdım.","If I had got up earlier, I wouldn't have missed the train."),"B2"],
["Je länger ich in Deutschland lebe, desto besser verstehe ich die Kultur.",X("Almanya'da ne kadar uzun yaşarsam kültürü o kadar iyi anlıyorum.","The longer I live in Germany, the better I understand the culture."),"B2"],
["Aufgrund der hohen Nachfrage wurden die Preise erhöht.",X("Yüksek talep nedeniyle fiyatlar artırıldı.","Due to high demand, prices were raised."),"B2"],
["Der Bericht, auf den ich lange gewartet hatte, kam endlich an.",X("Uzun süre beklediğim rapor sonunda geldi.","The report I had waited for so long finally arrived."),"B2"],
["Er behauptet, er habe davon nichts gewusst.",X("Bundan hiçbir şey bilmediğini iddia ediyor.","He claims he knew nothing about it."),"B2"],
["Ich bin der Ansicht, dass Homeoffice viele Vorteile bietet.",X("Evden çalışmanın birçok avantaj sunduğu görüşündeyim.","I believe working from home offers many advantages."),"B2"],
["Das Projekt lässt sich ohne zusätzliche Mitarbeiter nicht umsetzen.",X("Proje ek çalışan olmadan hayata geçirilemez.","The project can't be implemented without extra staff."),"B2"]
].map(([de,m,lv])=>({t:de,m,lv}));

const TR=[
[X("Bu konuda farklı düşünüyorum.","I see this differently."),"Da bin ich anderer Meinung. / Ich sehe das anders."],
[X("Randevumu ertelemek istiyorum.","I would like to postpone my appointment."),"Ich möchte meinen Termin verschieben."],
[X("Zamanım olsaydı sana yardım ederdim.","If I had time, I would help you."),"Wenn ich Zeit hätte, würde ich dir helfen."],
[X("Bu ürün hakkında şikâyette bulunmak istiyorum.","I would like to complain about this product."),"Ich möchte mich über dieses Produkt beschweren."],
[X("Ne kadar çok çalışırsan o kadar başarılı olursun.","The more you study, the more successful you will be."),"Je mehr du lernst, desto erfolgreicher wirst du."],
[X("Toplantı iptal edildi.","The meeting was cancelled."),"Die Besprechung wurde abgesagt."],
[X("Bana haber verirseniz minnettar olurum.","I would be grateful if you could let me know."),"Ich wäre Ihnen dankbar, wenn Sie mir Bescheid geben könnten."],
[X("Sosyal medyanın hem avantajları hem de dezavantajları var.","Social media has both advantages and disadvantages."),"Soziale Medien haben sowohl Vorteile als auch Nachteile."],
[X("Tren geciktiği için işe zamanında gelemedim.","I couldn't get to work on time because the train was late."),"Ich konnte nicht pünktlich zur Arbeit kommen, weil der Zug Verspätung hatte."],
[X("Uzun süredir yazmadığım için özür dilerim.","Sorry I haven't been in touch for so long."),"Entschuldige, dass ich mich so lange nicht gemeldet habe."],
[X("Bence devlet çevre korumaya daha fazla yatırım yapmalı.","In my opinion the state should invest more in environmental protection."),"Meiner Meinung nach sollte der Staat mehr in den Umweltschutz investieren."],
[X("Bu sorunun kolayca çözülebileceğine inanıyorum.","I believe this problem can easily be solved."),"Ich glaube, dass sich dieses Problem leicht lösen lässt."],
[X("Sizden bilgi rica ediyorum.","I am asking you for information."),"Ich bitte Sie um Informationen."],
[X("Hafta sonu ne yapacağımızı henüz bilmiyorum.","I don't know yet what we'll do at the weekend."),"Ich weiß noch nicht, was wir am Wochenende machen."]
];

const R=[
{t:"B1 · E-Mail: Mein neuer Job",lv:"B1",x:`Liebe Sandra,

entschuldige, dass ich mich so lange nicht gemeldet habe. Seit Anfang März arbeite ich in einer kleinen Bäckerei in Hamburg. Am Anfang war es ziemlich anstrengend, weil ich jeden Morgen um vier Uhr aufstehen musste. Inzwischen habe ich mich daran gewöhnt und bin abends früh müde.

Meine Kollegen sind sehr nett, besonders mein Chef, Herr Peters. Er erklärt mir alles geduldig, wenn ich etwas nicht verstehe. Am liebsten verkaufe ich im Laden, denn dort kann ich viel Deutsch sprechen. Das Backen selbst macht mir weniger Spaß, weil es in der Backstube sehr heiß ist.

Im Sommer möchte ich eine Ausbildung zur Konditorin anfangen. Dafür brauche ich aber noch ein B1-Zertifikat. Deshalb besuche ich zweimal pro Woche einen Abendkurs.

Hast du Lust, mich im Mai zu besuchen? Dann zeige ich dir die Stadt!

Viele Grüße
Ayşe`,kind:"rf",q:[["Ayşe arbeitet seit März in einer Bäckerei.",1],["Sie findet das frühe Aufstehen immer noch sehr schwer.",0],["Ihr Chef hilft ihr, wenn sie Fragen hat.",1],["Am liebsten arbeitet sie in der Backstube.",0],["Für die Ausbildung braucht sie ein Sprachzertifikat.",1]]},
{t:"B1 · Hausordnung",lv:"B1",x:`Hausordnung – Wohnanlage Lindenstraße 12

1. Ruhezeiten: Von 22:00 bis 6:00 Uhr sowie sonntags ganztägig ist Lärm zu vermeiden. Bitte benutzen Sie in dieser Zeit keine Waschmaschinen.
2. Müll: Bitte trennen Sie den Müll. Glas bringen Sie bitte zu den Containern an der Ecke Gartenweg, nicht in die Hausmülltonne.
3. Fahrräder dürfen nur im Fahrradkeller abgestellt werden, nicht im Treppenhaus.
4. Treppenhausreinigung: Die Mieter im Erdgeschoss und im ersten Stock reinigen in geraden Wochen, alle anderen in ungeraden Wochen.
5. Grillen ist auf den Balkonen nur mit Elektrogrill erlaubt.
Bei Schäden wenden Sie sich bitte an die Hausverwaltung, Tel. 040 555 2381 (Mo–Fr 8–16 Uhr).`,kind:"rf",q:[["Am Sonntagnachmittag darf man die Waschmaschine benutzen.",0],["Altglas gehört in die normale Mülltonne.",0],["Fahrräder darf man nicht im Treppenhaus abstellen.",1],["Auf dem Balkon darf man mit einem Elektrogrill grillen.",1],["Die Hausverwaltung ist am Samstag telefonisch erreichbar.",0]]},
{t:"B1 · Anzeigen: Freizeitkurse",lv:"B1",x:`A) Yoga für Anfänger – jeden Dienstag 18:30–19:30 im Gemeindezentrum. 8 Termine, 64 €. Bitte Matte mitbringen.
B) Kochkurs „Schnelle Küche“ – Samstag, 10–14 Uhr. Wir kochen vier einfache Gerichte. 45 € inkl. Lebensmittel. Max. 10 Personen.
C) Fotografie mit dem Smartphone – Online-Kurs, abends 20 Uhr, 4 Termine. 30 €. Keine Vorkenntnisse nötig.
D) Tanzkurs für Paare – Freitags 20–21:30 Uhr. Anmeldung nur zu zweit. 90 € pro Paar.`,kind:"mc",q:[["Sie arbeiten bis 19 Uhr und haben nur am Wochenende Zeit. Welcher Kurs passt?",["A","B","D"],1],["Sie möchten von zu Hause aus lernen.",["B","C","D"],1],["Was muss man zum Yoga-Kurs mitbringen?",["eine Matte","Lebensmittel","ein Smartphone"],0],["Wer kann sich NICHT allein zum Tanzkurs anmelden?",["niemand","jede Einzelperson","nur Kinder"],1]]},
{t:"B2 · Artikel: Homeoffice auf dem Prüfstand",lv:"B2",x:`Seit der Pandemie gehört das Homeoffice für Millionen Beschäftigte zum Alltag. Was zunächst als Notlösung begann, hat sich in vielen Branchen dauerhaft etabliert. Doch inzwischen mehren sich die Stimmen, die eine Rückkehr ins Büro fordern.

Befürworter verweisen vor allem auf die gewonnene Zeit: Wer nicht pendeln muss, spart im Durchschnitt fast eine Stunde täglich. Zudem zeigen Umfragen, dass sich viele Beschäftigte zu Hause besser konzentrieren können, da sie seltener unterbrochen werden.

Kritiker hingegen sehen den Zusammenhalt in den Teams gefährdet. Gerade neue Mitarbeitende hätten es schwer, ohne persönlichen Kontakt die ungeschriebenen Regeln eines Unternehmens zu lernen. Auch die Grenze zwischen Arbeit und Freizeit verschwimme zunehmend.

Viele Unternehmen setzen deshalb auf hybride Modelle: Zwei bis drei Tage im Büro sollen den Austausch sichern, ohne auf die Vorteile des mobilen Arbeitens verzichten zu müssen. Ob dieser Kompromiss alle zufriedenstellt, bleibt abzuwarten.`,kind:"mc",q:[["Wie wird das Homeoffice zu Beginn beschrieben?",["als Notlösung, die sich teilweise etabliert hat","als von Anfang an geplantes Modell","als heute kaum genutzte Arbeitsform"],0],["Welchen Vorteil nennen die Befürworter?",["höhere Gehälter","weniger Unterbrechungen","mehr Kontakt zu Kollegen"],1],["Was befürchten die Kritiker für neue Mitarbeitende?",["Sie verdienen weniger.","Sie lernen die Unternehmenskultur schlechter kennen.","Sie müssen länger pendeln."],1],["Welche Haltung hat der Autor am Ende?",["Hybride Modelle sind perfekt.","Er lehnt das Homeoffice ab.","Er wartet ab, ob der Kompromiss funktioniert."],2]]},
{t:"B2 · Forum: Handys in der Schule?",lv:"B2",x:`A – Markus, 44: Als Vater von zwei Kindern bin ich klar für ein Handyverbot an Schulen. Die Kinder sollen sich in den Pausen unterhalten und bewegen. Seit unsere Schule das Verbot eingeführt hat, gibt es deutlich weniger Streit.

B – Leyla, 17: Ein komplettes Verbot finde ich übertrieben. Wir nutzen das Handy im Unterricht oft sinnvoll, zum Beispiel für Recherchen oder Vokabel-Apps. Man sollte lieber lernen, verantwortungsvoll damit umzugehen.

C – Frau Brandt, Lehrerin: Ich sehe beide Seiten. Im Unterricht stört das Handy oft, aber für Notfälle müssen Eltern ihre Kinder erreichen können. Bei uns werden die Geräte morgens eingesammelt und nach der letzten Stunde zurückgegeben.`,kind:"mc",q:[["Wer berichtet von positiven Erfahrungen mit einem Verbot?",["A","B","C"],0],["Wer betont den Nutzen des Handys als Lernwerkzeug?",["A","B","C"],1],["Wer beschreibt eine Lösung, bei der die Handys zeitweise abgegeben werden?",["A","B","C"],2],["Wer möchte vor allem den richtigen Umgang lernen?",["A","B","C"],1]]},
{t:"B2 · Bericht: Vier-Tage-Woche",lv:"B2",x:`In mehreren europäischen Ländern wurde die Vier-Tage-Woche in Pilotprojekten getestet. Die Beschäftigten arbeiteten dabei bei vollem Lohn nur noch 32 Stunden. Die Ergebnisse überraschten selbst Skeptiker: In der Mehrheit der teilnehmenden Unternehmen blieb die Produktivität stabil, in einigen stieg sie sogar.

Besonders deutlich verbesserte sich das Wohlbefinden der Mitarbeitenden. Krankmeldungen gingen zurück, und viele berichteten, Familie und Beruf besser vereinbaren zu können. Für Unternehmen kann das ein Vorteil im Wettbewerb um Fachkräfte sein.

Allerdings lässt sich das Modell nicht auf alle Branchen übertragen. In Krankenhäusern oder im Einzelhandel, wo durchgehende Anwesenheit nötig ist, müssten zusätzliche Kräfte eingestellt werden – und genau diese fehlen bereits heute.`,kind:"rf",q:[["Die Beschäftigten bekamen weniger Lohn.",0],["In einigen Firmen stieg die Produktivität.",1],["Die Zahl der Krankmeldungen nahm zu.",0],["Das Modell ist für alle Branchen gleich gut geeignet.",0],["Im Einzelhandel bräuchte man mehr Personal.",1]]}
];

const L=[
{t:"B1 · Bahnhofsdurchsage",lv:"B1",lines:["Achtung an Gleis fünf. Der ICE fünfhundertachtundsiebzig nach Frankfurt, planmäßige Abfahrt vierzehn Uhr zweiunddreißig, hat heute circa zwanzig Minuten Verspätung. Grund dafür ist eine Reparatur am Zug. Reisende nach Mannheim nutzen bitte den Regionalexpress um vierzehn Uhr vierzig von Gleis sieben. Wir bitten um Entschuldigung."],q:[["Wie viel Verspätung hat der ICE?",["etwa 10 Minuten","etwa 20 Minuten","etwa 40 Minuten"],1],["Warum hat der Zug Verspätung?",["wegen des Wetters","wegen einer Reparatur","wegen eines Unfalls"],1],["Von welchem Gleis fährt der Zug nach Mannheim?",["Gleis 5","Gleis 7","Gleis 14"],1]]},
{t:"B1 · Anrufbeantworter",lv:"B1",lines:["Guten Tag, Frau Yılmaz, hier ist die Zahnarztpraxis Doktor Weber. Leider müssen wir Ihren Termin am Donnerstag um zehn Uhr absagen, weil Frau Doktor Weber krank ist. Wir können Ihnen einen neuen Termin am Freitag um fünfzehn Uhr oder am Montag um neun Uhr anbieten. Bitte rufen Sie uns bis morgen Mittag zurück. Vielen Dank und auf Wiederhören."],q:[["Warum wird der Termin abgesagt?",["Die Praxis ist geschlossen.","Die Ärztin ist krank.","Frau Yılmaz hat keine Zeit."],1],["Welcher neue Termin wird angeboten?",["Freitag, 15 Uhr","Donnerstag, 9 Uhr","Montag, 15 Uhr"],0],["Bis wann soll Frau Yılmaz zurückrufen?",["bis heute Abend","bis morgen Mittag","bis Freitag"],1]]},
{t:"B1 · Gespräch im Büro",lv:"B1",lines:["Hallo Jonas, hast du schon gehört? Die Besprechung morgen wird verschoben.","Echt? Auf wann denn?","Auf Donnerstag um elf, weil der Chef morgen auf einer Messe ist.","Ach so. Dann kann ich ja morgen früher gehen. Meine Tochter hat nämlich ein Konzert in der Schule.","Gute Idee. Aber denk daran, die Präsentation bis Mittwoch fertig zu machen."],q:[["Warum wird die Besprechung verschoben?",["Der Chef ist krank.","Der Chef ist auf einer Messe.","Der Raum ist besetzt."],1],["Wann findet die Besprechung jetzt statt?",["Mittwoch um elf","Donnerstag um elf","Freitag um zehn"],1],["Was muss Jonas bis Mittwoch machen?",["eine Präsentation","einen Bericht","eine Reise buchen"],0]]},
{t:"B2 · Radiointerview: Digital Detox",lv:"B2",lines:["Willkommen zu unserer Sendung. Heute geht es um digitale Auszeiten. Bei mir im Studio ist die Psychologin Doktor Anna Krüger. Frau Krüger, warum sprechen so viele Menschen von Digital Detox?","Viele merken, dass sie ihr Smartphone über hundertmal am Tag in die Hand nehmen, oft ganz unbewusst. Das führt zu ständiger Ablenkung. Untersuchungen zeigen, dass schon das Vibrieren des Handys die Konzentration messbar verschlechtert.","Muss man denn gleich eine ganze Woche offline gehen?","Nein, das halte ich sogar für wenig sinnvoll, weil die meisten danach in alte Muster zurückfallen. Besser sind kleine, feste Regeln: zum Beispiel kein Handy im Schlafzimmer oder eine Stunde ohne Bildschirm vor dem Schlafengehen."],q:[["Was sagt Frau Krüger über das Vibrieren des Handys?",["Es ist harmlos.","Es verschlechtert die Konzentration.","Es hilft beim Aufwachen."],1],["Was hält sie von einer ganzen Woche offline?",["Sie empfiehlt es allen.","Sie hält es für wenig sinnvoll.","Sie hat es selbst ausprobiert."],1],["Was empfiehlt sie stattdessen?",["kleine, feste Regeln im Alltag","ein neues Smartphone","Apps, die die Zeit messen"],0]]},
{t:"B2 · Vortrag: Ehrenamt",lv:"B2",lines:["Meine Damen und Herren, in Deutschland engagiert sich fast jeder dritte Erwachsene ehrenamtlich, sei es im Sportverein, bei der Feuerwehr oder in der Flüchtlingshilfe. Interessant ist, dass sich die Art des Engagements verändert. Früher blieben Menschen oft jahrzehntelang in einem Verein. Heute bevorzugen vor allem jüngere Leute kurzfristige Projekte, die sich mit Beruf und Familie vereinbaren lassen. Für die Vereine ist das eine große Herausforderung, denn ihnen fehlen zunehmend Menschen, die dauerhaft Verantwortung übernehmen."],q:[["Wie viele Erwachsene engagieren sich ehrenamtlich?",["etwa jeder zehnte","fast jeder dritte","mehr als die Hälfte"],1],["Was bevorzugen jüngere Menschen?",["lebenslange Mitgliedschaften","kurzfristige Projekte","bezahlte Tätigkeiten"],1],["Welches Problem haben viele Vereine?",["Es fehlen Personen für dauerhafte Verantwortung.","Sie haben zu viele Mitglieder.","Sie bekommen kein Geld."],0]]},
{t:"B2 · Nachrichten: Stadtverkehr",lv:"B2",lines:["Die Stadt Leipzig will ab dem kommenden Jahr den Autoverkehr in der Innenstadt deutlich reduzieren. Geplant sind breitere Radwege und eine Ausweitung der Fußgängerzone. Im Gegenzug sollen Busse und Straßenbahnen künftig alle fünf Minuten fahren. Während Umweltverbände die Pläne begrüßen, befürchten viele Einzelhändler einen Rückgang ihrer Kundschaft. Eine Entscheidung im Stadtrat wird für März erwartet."],q:[["Was plant die Stadt?",["mehr Parkplätze","weniger Autoverkehr in der Innenstadt","höhere Ticketpreise"],1],["Wer kritisiert die Pläne?",["Umweltverbände","Einzelhändler","Busfahrer"],1],["Wann wird entschieden?",["im März","nächste Woche","im Sommer"],0]]}
];

const W=[
{t:"B1 · Informelle E-Mail",ex:"Goethe B1 Schreiben Teil 1",kind:"inf",min:20,words:80,task:"Ihre Freundin Julia hat Sie zu ihrer Geburtstagsparty am Samstag eingeladen. Sie können leider nicht kommen. Schreiben Sie eine E-Mail an Julia.",pts:["Bedanken Sie sich für die Einladung.","Erklären Sie, warum Sie nicht kommen können.","Machen Sie einen Vorschlag für ein anderes Treffen."],model:`Liebe Julia,

vielen Dank für deine Einladung zu deiner Geburtstagsparty! Ich habe mich sehr darüber gefreut. Leider kann ich am Samstag nicht kommen, weil meine Eltern zu Besuch sind und wir schon lange einen Ausflug nach Heidelberg geplant haben. Das tut mir wirklich leid.

Was hältst du davon, wenn wir uns nächste Woche treffen? Ich lade dich in unser Lieblingsrestaurant ein, dann feiern wir zu zweit. Hast du am Mittwochabend Zeit?

Ich wünsche dir eine tolle Party!
Liebe Grüße
Deniz`},
{t:"B1 · Forumsbeitrag",ex:"Goethe B1 Schreiben Teil 2",kind:"forum",min:25,words:80,task:"Sie haben im Fernsehen eine Diskussion zum Thema „Kinder und Smartphones“ gesehen. Im Gästebuch der Sendung lesen Sie: Paul: „Kinder unter 12 Jahren sollten kein Smartphone haben.“ Schreiben Sie Ihre Meinung.",pts:["Ihre Meinung zum Thema","Vorteile und Nachteile","Erfahrungen / Situation in Ihrem Heimatland"],model:`Ich möchte etwas zum Thema „Kinder und Smartphones“ sagen. Ich verstehe Paul, aber ich bin nicht ganz seiner Meinung.

Ein Vorteil ist, dass Eltern ihre Kinder immer erreichen können. Das gibt Sicherheit, besonders auf dem Schulweg. Ein Nachteil ist natürlich, dass viele Kinder zu viel Zeit mit Spielen und Videos verbringen. Deshalb finde ich klare Regeln wichtig, zum Beispiel höchstens eine Stunde pro Tag.

In meinem Heimatland haben viele Kinder schon mit zehn Jahren ein Handy. Meiner Meinung nach ist nicht das Alter entscheidend, sondern wie man das Handy nutzt.`},
{t:"B1 · Halbformelle E-Mail",ex:"Goethe B1 Schreiben Teil 3",kind:"formal",min:15,words:40,task:"Sie haben morgen einen Termin bei Ihrer Kursleiterin, Frau Schneider. Sie können aber nicht kommen. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können.",pts:["Höfliche Entschuldigung","Grund","(optional) Bitte um neuen Termin"],model:`Sehr geehrte Frau Schneider,

leider kann ich morgen nicht zu unserem Termin um 14 Uhr kommen, weil ich krank geworden bin und zum Arzt muss. Das tut mir sehr leid. Könnten wir vielleicht in der nächsten Woche einen neuen Termin vereinbaren?

Mit freundlichen Grüßen
Deniz Kaya`},
{t:"telc B1 · Beschwerde",ex:"telc Deutsch B1 Schriftlicher Ausdruck",kind:"formal",min:30,words:100,task:"Sie haben in einem Online-Shop eine Kaffeemaschine bestellt. Als das Paket ankam, war die Maschine beschädigt. Schreiben Sie an den Kundenservice.",pts:["Grund für Ihr Schreiben","Was genau kaputt ist","Was Sie jetzt erwarten","Bis wann Sie eine Antwort erwarten"],model:`Sehr geehrte Damen und Herren,

am 3. März habe ich in Ihrem Online-Shop eine Kaffeemaschine (Bestellnummer 48213) bestellt. Leider muss ich mich heute bei Ihnen beschweren.

Das Paket kam gestern an, aber die Maschine war beschädigt: Die Glaskanne ist zerbrochen und der Deckel lässt sich nicht schließen. So kann ich die Maschine nicht benutzen.

Ich möchte Sie deshalb bitten, mir so schnell wie möglich eine neue Kaffeemaschine zu schicken. Wenn das nicht möglich ist, möchte ich mein Geld zurückbekommen.

Bitte antworten Sie mir bis zum 15. März.

Mit freundlichen Grüßen
Deniz Kaya`},
{t:"B2 · Forumsbeitrag",ex:"Goethe B2 Schreiben Teil 1",kind:"forum",min:50,words:150,task:"Schreiben Sie einen Beitrag im Online-Forum zum Thema „Homeoffice – Fluch oder Segen?“. Wählen Sie drei der vier Punkte. Denken Sie an Einleitung und Schluss.",pts:["Ihre Meinung zum Homeoffice","Gründe, warum immer mehr Menschen von zu Hause arbeiten","Vor- und Nachteile für Arbeitnehmer","Andere Möglichkeiten, Beruf und Privatleben zu vereinbaren"],model:`Das Thema Homeoffice wird derzeit kontrovers diskutiert. Ich möchte dazu meine Sicht schildern.

Dass immer mehr Menschen von zu Hause arbeiten, hängt vor allem mit der Digitalisierung zusammen: Dank Videokonferenzen und Cloud-Diensten ist man nicht mehr an einen festen Schreibtisch gebunden.

Für Arbeitnehmer liegen die Vorteile auf der Hand. Man spart den Arbeitsweg und kann seinen Tag flexibler gestalten. Andererseits fehlt der persönliche Austausch mit Kollegen, und die Grenze zwischen Beruf und Freizeit verschwimmt leicht. Aus eigener Erfahrung weiß ich, dass man ohne feste Arbeitszeiten schnell zu viel arbeitet.

Ich persönlich bin der Ansicht, dass ein hybrides Modell die beste Lösung ist: zwei Tage zu Hause, drei Tage im Büro. So lassen sich die Vorteile beider Welten verbinden.

Alles in allem ist das Homeoffice für mich eher ein Segen – vorausgesetzt, man setzt sich klare Grenzen.`},
{t:"B2 · Formelle Nachricht",ex:"Goethe B2 Schreiben Teil 2",kind:"formal",min:25,words:100,task:"Ihr Vorgesetzter, Herr Wagner, hat Sie gebeten, nächste Woche ein Treffen mit wichtigen Kunden zu organisieren. Sie nehmen aber zu dieser Zeit an einer Weiterbildung teil. Schreiben Sie Herrn Wagner.",pts:["Entschuldigen Sie sich höflich.","Erklären Sie die Situation.","Schlagen Sie eine Lösung vor."],model:`Sehr geehrter Herr Wagner,

vielen Dank für Ihr Vertrauen. Leider muss ich Ihnen mitteilen, dass ich nächste Woche von Montag bis Mittwoch an der Weiterbildung „Projektmanagement“ teilnehme, die bereits genehmigt ist. Ich bitte Sie dafür um Verständnis.

Ich möchte Ihnen daher zwei Lösungen vorschlagen: Entweder übernimmt meine Kollegin Frau Lange die Organisation – ich würde ihr vorher alle Informationen geben – oder wir verschieben das Treffen auf Donnerstag oder Freitag, dann kümmere ich mich gern selbst darum.

Für Rückfragen stehe ich Ihnen jederzeit zur Verfügung.

Mit freundlichen Grüßen
Deniz Kaya`},
{t:"B2 · Leserbrief",ex:"telc Deutsch B2 Schriftlicher Ausdruck",kind:"formal",min:30,words:150,task:"In Ihrer Lokalzeitung stand, dass die Stadtbibliothek aus Kostengründen am Wochenende schließen soll. Schreiben Sie einen Leserbrief an die Redaktion.",pts:["Grund Ihres Schreibens","Bedeutung der Bibliothek für Sie und andere","Folgen der Schließung","Vorschläge für andere Sparmöglichkeiten"],model:`Sehr geehrte Damen und Herren,

mit großem Bedauern habe ich in Ihrer Ausgabe vom 12. Mai gelesen, dass die Stadtbibliothek künftig am Wochenende geschlossen bleiben soll. Dazu möchte ich Stellung nehmen.

Für viele Menschen, insbesondere für Berufstätige und Familien, ist das Wochenende die einzige Zeit, um die Bibliothek zu besuchen. Auch ich nutze samstags die Lernräume, um mich auf meine Prüfung vorzubereiten.

Eine Schließung hätte zur Folge, dass gerade diejenigen, die sich keine eigenen Bücher oder einen ruhigen Arbeitsplatz leisten können, benachteiligt würden.

Statt die Öffnungszeiten zu kürzen, könnte die Stadt beispielsweise ehrenamtliche Helfer einbinden oder an Wochentagen mit wenigen Besuchern früher schließen.

Ich hoffe sehr, dass die Entscheidung noch einmal überdacht wird.

Mit freundlichen Grüßen
Deniz Kaya`}
];

const S=[
{t:"B1 · Gemeinsam planen",prep:0,talk:180,info:X("Partnerinle bir şey planla: öner, sor, itiraz et, karar ver.","Plan something with your partner: suggest, ask, disagree, decide."),rm:0,topics:["Ihr Kurs möchte eine Abschiedsparty für die Kursleiterin organisieren. Wann? Wo? Essen? Geschenk? Wer macht was?","Ein Freund zieht um. Sie möchten ihm helfen. Wann? Transporter? Essen? Wer bringt was mit?","Sie möchten einen Ausflug am Wochenende machen. Wohin? Verkehrsmittel? Kosten? Schlechtes Wetter?","Eine Kollegin hat ein Baby bekommen. Sie wollen sie besuchen. Wann? Geschenk? Wie viel Geld?"],qs:["Wann treffen wir uns am besten?","Wo sollen wir das machen?","Was müssen wir alles kaufen?","Wie viel Geld brauchen wir ungefähr?","Wer kümmert sich um die Getränke?","Was machen wir, wenn es regnet?","Das passt mir leider nicht. Hast du eine andere Idee?"]},
{t:"B1 · Präsentation",prep:900,talk:180,info:X("~3 dk sunum: konu → deneyim → ülkendeki durum → avantaj/dezavantaj + görüş → kapanış.","~3 min talk: topic → experience → situation at home → pros/cons + opinion → close."),rm:1,topics:["Sollte man im Urlaub sein Handy ausschalten?","Online einkaufen oder im Geschäft?","Sollen Kinder im Haushalt helfen?","Leben in der Stadt oder auf dem Land?","Brauchen Jugendliche einen Nebenjob?","Ist ein eigenes Auto heute noch nötig?"],qs:["Welche Erfahrungen hast du selbst damit gemacht?","Wie ist das in deinem Heimatland?","Was ist für dich der größte Vorteil?","Gibt es auch Nachteile?","Was würdest du einem Freund empfehlen?"]},
{t:"B2 · Vortrag",prep:900,talk:240,info:X("~4 dk sunum: giriş → seçeneğin → artı/eksi → ülkendeki durum → görüş → kapanış.","~4 min talk: intro → your option → pros/cons → home country → opinion → close."),rm:2,topics:["Sollte das Studium für alle kostenlos sein?","Sollten Supermärkte unverkaufte Lebensmittel spenden müssen?","Vier-Tage-Woche: Modell der Zukunft?","Sollen Schulen Programmieren als Pflichtfach einführen?","Wohnen im Alter: Pflegeheim oder Familie?","Soziale Netzwerke erst ab 16?"],qs:["Warum hast du dich für diese Option entschieden?","Welche Folgen hätte das für die Gesellschaft?","Wie ist die Situation in deinem Heimatland?","Siehst du auch Risiken?","Was müsste die Politik konkret tun?"]},
{t:"B2 · Diskussion",prep:0,talk:300,info:X("~5 dk tartışma: gerekçelendir, tepki ver, itiraz et, orta yol ara.","~5 min discussion: justify, react, disagree, find a compromise."),rm:3,topics:["Sollte Fleisch höher besteuert werden?","Sollten Prüfungen in der Schule abgeschafft werden?","Ist Homeoffice besser als Büroarbeit?","Sollte man Tiere im Zoo halten?","Wahlrecht ab 16?"],qs:["Ich finde, das ist eine gute Idee. Was meinst du?","Aber denk doch mal an die Kosten!","Das sehe ich ganz anders. Kannst du das begründen?","Gibt es dafür ein Beispiel aus deinem Alltag?","Wäre ein Kompromiss möglich?"]}
];

const RM=[
{h:X("Birlikte plan yapma","Planning together"),l:[["Wollen wir zuerst überlegen, wann …?","Önce ne zaman … düşünelim mi?","Shall we first think about when …?"],["Was meinst du? / Was hältst du davon?","Ne dersin?","What do you think?"],["Ich schlage vor, dass wir …","… yapmamızı öneriyorum.","I suggest that we …"],["Da bin ich nicht ganz einverstanden. Vielleicht lieber …","Tam katılmıyorum. Belki … daha iyi.","I don't quite agree. Maybe rather …"],["Wer kümmert sich um …? Ich übernehme …","… işini kim üstlenir? Ben …","Who takes care of …? I'll do …"],["Also, dann machen wir das so.","Tamam, böyle yapalım.","OK, let's do it like that."]]},
{h:X("Sunum (B1)","Presentation (B1)"),l:[["Ich möchte euch heute das Thema … vorstellen.","Bugün size … konusunu sunuyorum.","Today I'd like to present … to you."],["Meine Präsentation besteht aus drei Teilen.","Sunumum üç bölümden oluşuyor.","My presentation has three parts."],["Ich habe persönlich folgende Erfahrung gemacht: …","Kişisel deneyimim şu: …","My personal experience is: …"],["In meinem Heimatland ist die Situation so: …","Ülkemde durum şöyle: …","In my home country the situation is: …"],["Die Vorteile sind … / Die Nachteile sind …","Avantajları … / Dezavantajları …","The advantages are … / The disadvantages are …"],["Vielen Dank für eure Aufmerksamkeit. Habt ihr Fragen?","Teşekkürler. Sorunuz var mı?","Thank you for listening. Any questions?"]]},
{h:X("Vortrag (B2)","Talk (B2)"),l:[["In meinem Vortrag geht es um die Frage, ob …","Sunumum … sorusuyla ilgili.","My talk is about whether …"],["Zunächst möchte ich … erläutern, danach … und abschließend …","Önce …, sonra …, son olarak …","First I'll explain …, then … and finally …"],["Ich habe mich für … entschieden, weil …","… seçtim, çünkü …","I chose … because …"],["Dies hat zur Folge, dass …","Bunun sonucu …","As a result, …"],["Damit komme ich zum Schluss.","Böylece sona geliyorum.","That brings me to the end."]]},
{h:X("Tartışma (B2)","Discussion (B2)"),l:[["Ich sehe das ein bisschen anders.","Ben biraz farklı görüyorum.","I see it a bit differently."],["Da muss ich dir widersprechen, denn …","Sana itiraz etmeliyim, çünkü …","I have to disagree, because …"],["Das ist ein wichtiger Punkt, aber …","Önemli bir nokta, ama …","That's an important point, but …"],["Wie siehst du das?","Sen nasıl görüyorsun?","How do you see it?"],["Darf ich kurz einhaken?","Araya girebilir miyim?","May I come in here?"],["Lass uns einen Kompromiss finden: …","Bir orta yol bulalım: …","Let's find a compromise: …"]]},
{h:X("Samimi e-posta","Informal e-mail"),l:[["Liebe Anna, / Lieber Tom,","Sevgili …","Dear …"],["vielen Dank für deine Nachricht.","Mesajın için teşekkürler.","Thanks for your message."],["Es tut mir leid, dass ich mich so lange nicht gemeldet habe.","Uzun süre yazmadığım için üzgünüm.","Sorry I haven't been in touch for so long."],["Leider kann ich nicht kommen, weil …","Maalesef gelemiyorum, çünkü …","Unfortunately I can't come because …"],["Was hältst du davon, wenn wir …?","… yapsak ne dersin?","How about we …?"],["Viele Grüße / Liebe Grüße","Selamlar","Best wishes"]]},
{h:X("Resmî mektup","Formal letter"),l:[["Sehr geehrte Damen und Herren,","Sayın yetkili,","Dear Sir or Madam,"],["ich wende mich an Sie, weil …","Size … nedeniyle başvuruyorum.","I am writing to you because …"],["Zu meinem Bedauern musste ich feststellen, dass …","Üzülerek fark ettim ki …","I regret to say that …"],["Ich erwarte daher, dass Sie …","Bu nedenle … bekliyorum.","I therefore expect you to …"],["Ich wäre Ihnen dankbar, wenn Sie …","… minnettar olurum.","I would be grateful if you …"],["Für Rückfragen stehe ich Ihnen gern zur Verfügung.","Sorularınız için hazırım.","I am happy to answer any questions."],["Mit freundlichen Grüßen","Saygılarımla","Yours faithfully"]]},
{h:X("Görüş yazısı","Opinion essay"),l:[["Das Thema … wird derzeit kontrovers diskutiert.","… konusu şu sıralar tartışmalı.","The topic … is currently controversial."],["Ich vertrete die Auffassung, dass …","… görüşündeyim.","I take the view that …"],["Dafür spricht vor allem, dass …","Bunu destekleyen asıl nokta …","The main argument for this is …"],["Dagegen lässt sich einwenden, dass …","Buna karşı … itirazı yapılabilir.","One could object that …"],["Einerseits … andererseits …","Bir yandan … öte yandan …","On the one hand … on the other …"],["Alles in allem bin ich der Ansicht, dass …","Sonuç olarak … kanaatindeyim.","All in all I believe that …"]]}
];

/* --- üreticiler --- */
const NN=`m|Tisch|Tische|Tisches
m|Stuhl|Stühle|Stuhls
m|Computer|Computer|Computers
m|Freund|Freunde|Freundes
m|Hund|Hunde|Hundes
m|Schrank|Schränke|Schranks
m|Garten|Gärten|Gartens
m|Koffer|Koffer|Koffers
m|Film|Filme|Films
m|Lehrer|Lehrer|Lehrers
m|Kuchen|Kuchen|Kuchens
m|Mantel|Mäntel|Mantels
m|Kühlschrank|Kühlschränke|Kühlschranks
m|Rucksack|Rucksäcke|Rucksacks
m|Schlüssel|Schlüssel|Schlüssels
m|Brief|Briefe|Briefes
f|Frau|Frauen|Frau
f|Tasche|Taschen|Tasche
f|Lampe|Lampen|Lampe
f|Wohnung|Wohnungen|Wohnung
f|Stadt|Städte|Stadt
f|Jacke|Jacken|Jacke
f|Firma|Firmen|Firma
f|Nachbarin|Nachbarinnen|Nachbarin
f|Idee|Ideen|Idee
f|Reise|Reisen|Reise
f|Küche|Küchen|Küche
f|Uhr|Uhren|Uhr
f|Kollegin|Kolleginnen|Kollegin
f|Brille|Brillen|Brille
f|Zeitung|Zeitungen|Zeitung
f|Hand|Hände|Hand
n|Auto|Autos|Autos
n|Haus|Häuser|Hauses
n|Buch|Bücher|Buches
n|Kind|Kinder|Kindes
n|Fahrrad|Fahrräder|Fahrrads
n|Zimmer|Zimmer|Zimmers
n|Hotel|Hotels|Hotels
n|Handy|Handys|Handys
n|Bild|Bilder|Bildes
n|Restaurant|Restaurants|Restaurants
n|Geschenk|Geschenke|Geschenks
n|Fenster|Fenster|Fensters
n|Sofa|Sofas|Sofas
n|Kleid|Kleider|Kleides
n|Problem|Probleme|Problems
n|Glas|Gläser|Glases`.split("\n").map(l=>{const[g,n,p,ge]=l.split("|");return{g,n,p,ge}});
const ADJ=["neu","alt","groß","klein","schön","modern","gemütlich","interessant","freundlich","rot","hell","bequem","billig","praktisch","nett","schwarz","wichtig","toll"];
const GN={m:X("eril","masc."),f:X("dişil","fem."),n:X("nötr","neut."),pl:X("çoğul","plural")},KN={nom:"Nominativ",akk:"Akkusativ",dat:"Dativ",gen:"Genitiv"};
const DEF={m:["der","den","dem","des"],f:["die","die","der","der"],n:["das","das","dem","des"],pl:["die","die","den","der"]};
const IND={m:["ein","einen","einem","eines"],f:["eine","eine","einer","einer"],n:["ein","ein","einem","eines"],pl:["keine","keine","keinen","keiner"]};
const WEAK={m:["e","en","en","en"],f:["e","e","en","en"],n:["e","e","en","en"],pl:["en","en","en","en"]};
const MIX={m:["er","en","en","en"],f:["e","e","en","en"],n:["es","es","en","en"],pl:["en","en","en","en"]};
const STR={pl:["e","e","en","er"]};
const CI={nom:0,akk:1,dat:2,gen:3};
const datPl=p=>/[ns]$/.test(p)?p:p+"n";
const nounForm=(N,g,c)=>g==="pl"?(c==="dat"?datPl(N.p):N.p):(c==="gen"&&g!=="f"?N.ge:N.n);
const AT={def:X("belirli artikel","definite article"),ind:X("belirsiz artikel (ein/kein)","indefinite article (ein/kein)"),none:X("artikelsiz","no article")};

function genAdj(L){
  const cases=L===1?["nom","akk"]:L===2?["nom","akk","dat"]:["nom","akk","dat","gen"];
  const c=rnd(cases),N=rnd(NN),pl=Math.random()<.25,g=pl?"pl":N.g,at=pl&&L>=2&&Math.random()<.4?"none":rnd(["def","ind"]),a=rnd(ADJ);
  const T=at==="def"?DEF:at==="ind"?IND:null,E=at==="def"?WEAK:at==="ind"?MIX:STR,i=CI[c];
  const noun=nounForm(N,g,c),right=(T?T[g][i]+" ":"")+a+E[g][i]+" "+noun;
  const alt=new Set();(at==="none"?["pl"]:["m","f","n","pl"]).forEach(g2=>["nom","akk","dat","gen"].forEach(c2=>{const s=(T?T[g2][CI[c2]]+" ":"")+a+E[g2][CI[c2]]+" "+noun;if(s!==right)alt.add(s)}));
  ["e","en","er","es","em"].forEach(e=>{const s=(T?T[g][i]+" ":"")+a+e+" "+noun;if(s!==right)alt.add(s)});
  const F={nom:"___ ist wirklich "+rnd(["praktisch","schön","toll","wichtig"])+".",akk:"Ich suche ___.",dat:"Ich bin mit ___ zufrieden.",gen:"Trotz ___ bleiben wir hier."};
  return{r:`adj|${at}|${c}|${g}`,l:X(`Sıfat · ${AT[at].tr} · ${KN[c]} · ${GN[g].tr}`,`Adjective · ${AT[at].en} · ${KN[c]} · ${GN[g].en}`),q:F[c]+`  (${at==="none"?"–":T[g][0]} · ${a} · ${N.n}${pl?" → Pl.":""})`,right,wrong:[...alt],
   e:at==="def"?X("Belirli artikelden sonra sıfat: tekil Nom. ve Akk. dişil/nötr -e, diğer her yerde -en.","After a definite article: -e in nom. sing. and acc. fem./neut., otherwise -en."):at==="ind"?X("ein cinsiyeti göstermezse sıfat gösterir: ein neuER (m Nom), ein neuES (n Nom/Akk); Dat/Gen her zaman -en.","When ein doesn't show gender, the adjective does: ein neuER (m nom), ein neuES (n nom/acc); dat/gen always -en."):X("Artikel yoksa sıfat artikelin sonunu alır: die→-e, den→-en, der→-er.","With no article the adjective takes the article ending: die→-e, den→-en, der→-er.")};
}
const RP={m:["der","den","dem","dessen"],f:["die","die","der","deren"],n:["das","das","dem","dessen"],pl:["die","die","denen","deren"]};
function genRel(L){
  const roles=L===1?["nom","akk"]:L===2?["nom","akk","dat","datp"]:["nom","akk","dat","datp","gen"];
  const role=rnd(roles),N=rnd(NN),pl=Math.random()<.3,g=pl?"pl":N.g,head=(pl?"Das sind ":"Das ist ")+DEF[g][0]+" "+(pl?N.p:N.n);
  const F={nom:`, ___ mir sehr ${pl?"gefallen":"gefällt"}.`,akk:", ___ ich gestern gesehen habe.",dat:", ___ ich gestern geholfen habe.",datp:", mit ___ ich sehr zufrieden bin.",gen:", ___ Geschichte ich gut kenne."};
  const i={nom:0,akk:1,dat:2,datp:2,gen:3}[role],right=RP[g][i];const why={nom:X("özne → Nominativ","subject → nominative"),akk:X("sehen Akkusativ ister","sehen takes the accusative"),dat:X("helfen Dativ ister","helfen takes the dative"),datp:X("mit + Dativ","mit + dative"),gen:X("iyelik → Genitiv","possession → genitive")}[role];
  const k=role==="datp"?"dat":role;
  return{r:`rel|${k}|${g}`,l:X(`İlgi zamiri · ${KN[k]} · ${GN[g].tr}`,`Relative pronoun · ${KN[k]} · ${GN[g].en}`),q:head+F[role],right,wrong:["der","den","dem","dessen","die","das","deren","denen"].filter(x=>x!==right),e:X(`${right}: ${GN[g].tr}, ${why.tr}. Tablo: ${RP[g].join(" / ")}`,`${right}: ${GN[g].en}, ${why.en}. Table: ${RP[g].join(" / ")}`)};
}
const VB=`gehen|s|gegangen|nach Hause
fahren|s|gefahren|nach Berlin
kommen|s|gekommen|spät
fliegen|s|geflogen|nach Istanbul
bleiben|s|geblieben|zu Hause
aufstehen|s|aufgestanden|früh
einschlafen|s|eingeschlafen|sofort
umziehen|s|umgezogen|in eine neue Wohnung
laufen|s|gelaufen|im Park
reisen|s|gereist|nach Spanien
werden|s|geworden|krank
machen|h|gemacht|einen Kurs
kaufen|h|gekauft|ein Buch
arbeiten|h|gearbeitet|lange
lernen|h|gelernt|Vokabeln
essen|h|gegessen|Pizza
trinken|h|getrunken|Tee
schreiben|h|geschrieben|eine E-Mail
lesen|h|gelesen|die Zeitung
sehen|h|gesehen|einen Film
finden|h|gefunden|den Schlüssel
helfen|h|geholfen|meiner Mutter
nehmen|h|genommen|den Bus
sprechen|h|gesprochen|mit dem Chef
treffen|h|getroffen|alte Freunde
vergessen|h|vergessen|den Termin
verstehen|h|verstanden|die Aufgabe
besuchen|h|besucht|meine Oma
bezahlen|h|bezahlt|die Rechnung
telefonieren|h|telefoniert|mit Anna
einkaufen|h|eingekauft|im Supermarkt
anrufen|h|angerufen|den Arzt
mitbringen|h|mitgebracht|einen Kuchen
denken|h|gedacht|an dich
bringen|h|gebracht|die Kinder zur Schule
wissen|h|gewusst|die Antwort
schlafen|h|geschlafen|schlecht
vorbereiten|h|vorbereitet|die Präsentation
erzählen|h|erzählt|eine Geschichte
bekommen|h|bekommen|ein Paket
anfangen|h|angefangen|einen neuen Job`.split("\n").map(l=>{const[i,a,p,c]=l.split("|");return{i,a,p,c}});
const PRON=[["ich","habe","bin"],["du","hast","bist"],["er","hat","ist"],["wir","haben","sind"],["ihr","habt","seid"],["sie","haben","sind"]];
const SEP=/^(auf|ein|um|an|mit|vor|ab|zu|fern)/;
function genPerf(L){
  const v=rnd(L===1?VB.filter(v=>!SEP.test(v.i)):VB),P=rnd(PRON),aux=v.a==="s"?P[2]:P[1],waux=v.a==="s"?P[1]:P[2];
  let fp="ge"+v.i.replace(/en$|n$/,"")+"t";if(fp===v.p)fp=v.p.replace(/t$/,"en");const right=`${aux} … ${v.p}`;
  const note=/^(be|ver|er|ent|zer)/.test(v.i)?X(" Ayrılmaz ön ekte ge- yok."," No ge- with inseparable prefixes."):/ieren$/.test(v.i)?X(" -ieren fiillerinde ge- yok."," No ge- with -ieren verbs."):SEP.test(v.i)?X(" Ayrılabilir fiilde ge- ortaya girer."," Separable verbs put ge- in the middle."):X("","");
  return{r:`perf|${v.a}|${v.i}`,l:X(`Perfekt · ${v.i} (${v.a==="s"?"sein":"haben"})`,`Perfect · ${v.i} (${v.a==="s"?"sein":"haben"})`),q:`Gestern ___ ${P[0]} ${v.c} ___. (${v.i})`,right,wrong:[`${waux} … ${v.p}`,`${aux} … ${fp}`,`${waux} … ${fp}`],
   e:X(`${v.i} → ${v.a==="s"?"sein":"haben"} + ${v.p}. ${v.a==="s"?"Yer/durum değişikliği fiilleri + bleiben → sein.":"Çoğu fiil haben alır."}${note.tr}`,`${v.i} → ${v.a==="s"?"sein":"haben"} + ${v.p}. ${v.a==="s"?"Verbs of movement/change of state + bleiben → sein.":"Most verbs take haben."}${note.en}`)};
}
const PV=`fahren|fahre,fährst,fährt,fahren,fahrt,fahren|mit dem Bus zur Arbeit
schlafen|schlafe,schläfst,schläft,schlafen,schlaft,schlafen|am Wochenende lange
laufen|laufe,läufst,läuft,laufen,lauft,laufen|jeden Morgen im Park
tragen|trage,trägst,trägt,tragen,tragt,tragen|heute eine Jacke
waschen|wasche,wäschst,wäscht,waschen,wascht,waschen|das Auto
essen|esse,isst,isst,essen,esst,essen|gern Gemüse
sprechen|spreche,sprichst,spricht,sprechen,sprecht,sprechen|sehr gut Deutsch
helfen|helfe,hilfst,hilft,helfen,helft,helfen|oft im Haushalt
nehmen|nehme,nimmst,nimmt,nehmen,nehmt,nehmen|den Zug um acht
geben|gebe,gibst,gibt,geben,gebt,geben|viel Geld für Bücher aus
sehen|sehe,siehst,sieht,sehen,seht,sehen|abends fern
lesen|lese,liest,liest,lesen,lest,lesen|jeden Tag die Zeitung
treffen|treffe,triffst,trifft,treffen,trefft,treffen|heute Freunde
vergessen|vergesse,vergisst,vergisst,vergessen,vergesst,vergessen|oft die Schlüssel
werden|werde,wirst,wird,werden,werdet,werden|bald Ärztin
wissen|weiß,weißt,weiß,wissen,wisst,wissen|die Antwort nicht
arbeiten|arbeite,arbeitest,arbeitet,arbeiten,arbeitet,arbeiten|im Krankenhaus
finden|finde,findest,findet,finden,findet,finden|den Film langweilig
heißen|heiße,heißt,heißt,heißen,heißt,heißen|wirklich Max
dürfen|darf,darfst,darf,dürfen,dürft,dürfen|hier nicht rauchen
mögen|mag,magst,mag,mögen,mögt,mögen|keinen Kaffee`.split("\n").map(l=>{const[i,f,c]=l.split("|");return{i,f:f.split(","),c}});
function genPraes(){
  const v=rnd(PV),pi=Math.floor(Math.random()*6),P=["ich","du","er","wir","ihr","sie"][pi],right=v.f[pi];
  const st=v.i.replace(/en$|n$/,""),fake=[st+"st",st+"t",st+"e",v.f[2]+"st"].filter(x=>!v.f.includes(x));
  return{r:`praes|${pi===1||pi===2?"vowel":"base"}|${v.i}`,l:X(`Präsens · ${v.i} (${P})`,`Present · ${v.i} (${P})`),q:`${cap(P)} ___ ${v.c}. (${v.i})`,right,wrong:[...new Set(v.f.filter(x=>x!==right).concat(fake))],
   e:X(`${v.i}: ${v.f.join(", ")}. Güçlü fiillerde du/er'de ünlü değişir (a→ä, e→i/ie).`,`${v.i}: ${v.f.join(", ")}. Strong verbs change vowel with du/er (a→ä, e→i/ie).`)};
}
const WPN=[["m","Tisch"],["m","Stuhl"],["m","Schrank"],["m","Kühlschrank"],["n","Sofa"],["n","Bett"],["n","Regal"],["n","Fenster"],["f","Lampe"],["f","Tür"],["f","Kommode"],["f","Heizung"]];
const WPV=[["Ich lege das Handy","Das Handy liegt"],["Ich stelle die Tasche","Die Tasche steht"],["Ich hänge das Bild","Das Bild hängt"],["Die Katze springt","Die Katze sitzt"],["Ich setze mich","Ich sitze"]];
function genWp(){
  const [g,n]=rnd(WPN),[va,vd]=rnd(WPV),pre=rnd(["auf","neben","unter","hinter","vor","über"]),akk=Math.random()<.5,right=DEF[g][akk?1:2];
  return{r:`wp|${akk?"akk":"dat"}|${g}`,l:X(`Wechselpräp. · ${akk?"Wohin → Akk.":"Wo → Dat."}`,`Two-way prep. · ${akk?"where to → acc.":"where → dat."}`),q:`${akk?va:vd} ${pre} ___ ${n}.`,right,wrong:["die","der","das","den","dem"].filter(x=>x!==right),
   e:X(`${akk?"Hareket/yön (Wohin?) → Akkusativ":"Konum (Wo?) → Dativ"}: ${pre} ${right} ${n}. legen/stellen/hängen/setzen → Akk; liegen/stehen/sitzen → Dat.`,`${akk?"Movement (where to?) → accusative":"Position (where?) → dative"}: ${pre} ${right} ${n}. legen/stellen/setzen → acc; liegen/stehen/sitzen → dat.`)};
}
const VP=`Ich warte ___ den Bus.|auf
Wir freuen uns ___ die Ferien.|auf
Er interessiert sich ___ Fußball.|für
Sie denkt oft ___ ihre Familie.|an
Ich ärgere mich ___ den Lärm.|über
Wir sprechen ___ das Problem.|über
Kannst du mir ___ dem Umzug helfen?|bei
Ich bedanke mich ___ das Geschenk.|für
Er hat Angst ___ der Prüfung.|vor
Ich nehme ___ dem Kurs teil.|an
Sie träumt ___ einem Haus am Meer.|von
Ich kümmere mich ___ die Kinder.|um
Er bewirbt sich ___ eine Stelle als Koch.|um
Wir beschweren uns ___ das kalte Essen.|über
Ich erinnere mich gern ___ meine Kindheit.|an
Sie fragt ___ dem Weg.|nach
Das hängt ___ dem Wetter ab.|von
Er entschuldigt sich ___ die Verspätung.|für
Sie verabredet sich ___ ihrer Freundin.|mit
Ich bin ___ das Ergebnis gespannt.|auf
Er ist stolz ___ seine Tochter.|auf
Das Buch besteht ___ drei Teilen.|aus
Ich gewöhne mich langsam ___ das Wetter.|an
Wir rechnen ___ vielen Gästen.|mit
Sie leidet ___ Kopfschmerzen.|unter
Ich verlasse mich ___ dich.|auf
Er beschäftigt sich ___ Geschichte.|mit
Die Firma sucht ___ neuen Mitarbeitern.|nach
Ich halte nicht viel ___ dieser Idee.|von
Wir haben uns ___ ein neues Auto entschieden.|für
Sie hat ___ das Rauchen verzichtet.|auf
Das trägt ___ einer besseren Umwelt bei.|zu
Ich bitte Sie ___ Ihre Hilfe.|um
Er gratuliert ihr ___ Geburtstag.|zum
Wir diskutieren ___ den Klimawandel.|über`.split("\n").map(l=>l.split("|"));
function genVp(){const [q,a]=rnd(VP);const verb=q.replace("___",a);return{r:`vp|${q}`,l:X(`Fiil + edat: ${verb}`,`Verb + preposition: ${verb}`),q,right:a,wrong:["auf","für","an","über","bei","vor","von","um","nach","mit","zu","aus","unter"].filter(x=>x!==a),e:X(`${verb} — fiil-edat ikilisini kalıp olarak ezberle.`,`${verb} — learn verb + preposition as a chunk.`)}}
const KC=[["ich|bleibe|heute zu Hause","ich|bin|krank"],["wir|gehen|nicht spazieren","es|regnet|stark"],["er|lernt|jeden Tag Deutsch","er|möchte|in Berlin studieren"],["sie|kauft|ein neues Handy","ihr altes Handy|ist|kaputt"],["ich|nehme|ein Taxi","der Bus|kommt|heute nicht"],["wir|essen|im Restaurant","der Kühlschrank|ist|leer"],["Anna|ist|sehr müde","sie|hat|schlecht geschlafen"],["der Zug|hat|Verspätung","es|gibt|ein technisches Problem"],["ich|spare|jeden Monat Geld","ich|will|nach Japan reisen"],["Tom|trinkt|abends keinen Kaffee","er|kann|sonst nicht schlafen"]];
const KZ=[["ich|gehe|zur Arbeit","ich|bin|krank"],["wir|machen|einen Ausflug","es|regnet|stark"],["er|kauft|das Auto","es|ist|sehr teuer"],["sie|findet|keine Wohnung","sie|sucht|seit Monaten"],["ich|verstehe|den Text nicht","ich|habe|ihn dreimal gelesen"],["Lisa|ist|nicht müde","sie|hat|nur vier Stunden geschlafen"],["wir|gehen|ins Kino","wir|haben|wenig Zeit"],["er|fährt|mit dem Fahrrad","es|ist|sehr kalt"]];
function genKonn(L){
  const k=rnd(L===1?["weil","denn","deshalb"]:["weil","denn","deshalb","obwohl","trotzdem","dass"]),conc=k==="obwohl"||k==="trotzdem";
  const [A,B]=rnd(conc?KZ:KC).map(s=>s.split("|"));const main=x=>`${x[0]} ${x[1]} ${x[2]}`,vend=x=>`${x[0]} ${x[2]} ${x[1]}`,inv=x=>`${x[1]} ${x[0]} ${x[2]}`;
  let right,wrong,q;
  if(k==="dass"){right=`Ich glaube, dass ${vend(B)}.`;wrong=[`Ich glaube, dass ${main(B)}.`,`Ich glaube, dass ${inv(B)}.`,`Ich glaube dass, ${main(B)}.`];q=`"Ich glaube" + "${cap(main(B))}." → dass`}
  else if(k==="weil"||k==="obwohl"){right=`${cap(main(A))}, ${k} ${vend(B)}.`;wrong=[`${cap(main(A))}, ${k} ${main(B)}.`,`${cap(main(A))}, ${k} ${inv(B)}.`,`${cap(vend(A))}, ${k} ${vend(B)}.`]}
  else if(k==="denn"){right=`${cap(main(A))}, denn ${main(B)}.`;wrong=[`${cap(main(A))}, denn ${vend(B)}.`,`${cap(main(A))}, denn ${inv(B)}.`,`${cap(vend(A))}, denn ${main(B)}.`]}
  else{right=`${cap(main(B))}, ${k} ${inv(A)}.`;wrong=[`${cap(main(B))}, ${k} ${main(A)}.`,`${cap(main(B))}, ${k} ${vend(A)}.`,`${cap(vend(B))}, ${k} ${inv(A)}.`]}
  const rule={weil:X("weil yan cümle açar → fiil en sona.","weil opens a subordinate clause → verb at the end."),obwohl:X("obwohl yan cümle → fiil en sona.","obwohl subordinate clause → verb at the end."),dass:X("dass yan cümle → fiil en sona.","dass subordinate clause → verb at the end."),denn:X("denn sırayı değiştirmez → özne + fiil.","denn doesn't change word order → subject + verb."),deshalb:X("deshalb 1. pozisyonda → hemen fiil, sonra özne.","deshalb in position 1 → verb next, then subject."),trotzdem:X("trotzdem 1. pozisyonda → hemen fiil, sonra özne.","trotzdem in position 1 → verb next, then subject.")}[k];
  return{r:`konn|${k}`,l:X(`Bağlaç: ${k}`,`Connector: ${k}`),q:q||`"${k}": ${cap(main(A))}. + ${cap(main(B))}.`,right,wrong,e:rule,long:true};
}
const PSV=[["Der Mechaniker repariert das Auto.","das Auto",0,"repariert"],["Die Firma baut ein neues Büro.","ein neues Büro",0,"gebaut"],["Man trennt den Müll.","der Müll",0,"getrennt"],["Die Lehrerin korrigiert die Tests.","die Tests",1,"korrigiert"],["Der Koch bereitet das Essen vor.","das Essen",0,"vorbereitet"],["Die Stadt renoviert die Schulen.","die Schulen",1,"renoviert"],["Man öffnet die Tür.","die Tür",0,"geöffnet"],["Der Postbote bringt die Pakete.","die Pakete",1,"gebracht"],["Die Polizei kontrolliert den Fahrer.","der Fahrer",0,"kontrolliert"],["Man schreibt den Brief.","der Brief",0,"geschrieben"],["Die Kinder malen die Bilder.","die Bilder",1,"gemalt"],["Der Arzt untersucht den Patienten.","der Patient",0,"untersucht"],["Man spricht hier Deutsch.","Deutsch",0,"gesprochen"],["Die Regierung erhöht die Steuern.","die Steuern",1,"erhöht"]];
function genPassiv(L){
  const t=rnd(L===1?["präs","prät"]:["präs","prät","perf","modal"]),[act,o,pl,p]=rnd(PSV),S=cap(o);
  const F={präs:`${S} ${pl?"werden":"wird"} ${p}.`,prät:`${S} ${pl?"wurden":"wurde"} ${p}.`,perf:`${S} ${pl?"sind":"ist"} ${p} worden.`,modal:`${S} ${pl?"müssen":"muss"} ${p} werden.`};
  const TN={präs:"Präsens",prät:"Präteritum",perf:"Perfekt",modal:"Modalverb"};const right=F[t];
  const wrong=Object.values(F).filter(x=>x!==right).concat([`${S} ${pl?"sind":"ist"} ${p} geworden.`,`${S} ${pl?"haben":"hat"} ${p} worden.`]);
  const rule={präs:"wird/werden + Partizip II",prät:"wurde/wurden + Partizip II",perf:"ist/sind + Partizip II + worden",modal:"muss/müssen + Partizip II + werden"}[t];
  return{r:`passiv|${t}`,l:X(`Passiv · ${TN[t]}`,`Passive · ${TN[t]}`),q:`${act} → Passiv (${TN[t]})`,right,wrong,e:X(`Passiv ${TN[t]}: ${rule}. Perfekt'te geworden değil worden!`,`Passive ${TN[t]}: ${rule}. In the perfect use worden, not geworden!`),long:true};
}
const K2P=[["ich","hätte","wäre","könnte","würde"],["du","hättest","wärst","könntest","würdest"],["er","hätte","wäre","könnte","würde"],["wir","hätten","wären","könnten","würden"],["ihr","hättet","wärt","könntet","würdet"],["sie","hätten","wären","könnten","würden"]];
const K2C=[["h","mehr Zeit"],["h","ein Auto"],["h","mehr Geld"],["s","reich"],["s","nicht so müde"],["s","in Deutschland"],["k","besser Deutsch sprechen"],["k","früher Feierabend machen"]];
const K2R=[["mehr","reisen"],["in Deutschland","arbeiten"],["öfter ins Kino","gehen"],["ein Haus","kaufen"],["mehr Sport","machen"],["meine Familie öfter","besuchen"]];
const IND2={h:["habe","hast","hat","haben","habt","haben"],s:["bin","bist","ist","sind","seid","sind"],k:["kann","kannst","kann","können","könnt","können"]};
const PAST={h:["hatte","hattest","hatte","hatten","hattet","hatten"],s:["war","warst","war","waren","wart","waren"],k:["konnte","konntest","konnte","konnten","konntet","konnten"]};
function genK2(){
  const pi=Math.floor(Math.random()*6),P=K2P[pi],[ct,cr]=rnd(K2C),[rr,ri]=rnd(K2R),cv=P[{h:1,s:2,k:3}[ct]],w=P[4];
  const werd=["werde","wirst","wird","werden","werdet","werden"][pi],wurd=["wurde","wurdest","wurde","wurden","wurdet","wurden"][pi];
  return{r:`k2|${ct}`,l:X(`Konjunktiv II · ${{h:"hätte",s:"wäre",k:"könnte"}[ct]}`,`Subjunctive II · ${{h:"hätte",s:"wäre",k:"könnte"}[ct]}`),q:`Wenn ${P[0]} ${cr} ___, ___ ${P[0]} ${rr} ${ri}.`,right:`${cv} … ${w}`,wrong:[`${IND2[ct][pi]} … ${werd}`,`${PAST[ct][pi]} … ${wurd}`,`${cv} … ${werd}`],
   e:X(`Gerçek dışı koşul: haben→hätte, sein→wäre, können→könnte; diğerleri würde + Infinitiv.`,`Unreal condition: haben→hätte, sein→wäre, können→könnte; others würde + infinitive.`)};
}
const K1=[["Ich bin krank.","sei","ist","wäre","seie",""," krank"],["Ich habe keine Zeit.","habe","hat","hätte","habt",""," keine Zeit"],["Ich komme morgen.","komme","kommt","käme","kommen",""," morgen"],["Ich kann nicht schwimmen.","könne","kann","könnte","könnt"," nicht schwimmen",""],["Ich muss arbeiten.","müsse","muss","müsste","müssen"," arbeiten",""],["Ich weiß es nicht.","wisse","weiß","wüsste","wissen",""," es nicht"],["Ich will Ärztin werden.","wolle","will","wollte","wollen"," Ärztin werden",""],["Ich gehe nach Hause.","gehe","geht","ginge","gehen",""," nach Hause"],["Ich fahre nach Paris.","fahre","fährt","führe","fahren",""," nach Paris"],["Ich spreche drei Sprachen.","spreche","spricht","spräche","sprechen",""," drei Sprachen"],["Ich lese viel.","lese","liest","läse","lesen",""," viel"],["Ich werde umziehen.","werde","wird","würde","werdet"," umziehen",""]];
function genK1(){const [d,k1,ind,k2,bad,pre,post]=rnd(K1),p=rnd(["er","sie"]);const q=`${p==="er"?"Er":"Sie"} sagte: „${d}“ → ${p==="er"?"Er":"Sie"} sagte, ${p}${pre} ___${post}.`;
  return{r:`k1|${k1}`,l:X(`Konjunktiv I · ${k1}`,`Subjunctive I · ${k1}`),q,right:k1,wrong:[ind,k2,bad],e:X(`Dolaylı anlatımda Konjunktiv I: er/sie ${k1} (sein → sei, haben → habe, diğerleri kök + e).`,`Reported speech uses subjunctive I: er/sie ${k1} (sein → sei, haben → habe, others stem + e).`)}}
const KOMP=[["gut","besser","besten"],["viel","mehr","meisten"],["groß","größer","größten"],["alt","älter","ältesten"],["jung","jünger","jüngsten"],["warm","wärmer","wärmsten"],["kalt","kälter","kältesten"],["lang","länger","längsten"],["kurz","kürzer","kürzesten"],["teuer","teurer","teuersten"],["billig","billiger","billigsten"],["schnell","schneller","schnellsten"],["schön","schöner","schönsten"],["hoch","höher","höchsten"],["nah","näher","nächsten"],["interessant","interessanter","interessantesten"],["dunkel","dunkler","dunkelsten"],["klein","kleiner","kleinsten"]];
function genKomp(L){const [b,k,s]=rnd(KOMP),sup=L>=2&&Math.random()<.5;const right=sup?"am "+s:k;
  const wrong=sup?["am "+b+"sten","am "+b+"esten","am "+k+"sten",k].filter(x=>x!==right):[b+"er","mehr "+b,k+"er","am "+s].filter(x=>x!==right);
  return{r:`komp|${sup?"sup":"komp"}`,l:X(`${sup?"Superlativ":"Komparativ"} · ${b}`,`${sup?"Superlative":"Comparative"} · ${b}`),q:sup?`Von allen Angeboten ist dieses am ___. (${b})`.replace("am ___","___"):`Das ist ___ als ich dachte. (${b})`,right,wrong:[...new Set(wrong)],
   e:X(`${b} → ${k} → am ${s}. Kısa sıfatlarda çoğu zaman umlaut (a→ä, o→ö, u→ü); gut/viel/hoch/nah düzensiz.`,`${b} → ${k} → am ${s}. Short adjectives often add an umlaut; gut/viel/hoch/nah are irregular.`)}}
const TV=[["ich","stehe","auf","jeden Tag um sechs Uhr","muss"],["wir","kaufen","ein","am Samstag im Supermarkt","müssen"],["er","ruft","an","seine Mutter heute Abend","muss"],["der Zug","fährt","ab","um 14 Uhr","muss"],["sie","räumt","auf","ihr Zimmer","muss"],["ich","sehe","fern","am Abend selten","kann"],["der Film","fängt","an","um acht Uhr","soll"],["wir","laden","ein","unsere Nachbarn","wollen"],["ich","bringe","mit","einen Kuchen","kann"],["du","machst","zu","das Fenster","musst"]];
const INF={stehe:"stehen",kaufen:"kaufen",ruft:"rufen",fährt:"fahren",räumt:"räumen",sehe:"sehen",fängt:"fangen",laden:"laden",bringe:"bringen",machst:"machen"};
function genTrenn(L){const [s,v,p,r,m]=rnd(TV),mode=rnd(L===1?["pres"]:["pres","modal","dass"]);let right,wrong;const S=cap(s),inf=p+INF[v];
  if(mode==="pres"){right=`${S} ${v} ${r} ${p}.`;wrong=[`${S} ${p}${v} ${r}.`,`${S} ${v} ${p} ${r}.`,`${S} ${r} ${v} ${p}.`]}
  else if(mode==="modal"){right=`${S} ${m} ${r} ${inf}.`;wrong=[`${S} ${m} ${inf} ${r}.`,`${S} ${m} ${r} ${p} ${INF[v]}.`,`${S} ${m} ${p} ${r} ${INF[v]}.`]}
  else{right=`Es ist wichtig, dass ${s} ${r} ${p}${v}.`;wrong=[`Es ist wichtig, dass ${s} ${v} ${r} ${p}.`,`Es ist wichtig, dass ${s} ${r} ${v} ${p}.`,`Es ist wichtig, dass ${s} ${p}${v} ${r}.`]}
  return{r:`trenn|${mode}`,l:X(`Ayrılabilir fiil · ${mode==="pres"?"ana cümle":mode==="modal"?"modal fiil ile":"yan cümle"}`,`Separable verb · ${mode==="pres"?"main clause":mode==="modal"?"with modal":"subordinate clause"}`),q:`Welcher Satz ist richtig? (${inf}${mode==="modal"?" + "+m:mode==="dass"?", dass …":""})`,right,wrong,long:true,
   e:X("Ana cümlede ön ek en sona gider (Ich stehe … auf); modal fiilde ve yan cümlede bitişik yazılır (aufstehen / … aufstehe).","In main clauses the prefix goes to the end (Ich stehe … auf); with modals and in subordinate clauses it stays attached.")}}
function genPlural(){const N=rnd(NN),right="die "+N.p;const cand=[N.n+"e",N.n+"en",N.n+"n",N.n+"s",N.n+"er",N.n].map(x=>"die "+x).filter(x=>x!==right);
  return{r:`plural|${N.g}|${N.n}`,l:X(`Çoğul: ${DEF[N.g][0]} ${N.n}`,`Plural: ${DEF[N.g][0]} ${N.n}`),q:`${DEF[N.g][0]} ${N.n} → ___`,right,wrong:[...new Set(cand)],e:X(`${DEF[N.g][0]} ${N.n} → die ${N.p}. Dişillerin çoğu -(e)n, erillerin çoğu -e (sık umlaut), nötr tek heceliler -er, yabancı kelimeler -s.`,`${DEF[N.g][0]} ${N.n} → die ${N.p}. Most feminines -(e)n, many masculines -e (often umlaut), short neuters -er, loanwords -s.`)}}

const pack={
 code:"de",name:"Deutsch",flag:"🇩🇪",tts:"de-DE",rec:"de-DE",hasArticles:true,levels:["B1","B2"],
 topics:{adj:X("Sıfat çekimi","Adjective endings"),rel:X("İlgi zamirleri","Relative pronouns"),perf:X("Perfekt","Perfect tense"),praes:X("Fiil çekimi (Präsens)","Present tense"),wp:X("Wechselpräpositionen","Two-way prepositions"),vp:X("Fiil + edat","Verb + preposition"),konn:X("Bağlaç ve cümle sırası","Connectors & word order"),trenn:X("Ayrılabilir fiiller","Separable verbs"),passiv:X("Passiv","Passive"),k2:X("Konjunktiv II","Subjunctive II"),k1:X("Konjunktiv I","Subjunctive I"),komp:X("Karşılaştırma","Comparison"),plural:X("Çoğul","Plural"),gram:X("Karışık gramer","Mixed grammar"),art:X("Artikel","Articles"),word:X("Kelime anlamı","Word meaning")},
 gens:{adj:genAdj,rel:genRel,perf:genPerf,praes:genPraes,wp:genWp,vp:genVp,konn:genKonn,trenn:genTrenn,passiv:genPassiv,k2:genK2,k1:genK1,komp:genKomp,plural:genPlural},
 V,G,CS,TR,R,L,W,S,RM,nouns:NN.map(N=>({a:DEF[N.g][0],w:N.n})),
 dict:CS.map(x=>x.t).concat(["Der Zug nach München fährt heute von Gleis drei.","Wir treffen uns morgen um halb acht vor dem Kino.","Könnten Sie das bitte noch einmal wiederholen?","Meine Wohnung liegt im dritten Stock und hat einen Balkon.","Am Wochenende besuche ich meine Großeltern auf dem Land."]),
 writeConf:{formalHi:/Sehr geehrte/,formalBye:/Mit freundlichen Grüßen|Freundliche Grüße/,infHi:/^(Liebe|Lieber|Hallo|Hi)\b/m,infBye:/(Viele|Liebe|Herzliche|Beste) Grüße|Bis bald/,formalBad:/\b(du|dich|dir|dein\w*)\b/,infBad:/[a-zäöüß,]\s+(Sie|Ihnen|Ihre?[nms]?)\b/,conn:["weil","dass","deshalb","deswegen","trotzdem","obwohl","außerdem","wenn","damit","denn","aber","sondern","zwar","einerseits","andererseits","darüber hinaus","zudem","je","desto","nachdem","bevor","während","daher","jedoch","allerdings","zum beispiel","schließlich","zunächst","folglich"],sub:/[^,.!?;:\s]\s+(dass|weil|obwohl|damit|nachdem|bevor)\b/g,verbEnd:/\b(weil|dass|obwohl|wenn|damit)\s+(\S+)\s+(ist|sind|bin|habe|hat|haben|kann|kannst|muss|möchte|will|war|wird|werde)\b/,start:"Ich"},
 exam:{name:"Goethe / telc",min:60},
 formats:{head:["","Goethe B1","Goethe B2","telc B1","telc B2"],rows:[[X("Okuma","Reading"),"65 min · 5 Teile","65 min · 5 Teile","90 min (+ Sprachbausteine)","90 min (+ Sprachbausteine)"],[X("Dinleme","Listening"),"~40 min · 4 Teile","~40 min · 4 Teile","~30 min","~20 min"],[X("Yazma","Writing"),"60 min · 3 Aufgaben","75 min · 2 Aufgaben","30 min · Brief","30 min · Brief"],[X("Konuşma","Speaking"),"~15 min (Paar)","~15 min (Paar)","~15 min + 20 Vorb.","~15 min + 20 Vorb."],[X("Geçme","Pass"),"60/100 je Modul","60/100 je Modul","60% schriftl. + mündl.","60% schriftl. + mündl."]],note:X("Goethe modülerdir; telc'de yazılı ve sözlü ayrı ayrı %60. Kayıttan önce resmî sayfadan kontrol et.","Goethe is modular; telc requires 60% in written and oral parts separately. Check the official site before registering.")},
 tactics:[[X("Okuma","Reading"),X("Önce soruları oku · Cevap metinde eş anlamlıyla geçer · Bir soruda 2 dk'dan fazla kalma · \"nur, immer, nie\" çoğu zaman yanlış şık · Son 5 dk cevap kâğıdı","Read the questions first · Answers use synonyms · Max 2 min per question · \"nur, immer, nie\" often signal a wrong option · Keep 5 min for the answer sheet")],[X("Dinleme","Listening"),X("Önceden soruların altını çiz · İlk söylenen çoğu zaman tuzak · \"aber, doch\" sonrası asıl bilgi · Boş bırakma","Underline key words beforehand · The first thing said is often a trap · Key info comes after \"aber, doch\" · Never leave blanks")],[X("Yazma","Writing"),X("Her içerik noktası 2–3 cümle · Hitap → giriş → noktalar → kapanış · du/Sie karıştırma · Son 5 dk: fiil yeri, büyük harf","2–3 sentences per content point · Greeting → intro → points → closing · Don't mix du/Sie · Last 5 min: verb position, capitals")],[X("Konuşma","Speaking"),X("Hazırlıkta anahtar kelime yaz · Monolog yapma, soru sor · Yapıyı başta söyle · Hatanı düzelt: \"Ich meine …\"","Note key words while preparing · Interact, ask questions · Announce your structure · Self-correct: \"Ich meine …\"")]],
 resources:[["Goethe Übungsmaterialien","https://www.goethe.de/de/spr/prf/ueb.html"],["telc Übungstests","https://www.telc.net"],["DW Learn German","https://learngerman.dw.com"],["YouTube: Deutsch mit Marija, Easy German, lingoni GERMAN",""],["Podcast: Easy German, Slow German, Langsam gesprochene Nachrichten",""]],
 plan:{weeks:20,start:"2026-11-30",exam:[10,20],topicsByWeek:[["perf","praes"],["konn","rel"],["rel","adj"],["passiv","k2"],["vp","wp"],["trenn","konn"],["konn","komp"],["adj","plural"],[],[],["passiv","konn"],["k2","adj"],["gram","adj"],["k1","rel"],["konn","komp"],["vp","gram"],["gram","k2"],["gram","passiv"],[],[]]}
};
window.PACKS=window.PACKS||{};window.PACKS.de=pack;
})();
