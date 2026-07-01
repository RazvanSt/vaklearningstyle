// VAK Learning Styles Localization Dictionaries
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

window.VAK_TRANSLATIONS = {
  en: {
    logoText: "VAK Assessment",
    themeSelectWarm: "Warm Nature",
    themeSelectOcean: "Ocean Breeze",
    themeSelectLavender: "Lavender Mist",
    splashBadge: "Learning Styles",
    splashTitle: "VAK Self-Assessment",
    splashDesc: "Discover how you absorb, process, and retain information most effectively. Visual, Auditory, and Kinaesthetic models offer a helpful way to tailor your learning methods.",
    featureVisualTitle: "Visual",
    featureVisualDesc: "Learn by seeing pictures, charts, diagrams, and written instructions.",
    featureAuditoryTitle: "Auditory",
    featureAuditoryDesc: "Learn by listening to explanations, discussions, and verbal cues.",
    featureKinaestheticTitle: "Kinaesthetic",
    featureKinaestheticDesc: "Learn by hands-on doing, touching, testing, and movement.",
    btnStart: "Start Questionnaire",
    btnResume: "Resume Quiz (Q#{num})",
    btnFreshStart: "Start Fresh",
    btnResetSplash: "Restart Assessment",
    btnViewResults: "View Results",
    btnSpeak: "Listen",
    btnSpeakStop: "Stop",
    btnInstall: "Install App",
    progressText: "Question {num} of {total}",
    btnPrev: "Back",
    btnNext: "Next",
    btnSubmit: "Submit Results",
    resultsTitle: "Your Learning Profile",
    resultsSubtitle: "Based on your 30 responses, here is your VAK breakdown.",
    legendVisual: "Visual (V)",
    legendAuditory: "Auditory (A)",
    legendKinaesthetic: "Kinaesthetic (K)",
    countSuffix: "answer",
    countsSuffix: "answers",
    dominantBadgeStyle: "Dominant Style",
    dominantBadgeCombined: "Combined Profile",
    tipsTitle: "Study Tips for Your Profile:",
    btnPrint: "Print / Save PDF Dashboard",
    btnShareCard: "Download Result Card",
    btnReset: "Restart Assessment",
    footerCopyright: "&copy; 2026 VAK Learning Styles Assessment. Released under the GNU GPL v3 License.",
    footerExplanation: "The VAK learning styles model categorizes learning preferences into Visual, Auditory, and Kinaesthetic categories to assist learners and teachers. Questionnaire sourced from <a href=\"https://www.pmaccess.ro/download/2020/04/VAKLearningStylesSelfAssessmentQuestionnaire.pdf\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: inherit;\">PMAccess (PDF)</a>.",
    footerDisclaimer: "This self-assessment is for informational purposes only.",
    modalTitle: "Restart Assessment?",
    modalMessage: "Are you sure you want to restart? This will delete all your saved progress and start the questionnaire from the beginning.",
    modalBtnCancel: "Cancel",
    modalBtnConfirm: "Yes, Restart",
    chartOverlayLabel: "Visual",
    
    // Profiles
    profiles: {
      'V': {
        title: 'Visual Learner',
        desc: 'Visual learners absorb information best when it is presented in visual formats. They tend to remember faces rather than names, prefer written instructions over verbal ones, and thrive on charts, maps, diagrams, videos, and slides. They often visualize concepts in their minds to retrieve them later.',
        tips: [
          'Use color-coded highlighters to organize and categorize key information in your notes.',
          'Translate textbook text into mind maps, timelines, flow charts, or sketches.',
          'Write key facts and terms down on physical flashcards to study visually.',
          'Sit near the front of the classroom or meeting room to clearly observe slides and body language.',
          'Seek out videos, animations, and illustrated materials when learning complex subjects.'
        ]
      },
      'A': {
        title: 'Auditory Learner',
        desc: 'Auditory learners process information best through listening, speaking, and discussing. They prefer verbal explanations, lectures, and group debates. They easily recall spoken phrases, voices, and musical notes, and they often talk things through to themselves or ask questions to solidify their understanding.',
        tips: [
          'Read your notes, textbook summaries, or key facts aloud to yourself during study.',
          'Discuss new concepts with colleagues, study partners, or try explaining them to someone else.',
          'Record lectures (with permission) or your own voice summaries to listen to while walking/commuting.',
          'Create rhythmic rhymes, songs, or verbal associations to help memorize facts and dates.',
          'Study in a quiet environment and minimize background noise (like TV or music with lyrics).'
        ]
      },
      'K': {
        title: 'Kinaesthetic Learner',
        desc: 'Kinaesthetic learners learn best by doing, touching, and engaging in hands-on activities. They prefer physical practice, experimenting, building models, and role-playing. They remember things they have experienced firsthand, and they often fidget or pace around when thinking or studying.',
        tips: [
          'Incorporate movement: pace around your room while reading notes or listening to audio summaries.',
          'Use hands-on tools like flashcards, whiteboards, or models to keep your hands active.',
          'Take frequent, short breaks (e.g., 5 mins every 25 mins) to stretch, walk, or do quick exercises.',
          'Engage in role-play or simulate practical situations to apply the theory you are studying.',
          'Trace key words with your finger or write them out repeatedly to build muscle memory.'
        ]
      },
      'VA': {
        title: 'Visual-Auditory Learner',
        desc: 'You have a balanced learning style that combines visual observation with verbal auditory communication. You thrive on video presentations, illustrated lectures, and interactive group discussions backed by clear slides. You benefit equally from seeing diagrams and talking them through.',
        tips: [
          'Highlight your notes with color codes, and read those highlighted sections aloud.',
          'Watch educational videos that explain concepts both visually and with clear commentary.',
          'Draw mind maps and explain the connections aloud to a study partner.',
          'Participate in study groups where you can present slides or write on whiteboards while speaking.'
        ]
      },
      'VK': {
        title: 'Visual-Kinaesthetic Learner',
        desc: 'You learn best when visual guides are combined with hands-on practice. You excel at building things from diagrams, watching visual tutorials and immediately trying them out, and physically mapping out your thoughts. You benefit from seeing a demonstration before trying it yourself.',
        tips: [
          'Watch visual demonstrations of a skill and immediately replicate it in physical practice.',
          'Sketch diagrams, write on whiteboards, and create physical notes to keep your hands active.',
          'Use color-coded cards or interactive physical sorting boards to organize visual information.',
          'Take active breaks to draw out concepts or build visual models of theories.'
        ]
      },
      'AK': {
        title: 'Auditory-Kinaesthetic Learner',
        desc: 'You process information best by talking while doing. You enjoy physical group work, verbal instructions during hands-on exercises, and discussing projects while walking or moving. You benefit from hearing steps described as you perform them.',
        tips: [
          'Pace or move around while reading your notes aloud or listening to audio recordings.',
          'Explain processes verbally to yourself or others while executing the hands-on steps.',
          'Use voice-to-text tools to dictate your ideas while walking around.',
          'Participate in active discussions, debate topics while doing light activities, or practice role-playing.'
        ]
      },
      'VAK': {
        title: 'Multimodal Learner',
        desc: 'You have an exceptionally versatile profile with equal preferences for Visual, Auditory, and Kinaesthetic learning! This is a powerful advantage as you can adapt easily to any educational environment, training course, or lecture style. You absorb information best when you combine all three modes.',
        tips: [
          'Process new topics in three steps: look at diagrams (V), talk about them (A), and write/practice them (K).',
          'Vary your study methods frequently to keep your brain fully engaged and prevent fatigue.',
          'Tailor your strategy to the subject (e.g. use visual maps for history, verbal debates for literature, hands-on practice for sciences).',
          'Take advantage of all learning resources available, including videos, lectures, and lab sheets.'
        ]
      }
    },
    questions: null
  },
  ro: {
    logoText: "Evaluare VAK",
    themeSelectWarm: "Natură Caldă",
    themeSelectOcean: "Briză Oceanică",
    themeSelectLavender: "Ceață de Lavandă",
    splashBadge: "Stiluri de Învățare",
    splashTitle: "Autoevaluare VAK",
    splashDesc: "Descoperă cum absorbi, procesezi și reții cel mai eficient informațiile. Modelele Vizual, Auditiv și Kinestezic oferă o modalitate utilă de a-ți adapta metodele de învățare.",
    featureVisualTitle: "Vizual",
    featureVisualDesc: "Înveți prin vizualizarea de imagini, diagrame, grafice și instrucțiuni scrise.",
    featureAuditoryTitle: "Auditiv",
    featureAuditoryDesc: "Înveți ascultând explicații, discuții și indicii verbale.",
    featureKinaestheticTitle: "Kinestezic",
    featureKinaestheticDesc: "Înveți prin acțiune practică, atingere, experimentare și mișcare.",
    btnStart: "Începe Chestionarul",
    btnResume: "Reia Testul (Q#{num})",
    btnFreshStart: "Început Nou",
    btnResetSplash: "Repornește Evaluarea",
    btnViewResults: "Vezi Rezultatele",
    btnSpeak: "Ascultă",
    btnSpeakStop: "Oprește",
    btnInstall: "Instalează Aplicația",
    progressText: "Întrebarea {num} din {total}",
    btnPrev: "Înapoi",
    btnNext: "Înainte",
    btnSubmit: "Trimite Rezultatele",
    resultsTitle: "Profilul Tău de Învățare",
    resultsSubtitle: "Pe baza celor 30 de răspunsuri, iată distribuția profilului tău VAK.",
    legendVisual: "Vizual (V)",
    legendAuditory: "Auditiv (A)",
    legendKinaesthetic: "Kinestezic (K)",
    countSuffix: "răspuns",
    countsSuffix: "răspunsuri",
    dominantBadgeStyle: "Stil Dominant",
    dominantBadgeCombined: "Profil Combinat",
    tipsTitle: "Sfaturi de studiu pentru profilul tău:",
    btnPrint: "Tipărește / Salvează PDF",
    btnShareCard: "Descarcă Cardul de Rezultat",
    btnReset: "Repornește Evaluarea",
    footerCopyright: "&copy; 2026 Evaluare Stiluri de Învățare VAK. Lansat sub Licența GNU GPL v3.",
    footerExplanation: "Modelul stilurilor de învățare VAK clasifică preferințele de învățare în categorii Vizuale, Auditive și Kinestezice pentru a sprijini elevii și profesorii. Chestionar preluat din <a href=\"https://www.pmaccess.ro/download/2020/04/VAKLearningStylesSelfAssessmentQuestionnaire.pdf\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: inherit;\">PMAccess (PDF)</a>.",
    footerDisclaimer: "Această autoevaluare este doar în scop informativ.",
    modalTitle: "Repornești Evaluarea?",
    modalMessage: "Sigur vrei să repornești? Această acțiune va șterge tot progresul salvat și va începe chestionarul de la prima întrebare.",
    modalBtnCancel: "Renunță",
    modalBtnConfirm: "Da, Repornește",
    chartOverlayLabel: "Vizual",
    
    // Profiles
    profiles: {
      'V': {
        title: 'Cursant Vizual',
        desc: 'Cursanții vizuali absorb cel mai bine informațiile atunci când sunt prezentate în formate vizuale. Ei tind să-și amintească figurile mai degrabă decât numele, preferă instrucțiunile scrise în locul celor verbale și se dezvoltă prin grafice, hărți, diagrame, videoclipuri și diapozitive. Adesea își vizualizează conceptele în minte pentru a le accesa mai târziu.',
        tips: [
          'Folosește textmarkere colorate pentru a organiza și clasifica informațiile cheie în notițe.',
          'Traduce textul din manuale în hărți mentale, cronologii, diagrame sau schițe.',
          'Scrie fapte și termeni cheie pe fișe de studiu fizice (flashcards) pentru a le studia vizual.',
          'Așază-te aproape de tablă/ecran pentru a observa clar prezentările și limbajul corpului.',
          'Caută videoclipuri, animații și materiale ilustrate când înveți subiecte complexe.'
        ]
      },
      'A': {
        title: 'Cursant Auditiv',
        desc: 'Cursanții auditivi procesează cel mai bine informațiile prin ascultare, vorbire și discuții. Preferă explicațiile verbale, prelegerile și dezbaterile de grup. Își amintesc ușor frazele rostite, vocile și notele muzicale și adesea își vorbesc singuri sau pun întrebări pentru a-și consolida înțelegerea.',
        tips: [
          'Citește-ți notițele, rezumatele sau termenii cheie cu voce tare în timpul studiului.',
          'Discută conceptele noi cu colegii sau partenerii de studiu sau încearcă să le explici altcuiva.',
          'Înregistrează prelegerile (cu permisiune) sau propriile rezumate audio pentru a le asculta la drum.',
          'Creează rime ritmice, cântece sau asocieri verbale pentru a memora date și fapte.',
          'Studiază într-un mediu liniștit și minimizează zgomotul de fundal (cum ar fi TV sau muzica cu versuri).'
        ]
      },
      'K': {
        title: 'Cursant Kinestezic',
        desc: 'Cursanții kinestezici învață cel mai bine făcând, atingând și implicându-se în activități practice. Preferă exersarea fizică, experimentarea, construirea de modele și jocurile de rol. Își amintesc lucrurile pe care le-au experimentat direct și adesea se agită sau se plimbă când se gândesc sau studiază.',
        tips: [
          'Incorporează mișcarea: plimbă-te prin cameră în timp ce îți citești notițele sau asculți rezumate audio.',
          'Folosește instrumente practice, cum ar fi flashcards, table de scris sau modele fizice pentru a-ți menține mâinile active.',
          'Ia pauze scurte și frecvente (de exemplu, 5 minute la fiecare 25 de minute) pentru stretching, mers sau exerciții fizice rapide.',
          'Implică-te în jocuri de rol sau simulează situații practice pentru a aplica teoria studiată.',
          'Urmărește cuvintele cheie cu degetul sau scrie-le în mod repetat pentru a-ți forma memoria musculară.'
        ]
      },
      'VA': {
        title: 'Cursant Vizual-Auditiv',
        desc: 'Ai un stil de învățare echilibrat, care combină observația vizuală cu comunicarea auditivă verbală. Te dezvolți prin prezentări video, prelegeri ilustrate și discuții interactive susținute de imagini sau diapozitive clare. Beneficiezi în egală măsură de vizualizarea diagramelor și de discutarea lor.',
        tips: [
          'Subliniază-ți notițele cu coduri de culori și citește cu voce tare secțiunile evidențiate.',
          'Urmărește videoclipuri educaționale care explică conceptele atât vizual, cât și prin comentarii clare.',
          'Desenază hărți mentale și explică legăturile cu voce tare unui partener de studiu.',
          'Participă la grupuri de studiu unde poți prezenta slide-uri sau scrie pe tablă în timp ce vorbești.'
        ]
      },
      'VK': {
        title: 'Cursant Vizual-Kinestezic',
        desc: 'Înveți cel mai bine atunci când ghidurile vizuale sunt combinate cu exercițiul practic. Excelezi la construirea lucrurilor din diagrame, vizionarea de tutoriale video urmată imediat de încercarea lor practică și maparea fizică a gândurilor. Beneficiezi de vizionarea unei demonstrații înainte de a o încerca singur.',
        tips: [
          'Urmărește demonstrații vizuale ale unei abilități și replică-le imediat în practică fizică.',
          'Schițează diagrame, scrie pe table și creează notițe fizice pentru a-ți menține mâinile active.',
          'Folosește carduri colorate sau panouri fizice de sortare interactivă pentru a organiza informațiile vizuale.',
          'Ia pauze active pentru a desena concepte sau a construi modele vizuale ale teoriilor.'
        ]
      },
      'AK': {
        title: 'Cursant Auditiv-Kinestezic',
        desc: 'Procesezi informațiile cel mai bine vorbind în timp ce acționezi. Îți plac activitățile de grup practice, instrucțiunile verbale în timpul exercițiilor practice și discutarea proiectelor în timp ce mergi sau te miști. Beneficiezi de ascultarea pașilor descriși în timp ce îi execuți.',
        tips: [
          'Plimbă-te sau mișcă-te prin cameră în timp ce îți citești notițele cu voce tare sau asculți înregistrări audio.',
          'Explică-și procesele verbal ție sau altora în timp ce execuți pașii practici.',
          'Folosește instrumente de dictare vocală pentru a-ți înregistra ideile în timp ce mergi pe jos.',
          'Participă la discuții active, dezbate subiecte în timpul unor activități fizice ușoare sau practică jocuri de rol.'
        ]
      },
      'VAK': {
        title: 'Cursant Multimodal',
        desc: 'Ai un profil excepțional de versatil, cu preferințe egale pentru învățarea Vizuală, Auditivă și Kinestezică! Acesta este un avantaj puternic, deoarece te poți adapta cu ușurință la orice mediu educațional, curs de formare sau stil de prelegere. Absorbi informațiile cel mai bine atunci când combini toate cele trei moduri.',
        tips: [
          'Procesează subiectele noi în trei pași: privește diagramele (V), vorbește despre ele (A) și scrie/exersează-le (K).',
          'Variază frecvent metodele de studiu pentru a-ți menține creierul pe deplin implicat și a preveni oboseala.',
          'Adaptează-ți strategia la subiect (de exemplu, folosește hărți vizuale pentru istorie, dezbateri verbale pentru literatură, exersare practică pentru științe).',
          'Profită de toate resursele de învățare disponibile, inclusiv videoclipuri, cursuri și fișe de laborator.'
        ]
      }
    },
    questions: [
      { id: 1, question: "Când utilizez un echipament nou, în general:", options: [ { text: "citesc mai întâi instrucțiunile", type: "V" }, { text: "ascult o explicație de la cineva care l-a mai folosit", type: "A" }, { text: "încep direct să îl folosesc, îmi dau seama pe parcurs", type: "K" } ] },
      { id: 2, question: "Când am nevoie de indicații de orientare pentru călătorie, de obicei:", options: [ { text: "mă uit pe o hartă", type: "V" }, { text: "cer indicații verbale", type: "A" }, { text: "merg la instinct și eventual folosesc o busolă", type: "K" } ] },
      { id: 3, question: "Când gătesc un fel de mâncare nou, îmi place să:", options: [ { text: "urmez o rețetă scrisă", type: "V" }, { text: "sun un prieten pentru explicații", type: "A" }, { text: "îmi urmez instinctul, gustând pe măsură ce gătesc", type: "K" } ] },
      { id: 4, question: "Dacă învăț pe cineva ceva nou, tind să:", options: [ { text: "îi scriu instrucțiunile", type: "V" }, { text: "îi ofer o explicație verbală", type: "A" }, { text: "îi demonstrez mai întâi și apoi îl las să încerce", type: "K" } ] },
      { id: 5, question: "Tind să spun:", options: [ { text: "privește cum fac eu", type: "V" }, { text: "ascultă cum explic", type: "A" }, { text: "încearcă tu", type: "K" } ] },
      { id: 6, question: "În timpul liber, cel mai mult îmi place să:", options: [ { text: "merg la muzee și galerii de artă", type: "V" }, { text: "ascult muzică și vorbesc cu prietenii", type: "A" }, { text: "fac sport sau meșteresc (proiecte DIY)", type: "K" } ] },
      { id: 7, question: "Când merg să cumpăr haine, tind să:", options: [ { text: "îmi imaginez cum ar arăta pe mine", type: "V" }, { text: "discut despre ele cu personalul magazinului", type: "A" }, { text: "le probez și le testez", type: "K" } ] },
      { id: 8, question: "Când aleg o vacanță, de obicei:", options: [ { text: "citesc multe broșuri", type: "V" }, { text: "ascult recomandările prietenilor", type: "A" }, { text: "îmi imaginez cum ar fi să fiu acolo", type: "K" } ] },
      { id: 9, question: "Dacă aș cumpăra o mașină nouă, aș:", options: [ { text: "citi recenzii în ziare și reviste", type: "V" }, { text: "discuta despre nevoile mele cu prietenii", type: "A" }, { text: "face teste de conducere cu mai multe tipuri", type: "K" } ] },
      { id: 10, question: "Când învăț o abilitate nouă, mă simt cel mai confortabil:", options: [ { text: "urmărind ce face profesorul", type: "V" }, { text: "discutând cu profesorul exact ce trebuie să fac", type: "A" }, { text: "încercând eu însumi și rezolvând pe parcurs", type: "K" } ] },
      { id: 11, question: "Când aleg mâncare dintr-un meniu, tind să:", options: [ { text: "îimi imaginez cum va arăta mâncarea", type: "V" }, { text: "discut opțiunile în minte sau cu partenerul", type: "A" }, { text: "îimi imaginez ce gust va avea mâncarea", type: "K" } ] },
      { id: 12, question: "Când ascult o trupă, nu mă pot abține să nu:", options: [ { text: "urmăresc membrii trupei și oamenii din public", type: "V" }, { text: "ascult versurile și ritmul", type: "A" }, { text: "mă mișc în ritmul muzicii", type: "K" } ] },
      { id: 13, question: "Când mă concentrez, cel mai adesea:", options: [ { text: "mă concentrez pe cuvintele sau imaginile din fața mea", type: "V" }, { text: "discut problema și posibilele soluții în mintea mea", type: "A" }, { text: "mă mișc mult, mă joc cu pixuri și creioane sau ating lucruri", type: "K" } ] },
      { id: 14, question: "Aleg mobilierul pentru casă pentru că îmi place:", options: [ { text: "culorile lor și cum arată", type: "V" }, { text: "descrierile pe care mi le oferă vânzătorii", type: "A" }, { text: "texturile lor și cum se simt la atingere", type: "K" } ] },
      { id: 15, question: "Prima mea amintire este despre:", options: [ { text: "faptul că am privit ceva", type: "V" }, { text: "faptul că mi s-a vorbit", type: "A" }, { text: "faptul că am făcut ceva", type: "K" } ] },
      { id: 16, question: "Când sunt neliniștit/anxios:", options: [ { text: "îmi vizualizez cele mai rele scenarii", type: "V" }, { text: "discut în mintea mea despre ceea ce mă îngrijorează cel mai mult", type: "A" }, { text: "nu pot sta locului, mă foiesc și mă mișc constant", type: "K" } ] },
      { id: 17, question: "Mă simt în mod deosebit conectat de alți oameni datorită:", options: [ { text: "felului în care arată", type: "V" }, { text: "a ceea ce îmi spun", type: "A" }, { text: "felului în care mă fac să mă simt", type: "K" } ] },
      { id: 18, question: "Când trebuie să recapitulez pentru un examen, în general:", options: [ { text: "scriu multe note de recapitulare și diagrame", type: "V" }, { text: "discut pe baza notițelor mele, singur sau cu alții", type: "A" }, { text: "îimi imaginez efectuarea mișcării sau crearea formulei", type: "K" } ] },
      { id: 19, question: "Dacă explic ceva cuiva, tind să:", options: [ { text: "îi arăt ce vreau să spun", type: "V" }, { text: "îi explic în moduri diferite până când înțelege", type: "A" }, { text: "îl încurajez să încerce și îl ghidez verbal în timp ce face asta", type: "K" } ] },
      { id: 20, question: "Îmi place foarte mult să:", options: [ { text: "vizionez filme, fotografiez, privesc artă sau observ oamenii", type: "V" }, { text: "ascult muzică, radio sau vorbesc cu prietenii", type: "A" }, { text: "particip la activități sportive, degust mâncăruri fine și vinuri sau dansez", type: "K" } ] },
      { id: 21, question: "Cea mai mare parte a timpului liber o petrec:", options: [ { text: "uitându-mă la televizor", type: "V" }, { text: "vorbind cu prietenii", type: "A" }, { text: "făcând activitate fizică sau creând lucruri", type: "K" } ] },
      { id: 22, question: "Când contactez prima dată o persoană nouă, de obicei:", options: [ { text: "stabilesc o întâlnire față în față", type: "V" }, { text: "vorbesc la telefon", type: "A" }, { text: "încerc să ne întâlnim în timp ce facem o activitate sau luăm masa", type: "K" } ] },
      { id: 23, question: "Observ mai întâi cum oamenii:", options: [ { text: "arată și se îmbracă", type: "V" }, { text: "sună și vorbesc", type: "A" }, { text: "stau și se mișcă", type: "K" } ] },
      { id: 24, question: "Dacă sunt supărat/furios, tind să:", options: [ { text: "derulez în minte în mod repetat ce m-a supărat", type: "V" }, { text: "ridic vocea și le spun oamenilor ce simt", type: "A" }, { text: "trântesc uși, bat din picioare și îmi manifest fizic furia", type: "K" } ] },
      { id: 25, question: "Îmi este cel mai ușor să-mi amintesc:", options: [ { text: "figuri/fețe", type: "V" }, { text: "nume", type: "A" }, { text: "lucruri pe care le-am făcut", type: "K" } ] },
      { id: 26, question: "Cred că poți spune dacă cineva minte dacă:", options: [ { text: "evită să te privească în ochi", type: "V" }, { text: "i se schimbă vocea", type: "A" }, { text: "îmi dă o stare ciudată/vibrații suspecte", type: "K" } ] },
      { id: 27, question: "Când mă întâlnesc cu un vechi prieten:", options: [ { text: "spun „mă bucur să te văd!”", type: "V" }, { text: "spun „mă bucur să te aud!”", type: "A" }, { text: "îi ofer o îmbrățișare sau o strângere de mână", type: "K" } ] },
      { id: 28, question: "Îmi amintesc lucrurile cel mai bine prin:", options: [ { text: "scrierea de notițe sau păstrarea detaliilor tipărite", type: "V" }, { text: "rostirea lor cu voce tare sau repetarea cuvintelor în minte", type: "A" }, { text: "efectuarea și exersarea activității sau imaginarea ei", type: "K" } ] },
      { id: 29, question: "Dacă trebuie să reclam produse defecte, mă simt cel mai confortabil:", options: [ { text: "scriind o scrisoare/un e-mail", type: "V" }, { text: "reclamând telefonic", type: "A" }, { text: "ducând produsul înapoi la magazin sau trimițându-lo la sediu", type: "K" } ] },
      { id: 30, question: "Tind să spun:", options: [ { text: "văd ce vrei să spui", type: "V" }, { text: "aud ce spui", type: "A" }, { text: "știu cum te simți", type: "K" } ] }
    ]
  },
  fr: {
    logoText: "Évaluation VAK",
    themeSelectWarm: "Nature Chaude",
    themeSelectOcean: "Brise Marine",
    themeSelectLavender: "Brume de Lavande",
    splashBadge: "Styles d'Apprentissage",
    splashTitle: "Auto-évaluation VAK",
    splashDesc: "Découvrez comment vous absorbez, traitez et retenez le plus efficacement les informations. Les modèles Visuel, Auditif et Kinesthésique vous aident à adapter vos méthodes d'apprentissage.",
    featureVisualTitle: "Visuel",
    featureVisualDesc: "Apprenez en voyant des images, des graphiques, des schémas et des instructions écrites.",
    featureAuditoryTitle: "Auditif",
    featureAuditoryDesc: "Apprenez en écoutant des explications, des discussions et des indices verbaux.",
    featureKinaestheticTitle: "Kinesthésique",
    featureKinaestheticDesc: "Apprenez par la pratique, le toucher, l'expérimentation et le mouvement.",
    btnStart: "Commencer le Questionnaire",
    btnResume: "Reprendre (Q#{num})",
    btnFreshStart: "Nouveau Départ",
    btnResetSplash: "Recommencer l'Évaluation",
    btnViewResults: "Voir les Résultats",
    btnSpeak: "Écouter",
    btnSpeakStop: "Arrêter",
    btnInstall: "Installer l'app",
    progressText: "Question {num} sur {total}",
    btnPrev: "Retour",
    btnNext: "Suivant",
    btnSubmit: "Soumettre les Résultats",
    resultsTitle: "Votre Profil d'Apprentissage",
    resultsSubtitle: "Sur la base de vos 30 réponses, voici votre répartition VAK.",
    legendVisual: "Visuel (V)",
    legendAuditory: "Auditif (A)",
    legendKinaesthetic: "Kinesthésique (K)",
    countSuffix: "réponse",
    countsSuffix: "réponses",
    dominantBadgeStyle: "Style Dominant",
    dominantBadgeCombined: "Profil Combiné",
    tipsTitle: "Conseils d'étude pour votre profil :",
    btnPrint: "Imprimer / Enregistrer en PDF",
    btnShareCard: "Télécharger la Carte de Résultat",
    btnReset: "Recommencer l'Évaluation",
    footerCopyright: "&copy; 2026 Évaluation des Styles d'Apprentissage VAK. Publié sous Licence GNU GPL v3.",
    footerExplanation: "Le modèle VAK classe les préférences d'apprentissage en catégories Visuelle, Auditive et Kinesthésique pour aider les apprenants et les enseignants. Questionnaire issu de <a href=\"https://www.pmaccess.ro/download/2020/04/VAKLearningStylesSelfAssessmentQuestionnaire.pdf\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: inherit;\">PMAccess (PDF)</a>.",
    footerDisclaimer: "Cette auto-évaluation est fournie uniquement à des fins d'information.",
    modalTitle: "Recommencer l'Évaluation ?",
    modalMessage: "Êtes-vous sûr de vouloir recommencer ? Cela supprimera toute votre progression et relancera le questionnaire au début.",
    modalBtnCancel: "Annuler",
    modalBtnConfirm: "Oui, Recommencer",
    chartOverlayLabel: "Visuel",
    
    // Profiles
    profiles: {
      'V': {
        title: 'Apprenant Visuel',
        desc: "Les apprenants visuels absorbent mieux les informations lorsqu'elles sont présentées dans des formats visuels. Ils se souviennent des visages plutôt que des noms, préfèrent les instructions écrites aux instructions verbales, et s'épanouissent avec des graphiques, des cartes, des schémas, des vidéos et des diapositives. Ils visualisent souvent les concepts dans leur esprit.",
        tips: [
          "Utilisez des surligneurs de couleur pour organiser et catégoriser les informations clés.",
          "Traduisez le texte de vos manuels en cartes mentales, chronologies, diagrammes ou croquis.",
          "Écrivez les faits et termes clés sur des fiches physiques (flashcards) pour les réviser visuellement.",
          "Asseyez-vous près du tableau ou de l'écran pour bien observer les présentations et le langage corporel.",
          "Recherchez des vidéos, des animations et des illustrations lors de l'apprentissage de sujets complexes."
        ]
      },
      'A': {
        title: 'Apprenant Auditif',
        desc: "Les apprenants auditifs traitent mieux les informations par l'écoute, la parole et la discussion. Ils préfèrent les explications verbales, les cours magistraux et les débats de groupe. Ils se souviennent facilement des phrases prononcées, des voix et des notes de musique, et se parlent souvent à eux-mêmes pour ancrer leur compréhension.",
        tips: [
          "Lisez vos notes, résumés de manuels ou termes clés à haute voix pendant vos révisions.",
          "Discutez des nouveaux concepts avec vos collègues ou partenaires d'étude, ou expliquez-les à quelqu'un.",
          "Enregistrez les cours (avec autorisation) ou vos propres synthèses pour les écouter pendant vos déplacements.",
          "Créez des rimes rythmées, des chansons ou des associations verbales pour mémoriser les dates et faits.",
          "Étudiez dans un endroit calme et limitez les bruits de fond (tels que la télévision ou la musique avec paroles)."
        ]
      },
      'K': {
        title: 'Apprenant Kinesthésique',
        desc: "Les apprenants kinesthésiques apprennent mieux en faisant, en touchant et en s'impliquant dans des activités pratiques. Ils préfèrent la pratique physique, l'expérimentation, la construction de modèles et les jeux de rôle. Ils retiennent ce qu'ils ont expérimenté directement et bougent souvent pendant l'étude.",
        tips: [
          "Incorporez le mouvement : marchez dans votre chambre en lisant vos notes ou en écoutant des résumés audio.",
          "Utilisez des outils concrets comme des cartes flash, des tableaux blancs ou des modèles physiques.",
          "Faites des pauses courtes et fréquentes (par ex. 5 min toutes les 25 min) pour vous étirer ou marcher.",
          "Participez à des jeux de rôle ou simulez des situations pratiques pour appliquer la théorie.",
          "Suivez les mots clés du doigt ou réécrivez-les plusieurs fois pour créer une mémoire musculaire."
        ]
      },
      'VA': {
        title: 'Apprenant Visuel-Auditif',
        desc: "Vous possédez un style d'apprentissage équilibré combinant l'observation visuelle et la communication verbale auditive. Vous appréciez les présentations vidéo, les cours illustrés et les discussions interactives de groupe appuyées par des diapositives claires.",
        tips: [
          "Surlignez vos notes avec un code couleur et lisez à haute voix les sections surlignées.",
          "Regardez des vidéos éducatives expliquant les concepts à la fois visuellement et avec un commentaire clair.",
          "Dessinez des cartes mentales et expliquez les connexions à voix haute à un partenaire d'étude.",
          "Participez à des groupes d'étude où vous présentez des diapositives ou écrivez sur un tableau tout en parlant."
        ]
      },
      'VK': {
        title: 'Apprenant Visuel-Kinesthésique',
        desc: "Vous apprenez mieux lorsque les repères visuels sont combinés avec de la pratique concrète. Vous excellez dans la construction à partir de schémas, le visionnage de tutoriels suivi immédiatement d'un essai pratique, et la schématisation de vos idées.",
        tips: [
          "Regardez des démonstrations visuelles d'un geste technique et reproduisez-le immédiatement en pratique.",
          "Esquissez des diagrammes, écrivez sur un tableau et prenez des notes physiques pour rester actif.",
          "Utilisez des cartes de couleur ou des tableaux interactifs pour trier visuellement les informations.",
          "Profitez des pauses pour dessiner des concepts ou construire des modèles physiques de théories."
        ]
      },
      'AK': {
        title: 'Apprenant Auditif-Kinesthésique',
        desc: "Vous assimilez le mieux les informations en parlant tout en agissant. Vous appréciez les travaux de groupe pratiques, les explications verbales en cours d'exercice et les discussions de projet en marchant.",
        tips: [
          "Marchez ou bougez dans la pièce tout en lisant vos notes à voix haute ou en écoutant des audios.",
          "Expliquez les étapes verbalement à vous-même ou à d'autres tout en les réalisant en pratique.",
          "Utilisez la dictée vocale pour enregistrer vos idées tout en marchant.",
          "Prenez part à des débats animés, discutez de sujets pendant une activité physique légère ou jouez des rôles."
        ]
      },
      'VAK': {
        title: 'Apprenant Multimodal',
        desc: "Vous disposez d'un profil extrêmement polyvalent, avec une préférence égale pour les modes visuel, auditif et kinesthésique ! C'est un atout majeur, car vous vous adaptez facilement à tout type d'environnement ou de cours.",
        tips: [
          "Traitez un sujet en trois temps : examinez les schémas (V), parlez-en (A), puis pratiquez-le ou écrivez-le (K).",
          "Variez souvent vos méthodes d'étude pour maintenir votre cerveau en éveil et éviter la fatigue.",
          "Adaptez votre méthode au sujet (par ex. des cartes visuelles en histoire, des débats en littérature, des travaux pratiques en sciences).",
          "Profitez de toutes les ressources disponibles : vidéos, cours magistraux, fiches pratiques, etc."
        ]
      }
    },
    questions: [
      { id: 1, question: "Lorsque j'utilise un nouvel équipement, généralement :", options: [ { text: "je lis d'abord le mode d'emploi", type: "V" }, { text: "j'écoute les explications de quelqu'un qui l'a déjà utilisé", type: "A" }, { text: "je me lance et j'apprends en l'utilisant", type: "K" } ] },
      { id: 2, question: "Quand j'ai besoin d'itinéraires pour voyager, généralement :", options: [ { text: "je regarde une carte", type: "V" }, { text: "je demande des instructions verbales", type: "A" }, { text: "je me fie à mon instinct ou j'utilise une boussole", type: "K" } ] },
      { id: 3, question: "Quand je cuisine un nouveau plat, j'aime :", options: [ { text: "suivre une recette écrite", type: "V" }, { text: "appeler un ami pour obtenir des explications", type: "A" }, { text: "suivre mon instinct et goûter en cuisinant", type: "K" } ] },
      { id: 4, question: "Si j'enseigne quelque chose de nouveau à quelqu'un, j'ai tendance à :", options: [ { text: "lui écrire des instructions", type: "V" }, { text: "lui donner une explication verbale", type: "A" }, { text: "faire une démonstration d'abord, puis le laisser essayer", type: "K" } ] },
      { id: 5, question: "J'ai tendance à dire :", options: [ { text: "regarde comment je fais", type: "V" }, { text: "écoute mon explication", type: "A" }, { text: "essaie toi-même", type: "K" } ] },
      { id: 6, question: "Pendant mes loisirs, j'aime le plus :", options: [ { text: "aller dans des musées et des galeries", type: "V" }, { text: "écouter de la musique et discuter avec des amis", type: "A" }, { text: "faire du sport ou du bricolage", type: "K" } ] },
      { id: 7, question: "Quand j'achète des vêtements, j'ai tendance à :", options: [ { text: "imaginer à quoi ils ressembleraient sur moi", type: "V" }, { text: "en discuter avec le personnel du magasin", type: "A" }, { text: "les essayer et les tester", type: "K" } ] },
      { id: 8, question: "Quand je choisis des vacances, généralement :", options: [ { text: "je lis beaucoup de brochures", type: "V" }, { text: "j'écoute les recommandations d'amis", type: "A" }, { text: "je m'imagine sur place", type: "K" } ] },
      { id: 9, question: "Si j'achetais une nouvelle voiture, je :", options: [ { text: "lirais des avis dans les journaux et magazines", type: "V" }, { text: "discuterais de mes besoins avec mes amis", type: "A" }, { text: "testerais de nombreux modèles différents", type: "K" } ] },
      { id: 10, question: "Quand j'apprends une nouvelle compétence, je suis le plus à l'aise :", options: [ { text: "en regardant ce que fait l'enseignant", type: "V" }, { text: "en discutant avec l'enseignant de ce que je dois faire", type: "A" }, { text: "en essayant par moi-même et en apprenant sur le tas", type: "K" } ] },
      { id: 11, question: "Si je choisis un plat sur un menu, j'ai tendance à :", options: [ { text: "imaginer à quoi ressemblera le plat", type: "V" }, { text: "peser les options dans ma tête ou en parler avec mon partenaire", type: "A" }, { text: "imaginer le goût qu'aura la nourriture", type: "K" } ] },
      { id: 12, question: "Quand j'écoute un groupe de musique, je ne peux pas m'empêcher de :", options: [ { text: "regarder les membres du groupe et le public", type: "V" }, { text: "écouter les paroles et le rythme", type: "A" }, { text: "bouger en rythme avec la musique", type: "K" } ] },
      { id: 13, question: "Quand je me concentre, le plus souvent :", options: [ { text: "je me focalise sur les mots ou les images devant moi", type: "V" }, { text: "je pèse le problème et les solutions dans ma tête", type: "A" }, { text: "je bouge beaucoup, manipule des stylos ou touche des objets", type: "K" } ] },
      { id: 14, question: "Je choisis des meubles pour la maison parce que j'aime :", options: [ { text: "leurs couleurs et leur apparence", type: "V" }, { text: "les descriptions données par les vendeurs", type: "A" }, { text: "leurs textures et leur sensation au toucher", type: "K" } ] },
      { id: 15, question: "Mon premier souvenir est lié au fait de :", options: [ { text: "regarder quelque chose", type: "V" }, { text: "s'entendre parler", type: "A" }, { text: "faire quelque chose", type: "K" } ] },
      { id: 16, question: "Quand je suis anxieux, je :", options: [ { text: "visualise les pires scénarios possibles", type: "V" }, { text: "rumine dans ma tête ce qui m'inquiète le plus", type: "A" }, { text: "ne peux pas tenir en place, gigote et bouge constamment", type: "K" } ] },
      { id: 17, question: "Je me sens particulièrement connecté aux autres grâce à :", options: [ { text: "leur apparence", type: "V" }, { text: "ce qu'ils me disent", type: "A" }, { text: "ce qu'ils me font ressentir", type: "K" } ] },
      { id: 18, question: "Quand je dois réviser pour un examen, généralement :", options: [ { text: "j'écris beaucoup de fiches de révision et dessine des schémas", type: "V" }, { text: "je relis mes notes à haute voix, seul ou avec d'autres", type: "A" }, { text: "je m'imagine faire le mouvement ou créer la formule", type: "K" } ] },
      { id: 19, question: "Si j'explique quelque chose à quelqu'un, j'ai tendance à :", options: [ { text: "lui montrer ce que je veux dire", type: "V" }, { text: "lui expliquer de différentes manières jusqu'à ce qu'il comprenne", type: "A" }, { text: "l'encourager à essayer et le guider verbalement pendant qu'il le fait", type: "K" } ] },
      { id: 20, question: "J'aime vraiment :", options: [ { text: "regarder des films, faire de la photo, regarder des œuvres d'art ou observer les gens", type: "V" }, { text: "écouter de la musique, la radio ou discuter avec des amis", type: "A" }, { text: "faire du sport, déguster des plats raffinés et des vins, ou danser", type: "K" } ] },
      { id: 21, question: "Je passe la majeure partie de mon temps libre à :", options: [ { text: "regarder la télévision", type: "V" }, { text: "discuter avec des amis", type: "A" }, { text: "faire du sport ou fabriquer des choses", type: "K" } ] },
      { id: 22, question: "Lorsque je contacte une nouvelle personne pour la première fois, généralement :", options: [ { text: "j'organise une rencontre en face à face", type: "V" }, { text: "je lui parle au téléphone", type: "A" }, { text: "je propose de nous réunir autour d'une activité ou d'un repas", type: "K" } ] },
      { id: 23, question: "La première chose pe laquelle je me focalise chez les gens, c'est :", options: [ { text: "leur look et leurs vêtements", type: "V" }, { text: "le son de leur voix et leur façon de parler", type: "A" }, { text: "leur posture et leurs mouvements", type: "K" } ] },
      { id: 24, question: "Si je suis en colère, j'ai tendance à :", options: [ { text: "rejouer en boucle dans ma tête ce qui m'a contrarié", type: "V" }, { text: "hausser le ton et dire ce que je ressens", type: "A" }, { text: "taper du pied, claquer les portes et manifester physiquement ma colère", type: "K" } ] },
      { id: 25, question: "Je trouve plus facile de me souvenir des :", options: [ { text: "visages", type: "V" }, { text: "noms", type: "A" }, { text: "choses que j'ai faites", type: "K" } ] },
      { id: 26, question: "Je pense que l'on peut savoir si quelqu'un ment si :", options: [ { text: "il évite votre regard", type: "V" }, { text: "sa voix change", type: "A" }, { text: "je ressens de mauvaises ondes", type: "K" } ] },
      { id: 27, question: "Quand je retrouve un vieil ami :", options: [ { text: "je dis « c'est super de te voir ! »", type: "V" }, { text: "je dis « c'est super d'avoir de tes nouvelles ! »", type: "A" }, { text: "je lui fais une accolade ou lui serre la main", type: "K" } ] },
      { id: 28, question: "Je me souviens mieux des choses en :", options: [ { text: "prenant des notes ou en gardant des documents imprimés", type: "V" }, { text: "les répétant à haute voix ou dans ma tête", type: "A" }, { text: "pratiquant l'activité ou en m'imaginant en train de la faire", type: "K" } ] },
      { id: 29, question: "Si je dois me plaindre d'un produit défectueux, je préfère :", options: [ { text: "écrire une lettre ou un e-mail", type: "V" }, { text: "réclamer par téléphone", type: "A" }, { text: "rapporter l'article au magasin ou le renvoyer", type: "K" } ] },
      { id: 30, question: "J'ai tendance à dire :", options: [ { text: "je vois ce que tu veux dire", type: "V" }, { text: "j'entends ce que tu dis", type: "A" }, { text: "je comprends ce que tu ressens", type: "K" } ] }
    ]
  }
};
