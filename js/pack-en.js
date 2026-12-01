/* İngilizce paketi: içerik + soru üreticileri */
(function(){
const X=(tr,en)=>({tr,en});
const {rnd,cap}=window.U;

const V=`–|achieve|–|başarmak|to succeed in doing something|B1
–|afford|–|parası yetmek|to have enough money for|B1
–|apply for|–|başvurmak|to formally ask for a job, visa etc.|B1
–|arrange|–|ayarlamak, düzenlemek|to plan or organise|B1
–|avoid|–|kaçınmak|to stay away from|B1
–|borrow|–|ödünç almak|to take something you will give back|B1
–|complain|–|şikâyet etmek|to say you are unhappy about something|B1
–|deal with|–|ilgilenmek, halletmek|to handle a problem|B1
–|deliver|–|teslim etmek|to bring goods to a place|B1
–|encourage|–|cesaretlendirmek|to give someone confidence|B1
–|expect|–|beklemek (ummak)|to think something will happen|B1
–|improve|–|geliştirmek|to make better|B1
–|look forward to|–|dört gözle beklemek|to be happy about a future event|B1
–|manage|–|başarmak; yönetmek|to succeed in doing; to run|B1
–|persuade|–|ikna etmek|to make someone agree|B1
–|recommend|–|tavsiye etmek|to suggest as good|B1
–|refund|–|parayı iade etmek|to give money back|B1
–|reliable|–|güvenilir|can be trusted|B1
–|crowded|–|kalabalık|full of people|B1
–|convenient|–|elverişli, uygun|easy, suitable|B1
–|exhausted|–|bitkin|extremely tired|B1
–|annoying|–|sinir bozucu|making you a bit angry|B1
–|available|–|müsait, mevcut|free, can be used|B1
–|affordable|–|uygun fiyatlı|not expensive|B1
–|appointment|–|randevu|an arranged meeting time|B1
–|advertisement|–|reklam, ilan|a notice to sell something|B1
–|accommodation|–|konaklama|a place to stay|B1
–|delay|–|gecikme|when something is late|B1
–|discount|–|indirim|a lower price|B1
–|employee|–|çalışan|a person who works for a company|B1
–|equipment|–|ekipman|tools or machines needed|B1
–|experience|–|deneyim|knowledge from doing something|B1
–|knowledge|–|bilgi|what you know|B1
–|neighbourhood|–|semt, mahalle|the area around your home|B1
–|opportunity|–|fırsat|a good chance|B1
–|receipt|–|makbuz, fiş|paper proving payment|B1
–|salary|–|maaş|money earned per month/year|B1
–|skill|–|beceri|an ability to do something well|B1
–|traffic jam|–|trafik sıkışıklığı|a line of cars that can't move|B1
–|journey|–|yolculuk|travel from one place to another|B1
–|household chores|–|ev işleri|cleaning, cooking, washing etc.|B1
–|volunteer|–|gönüllü|someone who works without pay|B1
–|challenge|–|zorluk|something difficult to do|B2
–|consequence|–|sonuç|a result, often bad|B2
–|contribute|–|katkıda bulunmak|to give or add to something|B2
–|controversial|–|tartışmalı|causing disagreement|B2
–|decline|–|azalmak; reddetmek|to decrease; to refuse|B2
–|demand|–|talep|the need or wish for something|B2
–|enhance|–|artırmak, iyileştirmek|to improve the quality of|B2
–|ensure|–|sağlamak, garanti etmek|to make certain|B2
–|essential|–|temel, gerekli|absolutely necessary|B2
–|evidence|–|kanıt|facts that show something is true|B2
–|financial|–|mali|relating to money|B2
–|flexible|–|esnek|able to change easily|B2
–|issue|–|sorun, mesele|an important topic or problem|B2
–|maintain|–|sürdürmek|to keep in good condition|B2
–|meanwhile|–|bu arada|at the same time|B2
–|nevertheless|–|yine de|despite that|B2
–|obvious|–|açık, belli|easy to see or understand|B2
–|outcome|–|sonuç|the final result|B2
–|overcome|–|üstesinden gelmek|to succeed in dealing with|B2
–|prejudice|–|ön yargı|an unfair opinion|B2
–|reduce|–|azaltmak|to make smaller|B2
–|reluctant|–|isteksiz|not wanting to do something|B2
–|require|–|gerektirmek|to need|B2
–|significant|–|önemli|important or large|B2
–|sustainable|–|sürdürülebilir|can continue without harm|B2
–|thorough|–|titiz, kapsamlı|careful and complete|B2
–|trend|–|eğilim|a general direction of change|B2
–|widespread|–|yaygın|existing in many places|B2
–|workload|–|iş yükü|the amount of work to do|B2
–|commute|–|işe gidip gelmek|to travel to work every day|B2
–|benefit|–|fayda|an advantage|B2
–|drawback|–|dezavantaj|a disadvantage|B2
–|feasible|–|uygulanabilir|possible to do|B2
–|tackle|–|ele almak|to deal with a problem|B2
–|emphasise|–|vurgulamak|to show something is important|B2
–|whereas|–|oysa, -iken|while, in contrast|B2`.split("\n").map(l=>{const[a,w,p,tr,en,lv]=l.split("|");return{a,w,p,m:{tr,en},lv}});

const G=[
["She has lived here ___ 2015.",["since","for","from","during"],X("Bir başlangıç noktası → since.","A starting point → since."),"B1"],
["I've known him ___ ten years.",["for","since","ago","during"],X("Bir süre → for.","A period of time → for."),"B1"],
["If I ___ you, I would accept the offer.",["were","am","will be","have been"],X("2. tip koşul: If I were …","Second conditional: If I were …"),"B1"],
["He's used to ___ early.",["getting up","get up","got up","be getting up"],X("be used to + -ing.","be used to + -ing."),"B1"],
["I ___ to the cinema last night.",["went","have gone","go","was going"],X("Geçmişte belirli zaman (last night) → past simple.","Finished past time (last night) → past simple."),"B1"],
["There isn't ___ milk left.",["much","many","a few","few"],X("Sayılamayan → much.","Uncountable → much."),"B1"],
["She's the woman ___ car was stolen.",["whose","who","which","that"],X("İyelik → whose.","Possession → whose."),"B1"],
["You ___ smoke here. It's forbidden.",["mustn't","don't have to","needn't","shouldn't to"],X("Yasak → mustn't.","Prohibition → mustn't."),"B1"],
["I'm looking forward ___ you.",["to seeing","to see","seeing","see"],X("look forward to + -ing.","look forward to + -ing."),"B1"],
["This is ___ film I've ever seen.",["the best","the better","best","better"],X("ever ile superlative: the best.","Superlative with ever: the best."),"B1"],
["By the time we arrived, the film ___.",["had started","started","has started","was starting"],X("Geçmişteki bir andan önce → past perfect.","Before a past moment → past perfect."),"B2"],
["I wish I ___ more time yesterday.",["had had","had","have had","would have"],X("Geçmiş pişmanlık: wish + past perfect.","Past regret: wish + past perfect."),"B2"],
["___ the rain, we went for a walk.",["Despite","Although","However","Even"],X("Despite + isim; although + cümle.","Despite + noun; although + clause."),"B2"],
["Not only ___ late, but he also forgot the tickets.",["was he","he was","he is","did he be"],X("Not only başta → devrik yapı.","Not only at the start → inversion."),"B2"],
["It's high time we ___ home.",["went","go","will go","have gone"],X("It's (high) time + past simple.","It's (high) time + past simple."),"B2"],
["She suggested ___ a taxi.",["taking","to take","take","took"],X("suggest + -ing.","suggest + -ing."),"B2"],
["The report needs ___ by Friday.",["to be finished","finishing to","be finished","to finish"],X("need + to be + V3 (pasif).","need + to be + past participle (passive)."),"B2"],
["Hardly ___ arrived when it started raining.",["had we","we had","did we","we did"],X("Hardly … when: devrik yapı.","Hardly … when: inversion."),"B2"],
["He denied ___ the money.",["taking","to take","take","to have take"],X("deny + -ing.","deny + -ing."),"B2"],
["I'd rather you ___ tell anyone.",["didn't","don't","won't","not"],X("would rather + özne + past simple.","would rather + subject + past simple."),"B2"],
["You'd better ___ a doctor.",["see","to see","seeing","saw"],X("had better + yalın fiil.","had better + base form."),"B1"],
["How long ___ English?",["have you been learning","are you learning","do you learn","did you learn"],X("Süren eylem + how long → present perfect continuous.","Ongoing action + how long → present perfect continuous."),"B2"]
].map(([q,o,e,lv],i)=>({q,o,e,lv,id:i}));

const CS=[
["I have been learning English for three years.",X("Üç yıldır İngilizce öğreniyorum.","—"),"B1"],
["Could you tell me where the station is?",X("İstasyonun nerede olduğunu söyler misiniz?","—"),"B1"],
["If it rains tomorrow, we will stay at home.",X("Yarın yağmur yağarsa evde kalacağız.","—"),"B1"],
["The book that I bought yesterday is very interesting.",X("Dün aldığım kitap çok ilginç.","—"),"B1"],
["She didn't come because she was ill.",X("Hasta olduğu için gelmedi.","—"),"B1"],
["We are going to visit our grandparents next weekend.",X("Gelecek hafta sonu büyükanne ve büyükbabamızı ziyaret edeceğiz.","—"),"B1"],
["If I had known about the problem, I would have helped you.",X("Sorunu bilseydim sana yardım ederdim.","—"),"B2"],
["The new hospital will be opened by the mayor next month.",X("Yeni hastane gelecek ay belediye başkanı tarafından açılacak.","—"),"B2"],
["Despite the bad weather, the concert was a great success.",X("Kötü havaya rağmen konser büyük başarıydı.","—"),"B2"],
["She told me that she had already finished the project.",X("Bana projeyi çoktan bitirdiğini söyledi.","—"),"B2"],
["The more you practise, the more confident you become.",X("Ne kadar çok pratik yaparsan o kadar özgüvenli olursun.","—"),"B2"]
].map(([t,m,lv])=>({t,m,lv}));

const TR=[
[X("Bu konuda farklı düşünüyorum.","—"),"I see it differently. / I don't agree with that."],
[X("Randevumu ertelemek istiyorum.","—"),"I would like to postpone my appointment."],
[X("Zamanım olsaydı sana yardım ederdim.","—"),"If I had time, I would help you."],
[X("Bu ürün hakkında şikâyette bulunmak istiyorum.","—"),"I would like to complain about this product."],
[X("Toplantı iptal edildi.","—"),"The meeting was cancelled."],
[X("Bana haber verirseniz minnettar olurum.","—"),"I would be grateful if you could let me know."],
[X("Uzun süredir yazmadığım için özür dilerim.","—"),"Sorry I haven't been in touch for so long."],
[X("Bence hükümet toplu taşımaya daha fazla yatırım yapmalı.","—"),"In my opinion, the government should invest more in public transport."],
[X("Tren geciktiği için işe zamanında gelemedim.","—"),"I couldn't get to work on time because the train was delayed."],
[X("İki yıldır bu şirkette çalışıyorum.","—"),"I have been working for this company for two years."]
];

const R=[
{t:"B1 · Email: A new flat",lv:"B1",kind:"rf",x:`Hi Tom,

Guess what? I've finally moved into my new flat! It's on the fourth floor, so I have a great view of the park, but there's no lift, which is a bit annoying when I carry shopping bags.

The flat is smaller than my old one, but it's much closer to my office. Now I can walk to work in ten minutes instead of taking the bus for forty minutes. The rent is a little higher, but I save money on transport.

My neighbours seem friendly. The woman next door brought me a cake on my first day! I'm planning a small party next Saturday. Would you like to come? Let me know by Thursday.

Best wishes,
Emma`,q:[["Emma's flat has a lift.",0],["Her new flat is bigger than her old one.",0],["She now walks to work.",1],["The rent is lower than before.",0],["She wants Tom to reply by Thursday.",1]]},
{t:"B1 · Notice: Sports centre",lv:"B1",kind:"mc",x:`RIVERSIDE SPORTS CENTRE – NEW OPENING HOURS
From 1 March the centre will open at 6 a.m. on weekdays (previously 7 a.m.). Weekend hours stay the same: 8 a.m. – 8 p.m.
The swimming pool will be closed for repairs from 10 to 24 March. During this time, members can use the pool at Hillside Leisure Centre free of charge – just show your membership card.
New: Yoga classes every Wednesday at 7 p.m. Places are limited, so please book at reception.`,q:[["What changes on weekdays?",["The centre opens earlier.","The centre closes later.","The centre is closed."],0],["What can members do while the pool is closed?",["get a refund","swim at another centre for free","use the gym for free"],1],["How do you get a place in the yoga class?",["just come on Wednesday","book online","book at reception"],2]]},
{t:"B2 · Article: The rise of remote work",lv:"B2",kind:"mc",x:`When offices closed during the pandemic, many experts predicted that remote work would be a temporary solution. Instead, it has reshaped the way millions of people think about their jobs.

Supporters point to the time saved by not commuting, which can easily add up to several hours a week. Many employees also report fewer interruptions and better concentration at home. For companies, offering remote options has become an important way to attract talented staff.

However, critics argue that something valuable is lost when colleagues rarely meet. Junior employees in particular may struggle to learn from more experienced team members, and the boundary between work and private life can become blurred.

As a result, many organisations have adopted a hybrid model, asking staff to come in two or three days a week. Whether this compromise will satisfy everyone remains to be seen.`,q:[["What did experts originally expect?",["Remote work would only be temporary.","Remote work would replace offices.","Offices would never close."],0],["Why do companies offer remote work?",["to save on salaries","to attract talented people","to reduce meetings"],1],["Who might find remote work hardest?",["managers","junior employees","part-time staff"],1],["What is the writer's attitude at the end?",["certain the hybrid model works","undecided","strongly against remote work"],1]]}
];

const L=[
{t:"B1 · Station announcement",lv:"B1",lines:["Attention please. The ten fifteen train to Manchester will now depart from platform six instead of platform two. This train is running approximately fifteen minutes late due to a signal problem. Passengers for Leeds should change at York. We apologise for any inconvenience."],q:[["Which platform does the train leave from now?",["platform 2","platform 6","platform 10"],1],["Why is the train late?",["bad weather","a signal problem","staff shortage"],1],["Where should passengers for Leeds change?",["Manchester","York","Leeds"],1]]},
{t:"B1 · Phone message",lv:"B1",lines:["Hi Sarah, it's Mike. I'm calling about Saturday. I'm afraid I can't make it to the cinema at seven because I have to work late. Could we go to the nine o'clock show instead? If that's too late for you, maybe we could meet for lunch on Sunday. Call me back when you get this. Bye!"],q:[["Why can't Mike go at seven?",["He is ill.","He has to work late.","He has no ticket."],1],["What does he suggest first?",["the nine o'clock show","lunch on Saturday","a different film"],0],["What is his second suggestion?",["dinner on Friday","lunch on Sunday","coffee on Monday"],1]]},
{t:"B2 · Radio interview: Sleep",lv:"B2",lines:["Today we're talking about sleep with Dr Helen Ward. Dr Ward, why do so many people sleep badly?","One major reason is the use of screens in the evening. The light from phones and tablets tells our brain it's still daytime, so we find it harder to fall asleep.","So should we ban phones from the bedroom?","Ideally, yes. But I'd say the most important thing is a regular routine. Going to bed and getting up at the same time every day, even at weekends, makes a huge difference."],q:[["What is one major reason for poor sleep?",["drinking coffee","screens in the evening","noisy neighbours"],1],["What does the light from phones do?",["makes us hungry","tells the brain it's daytime","damages our eyes"],1],["What does Dr Ward consider most important?",["a regular routine","sleeping longer at weekends","taking sleeping pills"],0]]}
];

const W=[
{t:"B1 · Informal email",ex:"Cambridge B1 Preliminary – Writing Part 1",kind:"inf",min:20,words:100,task:"Your English friend Alex wrote: \"I'm coming to your city next month! What's the best time to visit? Where should I stay? What can we do together?\" Write an email to Alex.",pts:["Say when is the best time to visit and why","Recommend where to stay","Suggest things to do together"],model:`Hi Alex,

That's great news! I can't wait to see you.

The best time to come is in May, because the weather is warm but not too hot, and there aren't as many tourists as in summer.

I'd recommend staying in the old town. There are some lovely small hotels there, and you can walk to most of the sights.

We could go on a boat trip on the river and try some local food at the market. If you like, we can also go hiking in the mountains at the weekend.

Let me know your dates!

Best wishes,
Deniz`},
{t:"B1 · Story",ex:"Cambridge B1 Preliminary – Writing Part 2",kind:"forum",min:25,words:100,task:"Write a story that begins with this sentence: \"When I opened the door, I couldn't believe my eyes.\"",pts:["Clear beginning, middle and end","Past tenses used correctly","Some interesting vocabulary"],model:`When I opened the door, I couldn't believe my eyes. All my friends were standing in my living room, holding balloons and shouting "Happy birthday!"

I had completely forgotten about my own birthday because I had been so busy with exams. My best friend had secretly borrowed my spare key and organised everything.

We spent the evening eating pizza, dancing and laughing. At midnight, my sister brought out a huge chocolate cake she had baked herself.

It was the best surprise I have ever had, and I will never forget it.`},
{t:"B2 · Formal complaint",ex:"Cambridge B2 First – Writing Part 2 (letter)",kind:"formal",min:40,words:180,task:"You recently stayed at a hotel that did not match its online description. Write a letter to the manager.",pts:["Reason for writing","What was wrong (two problems)","How it affected your stay","What you expect the hotel to do"],model:`Dear Sir or Madam,

I am writing to complain about my stay at your hotel from 12 to 15 June.

According to your website, all rooms have a sea view and the hotel offers a free airport shuttle. Unfortunately, neither was true. My room overlooked a car park, and when I asked about the shuttle, I was told it had been cancelled months ago.

As a result, I had to pay for an expensive taxi, and I was unable to enjoy the relaxing holiday I had planned. The noise from the car park also made it difficult to sleep.

I would therefore be grateful if you could refund the cost of the taxi and offer me partial compensation for the room. I look forward to hearing from you.

Yours faithfully,
Deniz Kaya`},
{t:"B2 · Opinion essay",ex:"Cambridge B2 First – Writing Part 1 (essay)",kind:"forum",min:40,words:180,task:"\"Students should be allowed to use their phones in class.\" Do you agree? Write about: 1. learning 2. concentration 3. your own idea.",pts:["Introduction stating the topic","Learning","Concentration","Your own idea + conclusion"],model:`Smartphones have become part of almost every student's life, so it is not surprising that many people wonder whether they should be allowed in class.

On the one hand, phones can be useful learning tools. Students can quickly look up information, use dictionary apps or take part in online quizzes, which can make lessons more interactive.

On the other hand, phones can be a major distraction. Notifications and social media make it difficult to concentrate, and some students may use them to cheat in tests.

In my view, a sensible compromise would be to allow phones only for specific tasks set by the teacher. For the rest of the lesson, they could be kept in a box.

To sum up, phones can support learning, but only if clear rules are in place.`}
];

const S=[
{t:"B1 · Interview",prep:0,talk:120,info:X("Kendin hakkında kısa sorulara cevap ver: iş/okul, hobiler, gelecek planları.","Answer short questions about yourself: work/study, hobbies, plans."),rm:0,topics:["Talk about your daily routine.","Describe your hometown.","What do you like doing in your free time?","Tell me about your best friend."],qs:["Where do you live?","What do you do in your free time?","What did you do last weekend?","What are your plans for next year?","Do you prefer the city or the countryside? Why?"]},
{t:"B2 · Long turn (photos)",prep:60,talk:60,info:X("1 dakikada iki fotoğrafı karşılaştır ve soruya cevap ver.","Compare two photos for one minute and answer the question."),rm:1,topics:["Compare: people working in an office / people working from home. Which way of working is more productive?","Compare: a family cooking together / a family eating fast food. Why do people choose these options?","Compare: travelling by train / travelling by plane. What are the advantages of each?"],qs:["Which photo do you prefer and why?","Have you ever been in a situation like this?","What do you think the people are feeling?"]},
{t:"B2 · Discussion",prep:0,talk:240,info:X("Partnerinle tartış: görüş belirt, gerekçelendir, katıl/katılma, karar ver.","Discuss with your partner: give opinions, justify, agree/disagree, decide."),rm:2,topics:["Should university education be free for everyone?","Is social media doing more harm than good?","Should cars be banned from city centres?","Is it better to work for a big company or a small one?"],qs:["What do you think about that?","Don't you think that's a bit expensive?","Can you give me an example?","Shall we decide which idea is best?"]}
];

const RM=[
{h:X("Konuşma: görüş","Speaking: opinions"),l:[["In my opinion, …","Bence …","Giving an opinion"],["I'm not so sure about that.","Bundan pek emin değilim.","Polite disagreement"],["That's a good point, but …","İyi bir nokta, ama …","Partial agreement"],["What do you think?","Sen ne düşünüyorsun?","Inviting your partner"],["Shall we decide on …?","… konusunda karar verelim mi?","Moving to a decision"],["Let me think for a moment.","Bir saniye düşüneyim.","Gaining time"]]},
{h:X("Fotoğraf karşılaştırma","Comparing photos"),l:[["Both photos show …","İki fotoğraf da … gösteriyor.","Similarity"],["In the first picture …, whereas in the second …","İlk resimde …, ikincisinde ise …","Contrast"],["It looks as if …","… gibi görünüyor.","Speculating"],["They might be feeling …","… hissediyor olabilirler.","Speculating about feelings"],["I'd prefer … because …","… tercih ederim çünkü …","Preference"]]},
{h:X("Tartışma","Discussion"),l:[["I see what you mean, but …","Ne demek istediğini anlıyorum, ama …","Disagreeing politely"],["I couldn't agree more.","Kesinlikle katılıyorum.","Strong agreement"],["On the other hand, …","Öte yandan …","Other side"],["What about …?","… peki?","Suggesting"],["So, we both think that …","Yani ikimiz de … düşünüyoruz.","Summarising"]]},
{h:X("Samimi e-posta","Informal email"),l:[["Hi …, / Dear …,","Merhaba …","Opening"],["Thanks for your email.","E-postan için teşekkürler.","Thanking"],["Sorry I haven't written for ages.","Uzun zamandır yazamadığım için üzgünüm.","Apologising"],["Why don't we …?","Neden … yapmıyoruz?","Suggesting"],["Can't wait to see you!","Seni görmek için sabırsızlanıyorum!","Closing"],["Best wishes, / Love,","Sevgiler","Sign-off"]]},
{h:X("Resmî mektup","Formal letter"),l:[["Dear Sir or Madam,","Sayın yetkili,","Opening (name unknown)"],["I am writing to complain about …","… hakkında şikâyet etmek için yazıyorum.","Purpose"],["I would be grateful if you could …","… yapabilirseniz minnettar olurum.","Polite request"],["I look forward to hearing from you.","Cevabınızı bekliyorum.","Closing"],["Yours faithfully, / Yours sincerely,","Saygılarımla","Sign-off (faithfully = name unknown)"]]},
{h:X("Görüş yazısı","Opinion essay"),l:[["It is often argued that …","Sık sık … olduğu iddia edilir.","Introduction"],["On the one hand, … On the other hand, …","Bir yandan … öte yandan …","Balancing"],["Furthermore, / Moreover, …","Ayrıca …","Adding"],["However, …","Ancak …","Contrast"],["To sum up, / In conclusion, …","Özetle …","Conclusion"]]}
];

/* --- üreticiler --- */
const IRR=`go|went|gone|home early
write|wrote|written|three emails
see|saw|seen|that film
take|took|taken|a lot of photos
buy|bought|bought|a new laptop
eat|ate|eaten|sushi
drink|drank|drunk|too much coffee
speak|spoke|spoken|to the manager
break|broke|broken|my phone
forget|forgot|forgotten|my keys
give|gave|given|her a present
begin|began|begun|a new course
choose|chose|chosen|a new job
drive|drove|driven|to work
find|found|found|a cheap flat
teach|taught|taught|English
think|thought|thought|about it
bring|brought|brought|some food
catch|caught|caught|the bus
lose|lost|lost|my wallet
meet|met|met|an old friend
pay|paid|paid|the bill
send|sent|sent|a message
leave|left|left|the office
spend|spent|spent|all my money
build|built|built|a house
feel|felt|felt|much better
fly|flew|flown|to Paris
grow|grew|grown|vegetables
read|read|read|the whole book
ride|rode|ridden|a horse
sell|sold|sold|my old car
swim|swam|swum|in the lake
wear|wore|worn|a suit
win|won|won|the match`.split("\n").map(l=>{const[b,p,pp,c]=l.split("|");return{b,p,pp,c}});
function genIrr(L){const v=rnd(IRR),pp=L>=2&&Math.random()<.5,S=rnd(["I","We","They","She"]);const right=pp?v.pp:v.p;
  const q=pp?`${S} ${S==="She"?"has":"have"} already ___ ${v.c}. (${v.b})`:`Yesterday ${S==="I"?"I":S.toLowerCase()} ___ ${v.c}. (${v.b})`.replace("Yesterday i","Yesterday I");
  const wrong=[...new Set([v.b+"ed",v.b.replace(/e$/,"")+"ed",pp?v.p:v.pp,v.b,v.b+"s"].filter(x=>x!==right))];
  return{r:`irr|${pp?"pp":"past"}|${v.b}`,l:X(`Düzensiz fiil · ${v.b}`,`Irregular verb · ${v.b}`),q:q.charAt(0).toUpperCase()+q.slice(1),right,wrong,e:X(`${v.b} – ${v.p} – ${v.pp}. ${pp?"have/has + 3. hal (past participle).":"Geçmiş zaman → 2. hal (past simple)."}`,`${v.b} – ${v.p} – ${v.pp}. ${pp?"have/has + past participle.":"Past time → past simple."}`)}}
const RV=[["work","works","working","worked","at a bank"],["live","lives","living","lived","in London"],["study","studies","studying","studied","medicine"],["play","plays","playing","played","tennis"],["learn","learns","learning","learned","German"],["teach","teaches","teaching","taught","maths"]];
const SUBJ=[["I",0],["you",0],["she",1],["we",0],["they",0],["my brother",1]];
function genTense(L){
  const [b,s3,ing,past,c]=rnd(RV),[S,third]=rnd(SUBJ),be=S==="I"?"am":third?"is":"are",wasw=S==="I"||third?"was":"were",have=third?"has":"have";
  const F={ps:third?s3:b,pc:`${be} ${ing}`,past:past,pp:`${have} ${b==="teach"?"taught":past}`,pastc:`${wasw} ${ing}`,fut:`will ${b}`,ppc:`${have} been ${ing}`,futp:`will have ${b==="teach"?"taught":past}`};
  const T=L===1?["ps","pc","past","pp","pastc","fut"]:["ps","pc","past","pp","pastc","fut","ppc","futp"],t=rnd(T);
  const Q={ps:`${cap(S)} usually ___ ${c}. (${b})`,pc:`Look! ${cap(S)} ___ ${c} right now. (${b})`,past:`${cap(S)} ___ ${c} in 2019. (${b})`,pp:`${cap(S)} ___ ${c} since 2020. (${b})`,pastc:`${cap(S)} ___ ${c} when I called. (${b})`,fut:`I think ${S} ___ ${c} next year. (${b})`,ppc:`${cap(S)} ___ ${c} for two hours. (${b})`,futp:`By 2030, ${S} ___ ${c} for ten years. (${b})`};
  const NM={ps:"Present simple",pc:"Present continuous",past:"Past simple",pp:"Present perfect",pastc:"Past continuous",fut:"Future (will)",ppc:"Present perfect continuous",futp:"Future perfect"};
  const WHY={ps:X("Alışkanlık (usually) → present simple; he/she/it'te -s.","Habit (usually) → present simple; -s with he/she/it."),pc:X("Şu an olan (right now) → am/is/are + -ing.","Happening now → am/is/are + -ing."),past:X("Geçmişte bitmiş zaman (in 2019) → past simple.","Finished past time (in 2019) → past simple."),pp:X("since + başlangıç → present perfect.","since + starting point → present perfect."),pastc:X("Geçmişte süren eylem kesintiye uğradı → was/were + -ing.","Ongoing past action interrupted → was/were + -ing."),fut:X("Tahmin (I think) → will.","Prediction (I think) → will."),ppc:X("Şimdiye kadar süren eylem (for two hours) → have been + -ing.","Action continuing up to now → have been + -ing."),futp:X("Gelecekte bir ana kadar tamamlanmış → will have + V3.","Completed by a future point → will have + past participle.")};
  const right=F[t];return{r:`tense|${t}`,l:X(`Zaman · ${NM[t]}`,`Tense · ${NM[t]}`),q:Q[t],right,wrong:[...new Set(Object.values(F).filter(x=>x!==right))],e:WHY[t]};
}
const CD=[["it","rains","rained","had rained","rain","we","stay","stayed","at home"],["I","have","had","had had","have","I","buy","bought","a new car"],["she","studies","studied","had studied","study","she","pass","passed","the exam"],["you","leave","left","had left","leave","you","catch","caught","the train"],["we","save","saved","had saved","save","we","travel","travelled","around Asia"],["he","asks","asked","had asked","ask","I","help","helped","him"]];
function genCond(L){const [s,v1,v2,v3,b,s2,rb,rpp,rest]=rnd(CD),t=rnd(L===1?[1,2]:[1,2,3]);
  const F={1:`${v1} … will ${rb}`,2:`${v2} … would ${rb}`,3:`${v3} … would have ${rpp}`};const lab={1:"real future",2:"unreal present",3:"unreal past"};
  const right=F[t],wrong=Object.values(F).filter(x=>x!==right).concat([`will ${b} … will ${rb}`,`${v2} … will ${rb}`]);
  return{r:`cond|${t}`,l:X(`Koşul cümlesi · tip ${t}`,`Conditional · type ${t}`),q:`If ${s} ___ (${b}), ${s2} ___ (${rb}) ${rest}. [${lab[t]}]`,right,wrong:[...new Set(wrong)],
   e:{1:X("1. tip (gerçek gelecek): If + present, will + fiil.","Type 1 (real future): If + present, will + verb."),2:X("2. tip (hayalî şimdi): If + past, would + fiil.","Type 2 (imaginary present): If + past, would + verb."),3:X("3. tip (hayalî geçmiş): If + past perfect, would have + V3.","Type 3 (imaginary past): If + past perfect, would have + past participle.")}[t]}}
const PS=[["Someone cleans the office every day.","The office",0,"cleaned"],["They built this bridge in 1890.","This bridge",0,"built"],["The company employs 500 people.","500 people",1,"employed"],["Someone has stolen my bike.","My bike",0,"stolen"],["They will open the new museum next year.","The new museum",0,"opened"],["People speak English all over the world.","English",0,"spoken"],["The police arrested two men.","Two men",1,"arrested"],["You must sign the form.","The form",0,"signed"],["They are repairing the road.","The road",0,"repaired"],["Someone translated the book into Turkish.","The book",0,"translated"]];
function genPas(L){const [a,S,pl,p]=rnd(PS),t=rnd(L===1?["pres","past","fut"]:["pres","past","fut","pp","modal","cont"]);
  const F={pres:`${S} ${pl?"are":"is"} ${p}.`,past:`${S} ${pl?"were":"was"} ${p}.`,fut:`${S} will be ${p}.`,pp:`${S} ${pl?"have":"has"} been ${p}.`,modal:`${S} must be ${p}.`,cont:`${S} ${pl?"are":"is"} being ${p}.`};
  const NM={pres:"present simple",past:"past simple",fut:"future",pp:"present perfect",modal:"modal (must)",cont:"present continuous"};const right=F[t];
  return{r:`pas|${t}`,l:X(`Passive · ${NM[t]}`,`Passive · ${NM[t]}`),q:`${a} → Passive (${NM[t]})`,right,wrong:Object.values(F).filter(x=>x!==right).concat([`${S} ${pl?"have":"has"} be ${p}.`]),long:true,e:X(`Passive = be (zamana göre) + V3. ${NM[t]}: ${right}`,`Passive = be (in the right tense) + past participle. ${NM[t]}: ${right}`)}}
const REP=[["\"I am tired,\" she said.","She said she ___ tired.","was",["is","has been","were"]],["\"I live in Rome,\" he said.","He said he ___ in Rome.","lived",["lives","has lived","living"]],["\"I will call you,\" Tom said.","Tom said he ___ call me.","would",["will","can","shall"]],["\"I can swim,\" Anna said.","Anna said she ___ swim.","could",["can","may","would"]],["\"I have finished,\" he said.","He said he ___ finished.","had",["has","have","was"]],["\"We are leaving,\" they said.","They said they ___ leaving.","were",["are","have been","was"]],["\"I saw the film,\" she said.","She said she ___ the film.","had seen",["saw","has seen","sees"]],["\"Where do you work?\" he asked.","He asked me where I ___.","worked",["do work","did I work","work"]],["\"Are you hungry?\" she asked.","She asked if I ___ hungry.","was",["am","were I","be"]],["\"Don't be late!\" my boss said.","My boss told me ___ late.","not to be",["don't be","to not being","not be"]]];
function genRep(){const [d,q,right,w]=rnd(REP);return{r:`rep|${right}`,l:X(`Dolaylı anlatım · ${right}`,`Reported speech · ${right}`),q:`${d} → ${q}`,right,wrong:w,e:X("Dolaylı anlatımda zaman bir geri gider: am→was, will→would, can→could, past→past perfect. Sorularda düz cümle sırası.","Reported speech moves one tense back: am→was, will→would, can→could, past→past perfect. Questions use statement word order.")}}
const RL=[["The man","is my neighbour","who"],["The book","I bought is great","which"],["The girl","father is a doctor is in my class","whose"],["The hotel","we stayed was lovely","where"],["The day","we met was rainy","when"],["The phone","I use is very old","which"],["The woman","helped me was very kind","who"],["The town","I grew up is small","where"],["The student","essay won the prize is here","whose"],["The year","I finished school was 2015","when"]];
function genRel(){const [h,rest,right]=rnd(RL);return{r:`rel|${right}`,l:X(`İlgi zamiri · ${right}`,`Relative pronoun · ${right}`),q:`${h} ___ ${rest}.`,right,wrong:["who","which","whose","where","when"].filter(x=>x!==right),e:X("who = kişi · which = şey · whose = iyelik · where = yer · when = zaman","who = people · which = things · whose = possession · where = places · when = time")}}
const DP=`interested ___ art|in
good ___ maths|at
afraid ___ spiders|of
responsible ___ the project|for
proud ___ my children|of
depend ___ the weather|on
apologise ___ being late|for
listen ___ music|to
wait ___ the bus|for
believe ___ ghosts|in
concentrate ___ your work|on
pay ___ the meal|for
arrive ___ the airport|at
look forward ___ the holiday|to
famous ___ its beaches|for
similar ___ my old phone|to
different ___ last year|from
married ___ a doctor|to
keen ___ football|on
worried ___ the exam|about
succeed ___ passing the test|in
insist ___ paying|on
complain ___ the noise|about
congratulate her ___ her new job|on
take part ___ the competition|in`.split("\n").map(l=>l.split("|"));
const TP=[["the morning","in"],["Monday","on"],["night","at"],["July","in"],["7 o'clock","at"],["my birthday","on"],["2010","in"],["the weekend","at"],["summer","in"],["15 March","on"],["Christmas Day","on"],["lunchtime","at"]];
function genPrep(L){if(Math.random()<.4){const [n,a]=rnd(TP);return{r:"prep|time",l:X("Zaman edatı (in/on/at)","Time preposition (in/on/at)"),q:`See you ___ ${n}.`,right:a,wrong:["in","on","at","by"].filter(x=>x!==a),e:X("at = saat, gece, hafta sonu · on = gün/tarih · in = ay, yıl, mevsim, günün bölümü","at = clock times, night, weekend · on = days/dates · in = months, years, seasons, parts of the day")}}
  const [q,a]=rnd(DP);return{r:`prep|${q}`,l:X(`Edat: ${q.replace("___",a)}`,`Preposition: ${q.replace("___",a)}`),q:cap(q)+".",right:a,wrong:["in","at","of","for","on","to","about","from","with"].filter(x=>x!==a),e:X(`${q.replace("___",a)} — kalıp olarak ezberle.`,`${q.replace("___",a)} — learn it as a chunk.`)}}
const GI=[["enjoy","ing","cook","cooking","for my friends"],["avoid","ing","drive","driving","at night"],["suggest","ing","go","going","out tonight"],["finish","ing","write","writing","the report"],["don't mind","ing","wait","waiting","for you"],["keep","ing","make","making","the same mistake"],["can't stand","ing","queue","queuing","for hours"],["decide","to","move","moving","abroad"],["want","to","learn","learning","Spanish"],["hope","to","see","seeing","you soon"],["agree","to","help","helping","them"],["refuse","to","pay","paying","the fine"],["plan","to","buy","buying","a house"],["promise","to","call","calling","you tomorrow"],["can't afford","to","buy","buying","a new car"]];
function genGI(){const [v,t,base,ing,rest]=rnd(GI),right=t==="ing"?ing:"to "+base;const wrong=[t==="ing"?"to "+base:ing,base,"to "+ing].filter(x=>x!==right);
  return{r:`gi|${t}`,l:X(`Fiil + ${t==="ing"?"-ing":"to"} · ${v}`,`Verb + ${t==="ing"?"-ing":"to"} · ${v}`),q:`I ${v} ___ ${rest}. (${base})`,right,wrong,e:X(`${v} + ${t==="ing"?"-ing (enjoy, avoid, suggest, finish, mind, keep…)":"to + fiil (decide, want, hope, agree, refuse, plan…)"}`,`${v} + ${t==="ing"?"-ing (enjoy, avoid, suggest, finish, mind, keep…)":"to + infinitive (decide, want, hope, agree, refuse, plan…)"}`)}}
const AN=[["hour","an"],["university","a"],["apple","an"],["European country","a"],["honest man","an"],["useful tool","a"],["umbrella","an"],["one-way ticket","a"],["egg","an"],["uniform","a"],["idea","an"],["house","a"],["MBA","an"],["year","a"],["interesting book","an"],["unusual day","an"]];
function genArt(){const [n,a]=rnd(AN);return{r:`art|${a}`,l:X(`Artikel a/an · ${n}`,`Article a/an · ${n}`),q:`It's ___ ${n}.`,right:a,wrong:["a","an","the","–"].filter(x=>x!==a),e:X("a/an yazılışa değil SESE göre: an hour (h okunmaz), a university (ju sesi).","a/an depends on the SOUND: an hour (silent h), a university (/ju/ sound).")}}
const CP=[["big","bigger","biggest"],["good","better","best"],["bad","worse","worst"],["happy","happier","happiest"],["expensive","more expensive","most expensive"],["easy","easier","easiest"],["far","further","furthest"],["hot","hotter","hottest"],["interesting","more interesting","most interesting"],["comfortable","more comfortable","most comfortable"],["cheap","cheaper","cheapest"],["thin","thinner","thinnest"]];
function genComp(L){const [b,c,s]=rnd(CP),sup=L>=2&&Math.random()<.5,right=sup?"the "+s:c;
  const wrong=sup?["the "+b+"est","the more "+b,"the "+c,"most "+b].filter(x=>x!==right):[b+"er","more "+b,"more "+c,"the "+s].filter(x=>x!==right);
  return{r:`comp|${sup?"sup":"comp"}`,l:X(`${sup?"Superlative":"Comparative"} · ${b}`,`${sup?"Superlative":"Comparative"} · ${b}`),q:sup?`It's ___ hotel in town. (${b})`:`This one is ___ than that one. (${b})`,right,wrong:[...new Set(wrong)],e:X(`${b} → ${c} → ${s}. Kısa sıfat -er/-est (big → bigger: ünsüz ikilenir), uzun sıfat more/most, good/bad/far düzensiz.`,`${b} → ${c} → ${s}. Short adjectives -er/-est (big → bigger: double consonant), long ones more/most, good/bad/far irregular.`)}}
const MD=[["You ___ wear a seatbelt. It's the law.","must",["can","might","needn't"],X("Zorunluluk/kural → must.","Obligation/rule → must.")],["You ___ bring food; there's a restaurant.","don't have to",["mustn't","can't","shouldn't"],X("Gerek yok → don't have to.","No necessity → don't have to.")],["It ___ rain later, so take an umbrella.","might",["must","can't","should have"],X("Olasılık → might.","Possibility → might.")],["She ___ be at home – her car is outside.","must",["can't","might not","shouldn't"],X("Güçlü çıkarım → must.","Strong deduction → must.")],["He ___ be the thief – he was with me all evening.","can't",["must","might","should"],X("İmkânsız çıkarım → can't.","Impossible deduction → can't.")],["You look tired. You ___ go to bed.","should",["must not","can't","would"],X("Tavsiye → should.","Advice → should.")],["I ___ have studied harder – I failed.","should",["must","can","would"],X("Geçmiş pişmanlık → should have + V3.","Past regret → should have + past participle.")],["___ I open the window?","Shall",["Must","Would","Have"],X("Teklif → Shall I …?","Offer → Shall I …?")]];
function genModal(){const [q,right,w,e]=rnd(MD);return{r:`modal|${right}`,l:X(`Modal · ${right}`,`Modal · ${right}`),q,right,wrong:w,e}}

const pack={
 code:"en",name:"English",flag:"🇬🇧",tts:"en-GB",rec:"en-GB",hasArticles:false,levels:["B1","B2"],
 topics:{tense:X("Zamanlar","Tenses"),irr:X("Düzensiz fiiller","Irregular verbs"),cond:X("Koşul cümleleri","Conditionals"),pas:X("Passive","Passive voice"),rep:X("Dolaylı anlatım","Reported speech"),rel:X("İlgi zamirleri","Relative clauses"),prep:X("Edatlar","Prepositions"),gi:X("-ing / to","Gerund / infinitive"),modal:X("Modal fiiller","Modal verbs"),art:X("a / an","Articles a/an"),comp:X("Karşılaştırma","Comparison"),gram:X("Karışık gramer","Mixed grammar"),word:X("Kelime anlamı","Word meaning")},
 gens:{tense:genTense,irr:genIrr,cond:genCond,pas:genPas,rep:genRep,rel:genRel,prep:genPrep,gi:genGI,modal:genModal,art:genArt,comp:genComp},
 V,G,CS,TR,R,L,W,S,RM,nouns:[],
 dict:CS.map(x=>x.t).concat(["The museum is closed on Mondays.","Could you speak a little more slowly, please?","I usually take the bus to work, but today I walked.","We booked a table for eight o'clock."]),
 writeConf:{formalHi:/Dear (Sir|Madam|Mr|Mrs|Ms|Dr)/,formalBye:/Yours (faithfully|sincerely)|Kind regards|Best regards/,infHi:/^(Hi|Hello|Dear|Hey)\b/m,infBye:/(Best wishes|Love|See you|Take care|Cheers|All the best)/,formalBad:/\b(I'm|can't|don't|won't|isn't|it's|I've|I'd|wanna|gonna)\b/i,infBad:null,conn:["because","so","although","however","therefore","moreover","furthermore","in addition","on the one hand","on the other hand","whereas","while","despite","as a result","for example","for instance","in conclusion","to sum up","firstly","finally","unless","if","but","also"],sub:null,verbEnd:null,start:"I"},
 exam:{name:"Cambridge / IELTS",min:60},
 formats:{head:["","Cambridge B1 Preliminary","Cambridge B2 First","IELTS"],rows:[[X("Okuma","Reading"),"45 min · 6 parts","1 h 15 (Reading & Use of English)","60 min"],[X("Yazma","Writing"),"45 min · 2 parts","1 h 20 · 2 parts","60 min · 2 tasks"],[X("Dinleme","Listening"),"~30 min · 4 parts","~40 min · 4 parts","~30 min"],[X("Konuşma","Speaking"),"12–17 min (pairs)","14 min (pairs)","11–14 min (1:1)"],[X("Sonuç","Result"),"140+ = B1","160+ = B2","Band 4–9 (B2 ≈ 5.5–6.5)"]],note:X("Süreler bilinen formatlara göredir; kayıttan önce resmî sitelerden kontrol et.","Timings follow the known formats; check the official sites before registering.")},
 tactics:[[X("Okuma","Reading"),X("Önce soruları oku · Eş anlamlıları ara · Use of English'te boşluğun önüne/arkasına bak · Takılırsan geç","Read the questions first · Look for paraphrases · In Use of English check the words around the gap · Skip and come back")],[X("Dinleme","Listening"),X("Her şey iki kez çalınır: ilkinde seç, ikincide kontrol et · Çeldiricilere dikkat (\"actually\", \"but\")","Everything is played twice: choose first, check second · Watch for distractors (\"actually\", \"but\")")],[X("Yazma","Writing"),X("Tüm noktaları işle · Paragraf kullan · Resmîde kısaltma kullanma · Bağlaç çeşitliliği","Cover every point · Use paragraphs · No contractions in formal writing · Vary linking words")],[X("Konuşma","Speaking"),X("Kısa değil, gerekçeli cevap ver · Partnerine soru sor · Bilmediğin kelimeyi açıkla","Give reasons, not one-word answers · Involve your partner · Paraphrase unknown words")]],
 resources:[["Cambridge English – free practice","https://www.cambridgeenglish.org/learning-english/"],["BBC Learning English","https://www.bbc.co.uk/learningenglish"],["British Council LearnEnglish","https://learnenglish.britishcouncil.org"],["YouTube: BBC Learning English, English with Lucy, Rachel's English",""],["Podcast: 6 Minute English, The English We Speak",""]],
 plan:{weeks:16,start:"2026-12-07",exam:[8,16],topicsByWeek:[["tense","irr"],["tense","prep"],["cond","modal"],["pas","comp"],["rel","art"],["gi","rep"],["gram","tense"],[],["cond","pas"],["rep","rel"],["gi","modal"],["gram","prep"],["tense","cond"],["gram","pas"],["gram","rep"],[]]}
};
window.PACKS=window.PACKS||{};window.PACKS.en=pack;
})();
