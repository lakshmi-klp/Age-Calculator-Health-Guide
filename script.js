document.addEventListener('DOMContentLoaded', () => {
    const calculateButton = document.getElementById('calculateButton');
    if (calculateButton) {
        calculateButton.addEventListener('click', calculateAge);
    } else {
        console.error('Calculate button not found.');
    }
});


function calculateAge() {
    const birthdateInput = document.getElementById('birthdate').value;
    let lang = document.getElementById('language').value || 'en';

    if (!['en', 'te', 'both'].includes(lang)) {
        console.warn('Invalid language selection, defaulting to English.');
        lang = 'en';
    }

    const birthdate = new Date(birthdateInput);
    if (!birthdate || isNaN(birthdate)) {
        alert(lang === 'en' ? 'Please enter a valid birthdate.' : 'దయచేసి సరైన పుట్టిన తేదీని ఎంటర్ చేయండి.');
        return;
    }

    const today = new Date();
    let age = today.getFullYear() - birthdate.getFullYear();
    const monthDiff = today.getMonth() - birthdate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdate.getDate())) {
        age--;
    }

    if (age < 0) {
        alert(lang === 'en' ? 'Birthdate cannot be in the future.' : 'పుట్టిన తేదీ భవిష్యత్తులో ఉండకూడదు.');
        return;
    }


    let category, food, yoga, workout, water, sleep, nutrients, disadvantages;

    if (age <= 1) {
        category = { en: 'Infant (0-1 year)', te: 'శిశువు (0-1 సంవత్సరం)' };
       food = {
      en: [
        'Breast milk or formula: 6-8 feeds/day (120-150 ml each) to provide complete nutrition 🍼',
        'From 6 months, introduce pureed fruits like mashed banana, apple (2-3 tsp, 1-2 times/day) for vitamins 🍎',
        'Pureed veggies like carrots, peas (1-2 tbsp with milk) to support growth and digestion 🥕',
        'Iron-fortified rice cereal (1 tbsp mixed with milk, once daily) to boost brain development 🥣',
        'Avoid honey, nuts, grapes, popcorn to prevent choking or allergies; always cut food into tiny pieces 🚫',
        'Wash hands, sterilize bottles, spoons to avoid infections; feed in a calm environment 🧼',
        'Offer small portions to test tolerance; watch for rashes or discomfort to identify allergies 👶'
      ],
      te: [
        'తల్లి పాలు లేదా ఫార్ములా: రోజుకు 6-8 సార్లు (120-150 ml) పూర్తి పోషణ కోసం 🍼',
        '6 నెలల నుండి, అరటి, ఆపిల్ పేస్ట్ (2-3 tsp, రోజుకు 1-2 సార్లు) విటమిన్ల కోసం 🍎',
        'క్యారెట్, బఠానీలా కూరగాయల పేస్ట్ (1-2 tbsp పాలతో) ఎదుగుదల, జీర్ణం కోసం 🥕',
        'ఇనుము బియ్యం సీరియల్ (1 tbsp పాలతో, రోజుకు ఒకసారి) మెదడు అభివృద్ధి కోసం 🥣',
        'తేనె, గింజలు, ద్రాక్ష, పాప్‌కార్న్ గొంతు, అలర్జీల కోసం ఇవ్వొద్దు; ఆహారం చిన్న ముక్కలుగా 🚫',
        'చేతులు కడుక్కో, బాటిల్స్, స్పూన్లు శుభ్రం చేయండి; శాంతంగా తినిపించండి 🧼',
        'చిన్న భాగాలు ఇచ్చి సహనం పరీక్షించండి; దద్దుర్లు, అసౌకర్యం అలర్జీలను గమనించండి 👶'
      ]
    };
    yoga = {
      en: [
        'No formal yoga; gentle movements to build strength and coordination 🧸',
        'Tummy time: 5-10 min, 2-3 times/day on a soft mat to strengthen neck, shoulders 🍼',
        'Hold baby’s hands to practice sitting or rolling (5 min/day); supports motor skills 🎾',
        'Encourage reaching for colorful toys to improve hand-eye coordination; always supervise 👶',
        'Stop if baby is fussy or tired to avoid overstimulation; keep sessions short (5-10 min) 😴',
        'Use a calm, safe space with no sharp objects; ensure baby is comfortable and happy 😊'
      ],
      te: [
        'ఫార్మల్ యోగా వద్దు; బలం, కోఆర్డినేషన్ కోసం మృదువైన కదలికలు 🧸',
        'టమ్మీ టైమ్: 5-10 నిమిషాలు, రోజుకు 2-3 సార్లు మృదువైన చాపపై 🍼',
        'బిడ్డ చేతులు పట్టి కూర్చోవడం, రోలింగ్ (5 నిమిషాలు/రోజు); మోటార్ స్కిల్స్ 🎾',
        'రంగు బొమ్మల వైపు చేరడం చేతి-కంటి కోఆర్డినేషన్ కోసం; ఎల్లప్పుడూ గమనించండి 👶',
        'బిడ్డ చిరాకు, అలసిపోతే ఆపండి; సెషన్స్ చిన్నవిగా (5-10 నిమిషాలు) 😴',
        'శాంతమైన, సురక్షిత స్థలం; పదునైన వస్తువులు లేకుండా, బిడ్డ సౌకర్యంగా ఉండాలి 😊'
      ]
    };
    workout = {
      en: [
        '30-60 min/day active play: rolling, crawling, or reaching to build muscles 🐣',
        'Use soft mats, toys in safe spaces to encourage exploration (10-15 min sessions) 🎲',
        'Support milestones like crawling (6-9 months) with toys placed slightly out of reach 🧸',
        'No forced movements; follow baby’s pace to avoid stress or minor injuries 🚫',
        'Short, fun sessions to keep baby engaged; stop if signs of tiredness appear 😊',
        'Ensure room is baby-proofed; remove hazards like cords or small objects 👶'
      ],
      te: [
        '30-60 నిమిషాలు ఆక్టివ్ ఆట: రోలింగ్, క్రాలింగ్, కండరాల కోసం 🐣',
        'మృదువైన చాపలు, బొమ్మలతో సురక్షిత స్థలంలో (10-15 నిమిషాల సెషన్స్) 🎲',
        'క్రాలింగ్ (6-9 నెలలు) మైలురాళ్లను బొమ్మలతో సపోర్ట్ చేయండి 🧸',
        'బలవంతంగా కదలికలు వద్దు; బిడ్డ వేగం ఫాలో అవ్వండి 🚫',
        'చిన్న, సరదా సెషన్స్; అలసట సంకేతాలు కనిపిస్తే ఆపండి 😊',
        'గది బిడ్డకు సురక్షితంగా ఉండాలి; తాళ్లు, చిన్న వస్తువులు తొలగించండి 👶'
      ]
    };
    water = {
      en: [
        '0.5-0.8 liters/day from breast milk or formula; no extra water before 6 months 💧',
        'After 6 months, offer 50-100 ml sips with solids in a small cup, 2-3 times/day 🥤',
        'Watch for dehydration: dry lips, fewer wet diapers (less than 6/day), sunken eyes 👶',
        'Too much water can cause hyponatremia (low sodium); always consult pediatrician 👩‍⚕️',
        'Use clean, boiled water; avoid sugary drinks to maintain baby’s health 🚫'
      ],
      te: [
        '0.5-0.8 లీటర్లు తల్లి పాలు/ఫార్ములా నుండి; 6 నెలల ముందు అదనపు నీరు వద్దు 💧',
        '6 నెలల తర్వాత, సాలిడ్స్‌తో 50-100 ml చిన్న కప్పులో, 2-3 సార్లు/రోజు 🥤',
        'డీహైడ్రేషన్: పొడి పెదవులు, తక్కువ డైపర్లు (<6/రోజు), కళ్లు పడిపోవడం 👶',
        'ఎక్కువ నీరు హైపోనాట్రేమియా (తక్కువ సోడియం) కలిగిస్తుంది; డాక్టర్‌ను అడగండి 👩‍⚕️',
        'శుభ్రమైన, ఉడికించిన నీరు; చక్కెర పానీయాలు ఆరోగ్యం కోసం వద్దు 🚫'
      ]
    };
    sleep = {
      en: [
        '14-17 hours/day, including 3-4 naps (2-4 hours each) for growth and brain health 😴',
        'Create a routine: dim lights, soft lullaby, gentle rocking 30 min before sleep 🌙',
        'Use a firm crib with no pillows, blankets to prevent suffocation; back-sleeping only 🛌',
        'Keep room cool (20-22°C), dark, quiet; use white noise if needed for calm 💤',
        'Avoid overstimulation before bed (screens, loud toys); check for hunger or discomfort 👶',
        'Monitor for irregular sleep patterns; consult doctor if baby struggles to sleep 😩'
      ],
      te: [
        '14-17 గంటలు/రోజు, 3-4 నిద్రలు (2-4 గంటలు) ఎదుగుదల, మెదడు ఆరోగ్యం కోసం 😴',
        'రొటీన్: లైట్లు తగ్గించి, లాలిపాట, నిద్రకు 30 నిమిషాల ముందు ఊ‌పడం 🌙',
        'గట్టి క్రిబ్, దిండు, దుప్పటి లేకుండా; వీపుపై నిద్ర మాత్రమే 🛌',
        'గది చల్లగా (20-22°C), చీకటిగా, నిశ్శబ్దంగా; వైట్ నాయిస్ ఉపయోగించండి 💤',
        'నిద్రకు ముందు స్క్రీన్స్, బిగ్గరగా బొమ్మలు వద్దు; ఆకలి లేదా అసౌకర్యం చూడండి 👶',
        'అసాధారణ నిద్ర నమూనాలు గమనించండి; నిద్ర సమస్య ఉంటే డాక్టర్‌ను అడగండి 😩'
      ]
    };
    nutrients = {
      en: [
        'Calories: 600-700 kcal/day based on weight for energy and growth 🍽️',
        'Carbohydrates: 60-80g from cereals, pureed fruits to fuel activity 🥞',
        'Vitamin A (400μg): Supports vision, immunity; from carrots, milk; deficiency causes night blindness 💊',
        'Vitamin D (400 IU): For strong bones; from formula, 10 min safe sun exposure; deficiency leads to rickets ☀️',
        'Iron (11mg): For brain development; from cereals, pureed meats; low iron causes anemia, fatigue 🦴',
        'Calcium (700mg): For teeth, bones; from milk, yogurt; deficiency weakens bones 🧀',
        'Avoid supplements unless prescribed; excess can harm liver, kidneys 👩‍⚕️'
      ],
      te: [
        'కేలరీలు: 600-700 kcal/రోజు, బరువు ఆధారంగా శక్తి, ఎదుగుదల కోసం 🍽️',
        'కార్బోహైడ్రేట్స్: 60-80g సీరియల్స్, పండ్ల పేస్ట్ నుండి 🥞',
        'విటమిన్ A (400μg): చూపు, రోగనిరోధక శక్తి; క్యారెట్, పాలు; లోపం రాత్రి గుడ్డితనం 💊',
        'విటమిన్ D (400 IU): బలమైన ఎముకలు; ఫార్ములా, 10 నిమిషాల ఎండ; లోపం రికెట్స్ ☀️',
        'ఇనుము (11mg): మెదడు అభివృద్ధి; సీరియల్స్, మాంసం పేస్ట్; తక్కువ ఇనుము రక్తహీనత, అలసట 🦴',
        'కాల్షియం (700mg): దంతాలు, ఎముకలు; పాలు, పెరుగు; లోపం ఎముకలను బలహీనపరుస్తుంది 🧀',
        'సప్లిమెంట్స్ డాక్టర్ సలహా లేకుండా వద్దు; ఎక్కువ లివర్, కిడ్నీలకు హాని 👩‍⚕️'
      ]
    };
    disadvantages = {
      en: [
        'Overfeeding: Leads to obesity, colic, frequent spitting up, long-term diabetes risk 😓',
        'Excess water: Causes hyponatremia (low sodium), leading to seizures, lethargy; fatal in severe cases 🚫',
        'Forced play: Risks stress, developmental delays, minor injuries like bruises 😥',
        'Excess vitamins: Toxicity (e.g., Vitamin A causes nausea, liver damage); always consult doctor ⚠️',
        'Poor hygiene: Feeding with unsterilized tools causes infections like diarrhea, fever 🧼',
        'Ignoring allergies: Introducing nuts or honey too early risks severe reactions, breathing issues 👶',
        'Overstimulation: Too much activity before sleep causes poor rest, irritability 😴'
      ],
      te: [
        'ఎక్కువ ఆహారం: ఊబకాయం, కడుపు నొప్పి, తరచూ వాంతులు, దీర్ఘకాల డయాబెటిస్ రిస్క్ 😓',
        'ఎక్కువ నీరు: హైపోనాట్రేమియా (తక్కువ సోడియం), మూర్ఛలు, నీరసం; తీవ్రంగా ప్రాణాంతకం 🚫',
        'బలవంతంగా ఆట: ఒత్తిడి, అభివృద్ధి ఆలస్యం, చిన్న గాయాలు 😥',
        'ఎక్కువ విటమిన్లు: టాక్సిసిటీ (విటమిన్ A వికారం, లివర్ డ్యామేజ్); డాక్టర్‌ను అడగండి ⚠️',
        'పరిశుభ్రత లేకపోవడం: శుభ్రం చేయని సామాన్లతో తినిపించడం వల్ల డయేరియా, జ్వరం 🧼',
        'అలర్జీలను పట్టించుకోకపోవడం: తొందరగా గింజలు, తేనె శ్వాస సమస్యలను కలిగిస్తాయి 👶',
        'అతిగా ఉత్తేజం: నిద్రకు ముందు ఎక్కువ ఆటలు తక్కువ విశ్రాంతి, చిరాకును కలిగిస్తాయి 😴'
      ]
    };
    quote = { en: 'A healthy start today ensures a bright future tomorrow.', te: 'ఈ రోజు ఆరోగ్యకరమైన ప్రారంభం రేపటి ఉజ్వల భవిష్యత్తును నిర్ధారిస్తుంది.' };
    } else if (age <= 4) {
        category = { en: 'Toddler (2-4 years)', te: 'పసిపిల్లలు (2-4 సంవత్సరాలు)' };
        food = {
      en: [
        'Whole grains: 1 small bowl rice, oats porridge (100-150g/day) for sustained energy 🍚',
        'Proteins: 1 boiled egg, 2 tbsp mashed dal, 50g yogurt for muscle growth 🍗',
        'Fruits: 1/2 banana, 5-6 berries, 1 tbsp mango puree, 1-2 times/day for vitamins 🍎',
        'Veggies: 2-3 tbsp cooked carrots, spinach in dal, mixed in rice for fiber 🥕',
        'Offer 3 meals, 2 snacks/day; small portions (1/4 adult size) to avoid overeating 🥣',
        'Avoid choking hazards: Cut grapes into quarters, no whole nuts; supervise eating 👧',
        'Low sugar: Limit sweets like laddus to 1 small piece/day to prevent cavities, obesity 🚫',
        'Hygiene: Wash hands, veggies; cook thoroughly to kill germs; eat as a family 🧼'
      ],
      te: [
        'పూర్తి ధాన్యాలు: 1 చిన్న గిన్నె బియ్యం, ఓట్స్ గంజి (100-150g/రోజు) శక్తి కోసం 🍚',
        'ప్రోటీన్లు: 1 ఉడికిన గుడ్డు, 2 tbsp పప్పు, 50g పెరుగు కండరాల ఎదుగుదలకు 🍗',
        'పండ్లు: 1/2 అరటి, 5-6 బెర్రీలు, 1 tbsp మామిడి పేస్ట్, 1-2 సార్లు/రోజు 🍎',
        'కూరగాయలు: 2-3 tbsp ఉడికిన క్యారెట్, పప్పులో పాలకూర, బియ్యంతో ఫైబర్ 🥕',
        '3 భోజనాలు, 2 స్నాక్స్/రోజు; చిన్న భాగాలు (1/4 పెద్దవారి సైజు) 🥣',
        'గొంతు ఆపే ఆహారాలు: ద్రాక్షను 4 ముక్కలుగా కోయండి, గింజలు వద్దు; గమనించండి 👧',
        'తక్కువ చక్కెర: లడ్డూ వంటి స్వీట్స్ 1 చిన్న ముక్క/రోజు, కావిటీస్, ఊబకాయం 🚫',
        'పరిశుభ్రత: చేతులు, కూరగాయలు కడగండి; బాగా ఉడికించి, కుటుంబంతో తినండి 🧼'
      ]
    };
    yoga = {
      en: [
        'No formal yoga; playful movements to build balance, flexibility, and fun 🧸',
        'Animal poses: Cat-Cow (arch and round back, 5 times, 10-15 min/day) for spine health 🐱',
        'Balance games: Stand on one foot like Tree Pose (5-10 sec/side) to improve focus 🌳',
        'Use music or stories to make poses fun; involve parents for engagement 🎶',
        'Keep sessions short (10-15 min) to avoid boredom; stop if child is uninterested 😊',
        'Ensure a soft surface (mat, carpet) to prevent falls; supervise to avoid strain 🚫'
      ],
      te: [
        'ఫార్మల్ యోగా వద్దు; బ్యాలెన్స్, ఫ్లెక్సిబిలిటీ కోసం ఆటల కదలికలు 🧸',
        'జంతు భంగిమలు: క్యాట్-కౌ (వీపు వంచి, 5 సార్లు, 10-15 నిమ/రోజు) వెన్నెముక కోసం 🐱',
        'బ్యాలెన్స్ గేమ్స్: ట్రీ పోజ్ లా ఒక కాలు మీద నిలబడండి (5-10 sec/వైపు) 🌳',
        'సంగీతం, కథలతో భంగిమలు సరదాగా; తల్లిదండ్రులతో ఆడండి 🎶',
        'సెషన్స్ చిన్నవి (10-15 నిమిషాలు) విసుగు రాకుండా; ఆసక్తి లేకపోతే ఆపండి 😊',
        'మృదువైన ఉపరితలం (మాట్, కార్పెట్); పడకుండా, ఒత్తిడి లేకుండా గమనించండి 🚫'
      ]
    };
    workout = {
      en: [
        '1-2 hours/day active play: running, jumping, climbing slides at park for strength 🏃',
        'Ball games: Kicking a soft ball (10-15 min) to improve coordination ⚽',
        'Obstacle course: Crawl under chairs, jump over cushions (15 min) for motor skills 🧸',
        'No intense exercise; let child choose activities to avoid overexertion 🚫',
        'Break into 15-20 min sessions to maintain energy; ensure outdoor play for vitamin D ☀️',
        'Supervise to prevent falls; use safe, open spaces with no sharp edges 👧'
      ],
      te: [
        '1-2 గంటలు/రోజు ఆక్టివ్ ఆట: పరుగు, దూకడం, పార్క్ స్లైడ్స్ ఎక్కడం 🏃',
        'బాల్ గేమ్స్: మృదువైన బంతిని తన్నడం (10-15 నిమిషాలు) కోఆర్డినేషన్ కోసం ⚽',
        'అడ్డంకుల కోర్స్: కుర్చీల కింద గుంగడం, దిండ్లపై దూకడం (15 నిమిషాలు) 🧸',
        'తీవ్రమైన వ్యాయామం వద్దు; పిల్లలు ఎంచుకున్న ఆటలు చేయండి 🚫',
        '15-20 నిమిష సెషన్స్‌లో విభజించండి; విటమిన్ D కోసం ఆరుబయట ఆడండి ☀️',
        'పడకుండా గమనించండి; పదునైన అంచులు లేని సురక్షిత స్థలాలు 👧'
      ]
    };
    water = {
      en: [
        '0.8-1.2 liters/day; increase to 1.5 liters if active or in hot weather 💧',
        'Offer water in colorful sippy cups every 1-2 hours (100-150 ml) to encourage drinking 🥤',
        'Signs of dehydration: Dry mouth, less urine, crankiness; offer water immediately 👶',
        'Limit juice to 100 ml/day to avoid sugar overload; no soda or caffeinated drinks 🚫',
        'Use clean, filtered water; teach child to drink slowly to avoid choking 🧼'
      ],
      te: [
        '0.8-1.2 లీటర్లు/రోజు; ఆక్టివ్ లేదా వేడి వాతావరణంలో 1.5 లీటర్లు 💧',
        'ప్రతి 1-2 గంటలకు రంగు సిప్పీ కప్పులలో నీరు (100-150 ml) ఇవ్వండి 🥤',
        'డీహైడ్రేషన్ సంకేతాలు: నోరు ఆరడం, తక్కువ మూత్రం, చిరాకు; వెంటనే నీరు ఇవ్వండి 👶',
        'జ్యూస్ 100 ml/రోజు తగ్గించండి; సోడా, కెఫీన్ పానీయాలు వద్దు 🚫',
        'శుభ్రమైన, ఫిల్టర్ చేసిన నీరు; నెమ్మదిగా తాగడం నేర్పండి 🧼'
      ]
    };
    sleep = {
      en: [
        '10-13 hours/night, 1-2 naps (1-2 hours each) for growth and learning 😴',
        'Bedtime routine: Bath, story, dim lights 30 min before sleep to signal rest 🌙',
        'Keep bedroom cool (20-22°C), dark, quiet; use a nightlight if needed 🛌',
        'No screens 1 hour before bed to avoid sleep disruption; read a book instead 📚',
        'Ensure child feels secure; check for hunger, wet diaper before sleep 👶',
        'If sleep issues persist (e.g., nightmares), consult pediatrician for guidance 😩'
      ],
      te: [
        '10-13 గంటలు/రాత్రి, 1-2 నిద్రలు (1-2 గంటలు) ఎదుగుదల, నేర్చుకోవడం కోసం 😴',
        'నిద్ర రొటీన్: స్నానం, కథ, లైట్లు తగ్గించి 30 నిమిషాల ముందు 🌙',
        'బెడ్‌రూమ్ చల్లగా (20-22°C), చీకటిగా, నిశ్శబ్దంగా; నైట్‌లైట్ ఉపయోగించండి 🛌',
        'నిద్రకు 1 గంట ముందు స్క్రీన్స్ వద్దు; బదులుగా పుస్తకం చదవండి 📚',
        'పిల్లలు సురక్షితంగా ఫీల్ అవ్వాలి; ఆకలి, తడి డైపర్ చూడండి 👶',
        'నిద్ర సమస్యలు (ఉదా., పీడకలలు) ఉంటే, డాక్టర్ సలహా తీసుకోండి 😩'
      ]
    };
    nutrients = {
      en: [
        'Calories: 1000-1500 kcal/day based on activity for energy and growth 🍽️',
        'Carbohydrates: 100-150g from whole grains, fruits, veggies for fuel 🥞',
        'Proteins: 15-30g/day from eggs, dal, chicken to build muscles 🦴',
        'Vitamin C (15-50mg): For immunity, wound healing; from oranges, tomatoes 🍊',
        'Vitamin D (600 IU): For bones, teeth; from milk, sun exposure; deficiency causes weak bones ☀️',
        'Calcium (700mg): For strong bones; from yogurt, milk; low calcium risks fractures 🧀',
        'Iron (7-10mg): For energy; from dal, spinach; deficiency causes tiredness 😓',
        'Avoid supplements unless doctor advises; excess can harm digestion, kidneys 👩‍⚕️'
      ],
      te: [
        'కేలరీలు: 1000-1500 kcal/రోజు, ఆక్టివిటీ ఆధారంగా శక్తి, ఎదుగుదల కోసం 🍽️',
        'కార్బోహైడ్రేట్స్: 100-150g పూర్తి ధాన్యాలు, పండ్లు, కూరగాయల నుండి 🥞',
        'ప్రోటీన్లు: 15-30g/రోజు గుడ్లు, పప్పు, చికెన్ నుండి కండరాలకు 🦴',
        'విటమిన్ C (15-50mg): రోగనిరోధక శక్తి, గాయం మానడం; నారింజ, టమాటోల నుండి 🍊',
        'విటమిన్ D (600 IU): ఎముకలు, దంతాలు; పాలు, ఎండ; లోపం ఎముకలను బలహీనపరుస్తుంది ☀️',
        'కాల్షియం (700mg): బలమైన ఎముకలు; పెరుగు, పాలు; తక్కువ కాల్షియం విరిగే రిస్క్ 🧀',
        'ఇనుము (7-10mg): శక్తి కోసం; పప్పు, పాలకూర; లోపం అలసట 😓',
        'సప్లిమెంట్స్ డాక్టర్ సలహా లేకుండా వద్దు; ఎక్కువ జీర్ణం, కిడ్నీలకు హాని 👩‍⚕️'
      ]
    };
    disadvantages = {
      en: [
        'Overfeeding: Causes weight gain, digestive issues (bloating, constipation), diabetes risk 😓',
        'Excess water: Leads to electrolyte imbalance, nausea, confusion; rare but serious 🚫',
        'Overexertion: Too much play causes fatigue, muscle strain, minor injuries like sprains 😥',
        'Excess supplements: Risks toxicity (e.g., Vitamin D causes kidney stones); consult doctor ⚠️',
        'Poor hygiene: Unwashed hands, veggies cause diarrhea, stomach infections 🧼',
        'Too much sugar: Leads to cavities, obesity, hyperactivity, poor focus 😩',
        'Ignoring choking hazards: Whole grapes, nuts risk choking; always supervise eating 👶',
        'Overstimulation: Excessive activity before bed causes poor sleep, crankiness 😴'
      ],
      te: [
        'ఎక్కువ ఆహారం: బరువు పెరుగుట, జీర్ణ సమస్యలు (ఉబ్బరం, మలబద్ధకం), డయాబెటిస్ రిస్క్ 😓',
        'ఎక్కువ నీరు: ఎలక్ట్రోలైట్ అసమతుల్యత, వికారం, గందరగోళం; అరుదు కానీ తీవ్రం 🚫',
        'అతిగా ఆట: అలసట, కండరాల ఒత్తిడి, చిన్న గాయాలు 😥',
        'ఎక్కువ సప్లిమెంట్స్: టాక్సిసిటీ (విటమిన్ D కిడ్నీ రాళ్లు); డాక్టర్‌ను అడగండి ⚠️',
        'పరిశుభ్రత లేకపోవడం: కడగని చేతులు, కూరగాయలు డయేరియా, కడుపు ఇన్ఫెక్షన్లు 🧼',
        'ఎక్కువ చక్కెర: కావిటీస్, ఊబకాయం, హైపర్ఆక్టివిటీ, తక్కువ దృష్టి 😩',
        'గొంతు ఆపే ఆహారాలు: ద్రాక్ష, గింజలు గొంతు రిస్క్; ఎల్లప్పుడూ గమనించండి 👶',
        'అతిగా ఉత్తేజం: నిద్రకు ముందు ఎక్కువ ఆటలు తక్కువ నిద్ర, చిరాకు 😴'
      ]
    };
     quote = { en: 'Small steps today lead to a lifetime of health.', te: 'ఈ రోజు చిన్న అడుగులు జీవితకాల ఆరోగ్యానికి దారితీస్తాయి.' };
    } else if (age <= 12) {
        category = { en: 'Child (5-12 years)', te: 'పిల్లలు (5-12 సంవత్సరాలు)' };
        food = {
      en: [
        'Whole grains: 1-2 cups rice, 1 bowl oats, 2 rotis/day for energy and fiber 🍚',
        'Proteins: 1 egg, 3 tbsp dal, 100g chicken, 1 cup milk for growth 🍗',
        'Fruits: 1 apple, 10 berries, 1 orange/day for vitamins, immunity 🍎',
        'Veggies: 1/2 cup broccoli, carrots, spinach in dal or curry for digestion 🥕',
        '3 meals, 2 snacks/day; portion size 1/3 adult serving to avoid overeating 🥣',
        'Limit sugar: 1 small sweet/day (e.g., jalebi) to prevent cavities, obesity 🚫',
        'Dairy: 1 cup milk, 50g yogurt for calcium, strong bones; low-fat if overweight 🧀',
        'Hygiene: Wash hands, fruits, veggies; cook food well to avoid stomach bugs 🧼'
      ],
      te: [
        'పూర్తి ధాన్యాలు: 1-2 కప్పుల బియ్యం, 1 గిన్నె ఓట్స్, 2 రొట్టెలు/రోజు 🍚',
        'ప్రోటీన్లు: 1 గుడ్డు, 3 tbsp పప్పు, 100g చికెన్, 1 కప్పు పాలు 🍗',
        'పండ్లు: 1 ఆపిల్, 10 బెర్రీలు, 1 నారింజ/రోజు విటమిన్లు, రోగనిరోధక శక్తి 🍎',
        'కూరగాయలు: 1/2 కప్పు బ్రోకలీ, క్యారెట్, పప్పు లేదా కూరలో పాలకూర 🥕',
        '3 భోజనాలు, 2 స్నాక్స్/రోజు; భాగం 1/3 పెద్దవారి సైజు 🥣',
        'తక్కువ చక్కెర: 1 చిన్న స్వీట్/రోజు (జిలేబీ) కావిటీస్, ఊబకాయం 🚫',
        'డైరీ: 1 కప్పు పాలు, 50g పెరుగు కాల్షియం, బలమైన ఎముకలు; బరువు ఎక్కువైతే తక్కువ కొవ్వు 🧀',
        'పరిశుభ్రత: చేతులు, పండ్లు, కూరగాయలు కడగండి; ఆహారం బాగా ఉడికించండి 🧼'
      ]
    };
    yoga = {
      en: [
        'Simple yoga: 10-15 min/day to improve focus, flexibility, and calm mind 🧘‍♀️',
        'Tree Pose: Stand on one leg, other foot on thigh, hands up (10 sec/side) for balance 🌳',
        'Cat-Cow: On hands and knees, arch and round back (5-10 times) for spine health 🐱',
        'Use fun videos, group classes to keep child engaged; make it a game 🎶',
        'Ensure proper form to avoid strain; use a mat for comfort, safety 🚫',
        'Stop if child feels tired or bored; short sessions keep it enjoyable 😊'
      ],
      te: [
        'సింపుల్ యోగా: 10-15 నిమిషాలు/రోజు దృష్టి, సౌకర్యం, శాంత మనస్సు కోసం 🧘‍♀️',
        'ట్రీ పోజ్: ఒక కాలు మీద నిలబడి, మరొక కాలు తొడపై, చేతులు పైకి (10 sec/వైపు) 🌳',
        'క్యాట్-కౌ: చేతులు, మోకాళ్లపై, వీపు వంచి, గుండ్రంగా (5-10 సార్లు) 🐱',
        'సరదా వీడియోలు, గ్రూప్ క్లాస్‌లు; ఆటలా చేయండి 🎶',
        'సరైన ఫార్మ్‌తో ఒత్తిడి లేకుండా; మాట్‌తో సౌకర్యం, సురక్షితం 🚫',
        'పిల్లలు అలసిపోతే ఆపండి; చిన్న సెషన్స్ సరదాగా ఉంటాయి 😊'
      ]
    };
    workout = {
      en: [
        '60 min/day active play: Cycling, soccer, swimming for heart and muscle health 🏃',
        'Strength: 10 push-ups, 5 squats, climbing ropes (3 times/week) for endurance 💪',
        'Outdoor play: 30 min at park for vitamin D, mood boost; avoid hot afternoons ☀️',
        'No heavy weights; bodyweight exercises to prevent growth plate injuries 🚫',
        'Break into 15-20 min sessions; include stretching (5 min) to avoid stiffness 😊',
        'Supervise to ensure safety; use open spaces, check for hazards like uneven ground 👧'
      ],
      te: [
        '60 నిమిషాలు/రోజు ఆక్టివ్ ఆట: సైక్లింగ్, సాకర్, స్విమ్మింగ్ గుండె, కండరాల ఆరోగ్యం 🏃',
        'బలం: 10 పుష్-అప్‌లు, 5 స్క్వాట్స్, తాడు ఎక్కడం (వారానికి 3 సార్లు) 💪',
        'ఆరుబయట ఆట: 30 నిమిషాలు పార్క్‌లో విటమిన్ D, మూడ్ బూస్ట్; వేడి మధ్యాహ్నం లేకుండా ☀️',
        'హెవీ వెయిట్స్ వద్దు; బాడీవెయిట్ వ్యాయామాలు గ్రోత్ ప్లేట్ గాయాలు 🚫',
        '15-20 నిమిష సెషన్స్‌లో విభజించండి; స్ట్రెచింగ్ (5 నిమిషాలు) 😊',
        'సురక్షితంగా గమనించండి; ఓపెన్ స్పేస్‌లు, అసమాన గ్రౌండ్ హాజర్డ్స్ చెక్ చేయండి 👧'
      ]
    };
    water = {
      en: [
        '1-1.5 liters/day; 2 liters if active or in hot weather for hydration 💧',
        'Offer water every 1-2 hours (150-200 ml) in a reusable bottle for school 🥤',
        'Dehydration signs: Dry mouth, dark urine, tiredness; encourage sips immediately 👶',
        'No sugary drinks (soda, juice >100 ml/day) to prevent obesity, cavities 🚫',
        'Teach to drink slowly; use clean, filtered water to avoid infections 🧼'
      ],
      te: [
        '1-1.5 లీటర్లు/రోజు; ఆక్టివ్ లేదా వేడి వాతావరణంలో 2 లీటర్లు 💧',
        'ప్రతి 1-2 గంటలకు నీరు (150-200 ml) స్కూల్ కోసం రీయూసబుల్ బాటిల్‌లో 🥤',
        'డీహైడ్రేషన్ సంకేతాలు: నోరు ఆరడం, ముదురు మూత్రం, అలసట; వెంటనే సిప్స్ 👶',
        'చక్కెర పానీయాలు (సోడా, జ్యూస్ >100 ml/రోజు) ఊబకాయం, కావిటీస్ 🚫',
        'నెమ్మదిగా తాగడం నేర్పండి; శుభ్రమైన, ఫిల్టర్ చేసిన నీరు 🧼'
      ]
    };
    sleep = {
      en: [
        '9-11 hours/night for growth, focus, and school performance 😴',
        'Bedtime routine: Bath, reading, no screens 1 hour before bed to relax 🌙',
        'Keep bedroom cool (20-22°C), dark, quiet; use a comfortable mattress 🛌',
        'Avoid caffeine (chocolate, cola) after 3 PM to ensure deep sleep 💤',
        'Check for stressors (school, bullying); talk to child to ease worries 😊',
        'If sleep issues (insomnia, nightmares) persist, consult a doctor 😩'
      ],
      te: [
        '9-11 గంటలు/రాత్రి ఎదుగుదల, దృష్టి, స్కూల్ పనితీరు కోసం 😴',
        'నిద్ర రొటీన్: స్నానం, చదవడం, నిద్రకు 1 గంట ముందు స్క్రీన్స్ లేకుండా 🌙',
        'బెడ్‌రూమ్ చల్లగా (20-22°C), చీకటిగా, నిశ్శబ్దంగా; సౌకర్యవంతమైన మ్యాట్రెస్ 🛌',
        '3 PM తర్వాత కెఫీన్ (చాక్లెట్, కోలా) లేకుండా లోతైన నిద్ర కోసం 💤',
        'స్ట్రెస్‌లు (స్కూల్, బుల్లింగ్) చెక్ చేయండి; చింతలు తగ్గించడానికి మాట్లాడండి 😊',
        'నిద్ర సమస్యలు (నిద్రలేమి, పీడకలలు) ఉంటే డాక్టర్‌ను అడగండి 😩'
      ]
    };
    nutrients = {
      en: [
        'Calories: 1400-2000 kcal/day based on activity for energy, growth 🍽️',
        'Carbohydrates: 130-200g from rice, fruits, veggies for brain, muscles 🥞',
        'Proteins: 30-50g from eggs, dal, fish to repair tissues 🦴',
        'Vitamin C (45mg): For immunity; from oranges, bell peppers; deficiency causes scurvy 🍊',
        'Vitamin D (600 IU): For bones; from milk, sun; low levels weaken bones ☀️',
        'Calcium (1000mg): For strong bones, teeth; from milk, yogurt; deficiency risks fractures 🧀',
        'Iron (8-10mg): For oxygen transport; from spinach, meat; low iron causes anemia 😓',
        'Balanced diet over supplements; excess vitamins harm liver, kidneys 👩‍⚕️'
      ],
      te: [
        'కేలరీలు: 1400-2000 kcal/రోజు, ఆక్టివిటీ ఆధారంగా శక్తి, ఎదుగుదల 🍽️',
        'కార్బోహైడ్రేట్స్: 130-200g బియ్యం, పండ్లు, కూరగాయల నుండి మెదడు, కండరాలకు 🥞',
        'ప్రోటీన్లు: 30-50g గుడ్లు, పప్పు, చేపల నుండి టిష్యూస్ రిపేర్ 🦴',
        'విటమిన్ C (45mg): రోగనిరోధక శక్తి; నారింజ, బెల్ పెప్పర్స్; లోపం స్కర్వీ 🍊',
        'విటమిన్ D (600 IU): ఎముకలు; పాలు, ఎండ; తక్కువ స్థాయిలు ఎముకలను బలహీనపరుస్తాయి ☀️',
        'కాల్షియం (1000mg): బలమైన ఎముకలు, దంతాలు; పాలు, పెరుగు; లోపం విరిగే రిస్క్ 🧀',
        'ఇనుము (8-10mg): ఆక్సిజన్ ట్రాన్స్‌పోర్ట్; పాలకూర, మాంసం; తక్కువ ఇనుము రక్తహీనత 😓',
        'సమతుల ఆహారం; ఎక్కువ విటమిన్లు లివర్, కిడ్నీలకు హాని 👩‍⚕️'
      ]
    };
    disadvantages = {
      en: [
        'Excess sugar: Causes cavities, obesity, type 2 diabetes risk, hyperactivity 😓',
        'Overtraining: Risks growth plate injuries, fatigue, reduced school performance 😥',
        'Excess water: Leads to hyponatremia (nausea, confusion); rare but serious 🚫',
        'Excess supplements: Toxicity (e.g., Vitamin A causes headaches, liver damage) ⚠️',
        'Poor hygiene: Unwashed hands, veggies cause stomach infections, diarrhea 🧼',
        'Skipping meals: Leads to poor growth, low energy, difficulty concentrating 😩',
        'Too much screen time before bed: Disrupts sleep, causes irritability, poor focus 😴',
        'Ignoring stress: School pressure can affect appetite, sleep, mental health 👶'
      ],
      te: [
        'ఎక్కువ చక్కెర: కావిటీస్, ఊబకాయం, టైప్ 2 డయాబెటిస్ రిస్క్, హైపర్ఆక్టివిటీ 😓',
        'అతిగా శిక్షణ: గ్రోత్ ప్లేట్ గాయాలు, అలసట, స్కూల్ పనితీరు తగ్గుతుంది 😥',
        'ఎక్కువ నీరు: హైపోనాట్రేమియా (వికారం, గందరగోళం); అరుదు కానీ తీవ్రం 🚫',
        'ఎక్కువ సప్లిమెంట్స్: టాక్సిసిటీ (విటమిన్ A తలనొప్పి, లివర్ డ్యామేజ్) ⚠️',
        'పరిశుభ్రత లేకపోవడం: కడగని చేతులు, కూరగాయలు కడుపు ఇన్ఫెక్షన్లు, డయేరియా 🧼',
        'భోజనం స్కిప్ చేయడం: పేలవమైన ఎదుగుదల, తక్కువ శక్తి, దృష్టి కష్టం 😩',
        'నిద్రకు ముందు ఎక్కువ స్క్రీన్ టైమ్: నిద్ర భంగం, చిరాకు, తక్కువ దృష్టి 😴',
        'స్ట్రెస్‌ను పట్టించుకోకపోవడం: స్కూల్ ఒత్తిడి ఆకలి, నిద్ర, మానసిక ఆరోగ్యం 👶'
      ]
    };
     quote = { en: 'A balanced life fuels a vibrant future.', te: 'సమతుల్య జీవనం ఉత్సాహవంతమైన భవిష్యత్తును ఇంధనంగా మారుస్తుంది.' };
    } else if (age <= 19) {
        category = { en: 'Teen (13-19 years)', te: 'టీనేజర్ (13-19 సంవత్సరాలు)' };
        food = {
      en: [
        'Proteins: 100g fish, 1 cup dal, 2 eggs/day for muscle growth, repair 🍗',
        'Whole grains: 2 cups rice, 3 rotis, 1 bowl quinoa for sustained energy 🍚',
        'Fruits: 1 banana, 1 orange, 10 berries/day for vitamins, antioxidants 🍎',
        'Veggies: 1 cup spinach, bell peppers, broccoli in curries for fiber, immunity 🥕',
        '3 meals, 2-3 snacks/day; portion size 2/3 adult serving to support growth 🥣',
        'Limit fast food: 1 burger/week to avoid obesity, high cholesterol 🚫',
        'Healthy fats: 1 tbsp olive oil, 10 almonds/day for brain, heart health 🥑',
        'Hygiene: Wash hands, veggies; avoid street food to prevent infections 🧼'
      ],
      te: [
        'ప్రోటీన్లు: 100g చేపలు, 1 కప్పు పప్పు, 2 గుడ్లు/రోజు కండరాల ఎదుగుదలకు 🍗',
        'పూర్తి ధాన్యాలు: 2 కప్పుల బియ్యం, 3 రొట్టెలు, 1 గిన్నె క్వినోవా 🍚',
        'పండ్లు: 1 అరటి, 1 నారింజ, 10 బెర్రీలు/రోజు విటమిన్లు, యాంటీఆక్సిడంట్లు 🍎',
        'కూరగాయలు: 1 కప్పు పాలకూర, బెల్ పెప్పర్స్, బ్రోకలీ కూరల్లో ఫైబర్, రోగనిరోధకశక్తి 🥕',
        '3 భోజనాలు, 2-3 స్నాక్స్/రోజు; భాగం 2/3 పెద్దవారి సైజు 🥣',
        'ఫాస్ట్ ఫుడ్ తగ్గించండి: వారానికి 1 బర్గర్ ఊబకాయం, హై కొలెస్టరాల్ నివారణకు 🚫',
        'ఆరోగ్యకర కొవ్వులు: 1 tbsp ఆలివ్ ఆయిల్, 10 బాదం/రోజు మెదడు, గుండె ఆరోగ్యానికి 🥑',
        'పరిశుభ్రత: చేతులు, కూరగాయలు కడగండి; స్ట్రీట్ ఫుడ్ ఇన్ఫెక్షన్ల నివారణకు 🧼'
      ]
    };
    yoga = {
      en: [
        'Yoga: 20-30 min/day for flexibility, stress relief, mental focus 🧘‍♂️',
        'Sun Salutation: 5 rounds (10 min) to boost energy, improve strength 🌞',
        'Child’s Pose: Kneel, stretch forward, hold 5 min for relaxation 😌',
        'Join yoga classes or follow online sessions for structure; practice with friends 🎶',
        'Use a non-slip mat; avoid over-stretching to prevent muscle pulls 🚫',
        'Stop if feeling fatigued or dizzy; keep sessions enjoyable and balanced 😊'
      ],
      te: [
        'యోగా: 20-30 నిమిషాలు/రోజు సౌకర్యం, ఒత్తిడి ఉపశమనం, దృష్టి కోసం 🧘‍♂️',
        'సూర్య నమస్కారం: 5 రౌండ్లు (10 నిమిషాలు) శక్తి, బలం కోసం 🌞',
        'బాలాసనం: మోకాళ్లపై కూర్చొని ముందుకు వంగి, 5 నిమిషాలు రిలాక్స్ 😌',
        'యోగా క్లాస్‌లు చేరండి లేదా ఆన్‌లైన్ సెషన్‌లను అనుసరించండి; స్నేహితులతో ప్రాక్టీస్ 🎶',
        'నాన్-స్లిప్ మాట్ ఉపయోగించండి; ఓవర్-స్ట్రెచింగ్ కండరాల గాయాలను నివారించండి 🚫',
        'అలసట లేదా తలతిరిగినా ఆపండి; సెషన్‌లు ఆనందంగా ఉండాలి 😊'
      ]
    };
    workout = {
      en: [
        '60-90 min/day: Running, swimming, or team sports (basketball, soccer) for fitness 🏃‍♂️',
        'Strength training: Bodyweight exercises (15 push-ups, 10 pull-ups, 3 sets) 2-3 times/week 💪',
        'Cardio: 30 min cycling or jogging for heart health; include warm-up, cool-down 😎',
        'Avoid overtraining; take 1-2 rest days/week to allow muscle recovery 🛌',
        'Use proper gear (shoes, knee pads) to prevent injuries; stay hydrated 💧',
        'Supervised weight training after 15 to avoid growth plate injuries 🚫'
      ],
      te: [
        '60-90 నిమిషాలు/రోజు: రన్నింగ్, స్విమ్మింగ్, టీమ్ స్పోర్ట్స్ (బాస్కెట్‌బాల్, సాకర్) ఫిట్‌నెస్ కోసం 🏃‍♂️',
        'బల శిక్షణ: బాడీవెయిట్ వ్యాయామాలు (15 పుష్-అప్స్, 10 పుల్-అప్స్, 3 సెట్లు) వారానికి 2-3 సార్లు 💪',
        'కార్డియో: 30 నిమిషాల సైక్లింగ్ లేదా జాగింగ్ గుండె ఆరోగ్యానికి; వార్మ్-అప్, కూల్-డౌన్ 😎',
        'ఓవర్‌ట్రైనింగ్ నివారించండి; వారానికి 1-2 విశ్రాంతి రోజులు కండరాల రికవరీకి 🛌',
        'గాయాల నివారణకు సరైన గేర్ (షూస్, నీ ప్యాడ్స్); హైడ్రేటెడ్‌గా ఉండండి 💧',
        '15 సంవత్సరాల తర్వాత సుపర్వైజ్డ్ వెయిట్ ట్రైనింగ్ గ్రోత్ ప్లేట్ గాయాలను నివారించండి 🚫'
      ]
    };
    water = {
      en: [
        '1.5-2.5 liters/day; more if active or in hot weather to stay hydrated 💧',
        'Drink 200-250 ml every 1-2 hours; carry a reusable bottle to school/college 🥤',
        'Dehydration signs: Dry lips, dark urine, fatigue; sip water immediately 😓',
        'Limit soda, energy drinks (<100 ml/day) to avoid sugar, caffeine overload 🚫',
        'Use filtered water; avoid sharing bottles to prevent infections 🧼'
      ],
      te: [
        '1.5-2.5 లీటర్లు/రోజు; ఆక్టివ్ లేదా వేడి వాతావరణంలో ఎక్కువ హైడ్రేటెడ్‌గా ఉండటానికి 💧',
        'ప్రతి 1-2 గంటలకు 200-250 ml తాగండి; స్కూల్/కాలేజీకి రీయూసబుల్ బాటిల్ తీసుకెళ్లండి 🥤',
        'డీహైడ్రేషన్ సంకేతాలు: పొడి పెదవులు, ముదురు మూత్రం, అలసట; వెంటనే నీరు తాగండి 😓',
        'సోడా, ఎనర్జీ డ్రింక్స్ (<100 ml/రోజు) చక్కెర, కెఫీన్ ఓవర్‌లోడ్ నివారించండి 🚫',
        'ఫిల్టర్ చేసిన నీరు ఉపయోగించండి; ఇన్ఫెక్షన్ల నివారణకు బాటిల్స్ షేర్ చేయవద్దు 🧼'
      ]
    };
    sleep = {
      en: [
        '8-10 hours/night for growth, academic performance, mood stability 😴',
        'Bedtime routine: No screens 1 hour before bed, read or meditate to relax 🌙',
        'Keep bedroom cool (20-22°C), dark, quiet; use comfortable bedding 🛌',
        'Avoid caffeine (coffee, energy drinks) after 2 PM to ensure deep sleep 💤',
        'Manage stress (exams, peer pressure) with journaling or talking; seek help if needed 😊',
        'Persistent sleep issues (insomnia, anxiety) warrant a doctor’s visit 😩'
      ],
      te: [
        '8-10 గంటలు/రాత్రి ఎదుగుదల, విద్యా పనితీరు, మూడ్ స్థిరత్వం కోసం 😴',
        'నిద్ర రొటీన్: నిద్రకు 1 గంట ముందు స్క్రీన్స్ లేకుండా, చదవండి లేదా ధ్యానం చేయండి 🌙',
        'బెడ్‌రూమ్ చల్లగా (20-22°C), చీకటిగా, నిశ్శబ్దంగా; సౌకర్యవంతమైన బెడ్డింగ్ 🛌',
        '2 PM తర్వాత కెఫీన్ (కాఫీ, ఎనర్జీ డ్రింక్స్) లేకుండా లోతైన నిద్ర కోసం 💤',
        'స్ట్రెస్ (పరీక్షలు, పీర్ ప్రెషర్) జర్నలింగ్ లేదా మాట్లాడటం ద్వారా నిర్వహించండి 😊',
        'నిద్ర సమస్యలు (నిద్రలేమి, ఆందోళన) ఉంటే డాక్టర్‌ను సంప్రదించండి 😩'
      ]
    };
    nutrients = {
      en: [
        'Calories: 1800-2800 kcal/day based on activity for energy, growth 🍽️',
        'Carbohydrates: 200-300g from whole grains, fruits for brain, muscles 🥞',
        'Proteins: 50-70g from fish, eggs, lentils to build tissues 🦴',
        'Vitamin C (65-75mg): For immunity, skin health; from citrus, peppers 🍊',
        'Vitamin D (600 IU): For bones; from sun, fortified milk; deficiency weakens bones ☀️',
        'Calcium (1300mg): For bone growth; from dairy, tofu; low calcium risks fractures 🧀',
        'Iron (11-15mg): For blood, energy; from meat, spinach; low iron causes anemia 😓',
        'Avoid excess supplements; toxicity risks kidney, liver damage 👩‍⚕️'
      ],
      te: [
        'కేలరీలు: 1800-2800 kcal/రోజు, ఆక్టివిటీ ఆధారంగా శక్తి, ఎదుగుదల 🍽️',
        'కార్బోహైడ్రేట్స్: 200-300g పూర్తి ధాన్యాలు, పండ్ల నుండి మెదడు, కండరాలకు 🥞',
        'ప్రోటీన్లు: 50-70g చేపలు, గుడ్లు, పప్పు నుండి టిష్యూస్ నిర్మాణం 🦴',
        'విటమిన్ C (65-75mg): రోగనిరోధక శక్తి, చర్మ ఆరోగ్యం; సిట్రస్, పెప్పర్స్ 🍊',
        'విటమిన్ D (600 IU): ఎముకలు; ఎండ, ఫోర్టిఫైడ్ పాలు; లోపం ఎముకలను బలహీనపరుస్తుంది ☀️',
        'కాల్షియం (1300mg): ఎముకల ఎదుగుదల; డైరీ, టోఫు; తక్కువ కాల్షియం విరిగే రిస్క్ 🧀',
        'ఇనుము (11-15mg): రక్తం, శక్తి; మాంసం, పాలకూర; తక్కువ ఇనుము రక్తహీనత 😓',
        'ఎక్కువ సప్లిమెంట్స్ నివారించండి; టాక్సిసిటీ కిడ్నీ, లివర్ డ్యామేజ్ 👩‍⚕️'
      ]
    };
    disadvantages = {
      en: [
        'Excess fast food: Causes obesity, high cholesterol, heart disease risk 😓',
        'Overtraining: Leads to muscle injuries, fatigue, hormonal imbalances 😥',
        'Excess water: Risks hyponatremia (confusion, seizures); monitor intake 🚫',
        'Excess supplements: Toxicity (e.g., Vitamin D causes kidney stones); consult doctor ⚠️',
        'Poor hygiene: Unwashed hands, street food cause stomach infections, diarrhea 🧼',
        'Skipping meals: Leads to low energy, poor focus, eating disorders risk 😩',
        'Too much caffeine: Disrupts sleep, causes anxiety, heart palpitations 😴',
        'Ignoring stress: Exam pressure, social media affect mental health, appetite 👶'
      ],
      te: [
        'ఎక్కువ ఫాస్ట్ ఫుడ్: ఊబకాయం, హై కొలెస్టరాల్, గుండె జబ్బు రిస్క్ 😓',
        'ఓవర్‌ట్రైనింగ్: కండరాల గాయాలు, అలసట, హార్మోనల్ అసమతుల్యత 😥',
        'ఎక్కువ నీరు: హైపోనాట్రేమియా (గందరగోళం, మూర్ఛలు); తీసుకోవడం గమనించండి 🚫',
        'ఎక్కువ సప్లిమెంట్స్: టాక్సిసిటీ (విటమిన్ D కిడ్నీ రాళ్లు); డాక్టర్‌ను అడగండి ⚠️',
        'పరిశుభ్రత లేకపోవడం: కడగని చేతులు, స్ట్రీట్ ఫుడ్ కడుపు ఇన్ఫెక్షన్లు, డయేరియా 🧼',
        'భోజనం స్కిప్ చేయడం: తక్కువ శక్తి, పేలవమైన దృష్టి, ఈటింగ్ డిసార్డర్స్ రిస్క్ 😩',
        'ఎక్కువ కెఫీన్: నిద్ర భంగం, ఆందోళన, గుండె దడ 😴',
        'స్ట్రెస్‌ను పట్టించుకోకపోవడం: పరీక్ష ఒత్తిడి, సోషల్ మీడియా మానసిక ఆరోగ్యం, ఆకలి 👶'
      ]
    };
      quote = { en: 'Your body is your temple; nourish it with care.', te: 'మీ శరీరం మీ ఆలయం; దానిని జాగ్రత్తగా పోషించండి.' };
    } else if (age <= 39) {
        category = { en: 'Adult (20-39 years)', te: 'పెద్దవారు (20-39 సంవత్సరాలు)' };
        food = {
      en: [
        'Proteins: 150g chicken, 1 cup lentils, 2 eggs/day for muscle maintenance 🍗',
        'Whole grains: 2-3 cups brown rice, 4 rotis, 1 bowl oats for energy 🍚',
        'Fruits: 1 apple, 1 banana, 1 cup berries/day for antioxidants, heart health 🍎',
        'Veggies: 1.5 cups spinach, carrots, cauliflower in curries for fiber, immunity 🥕',
        '3 meals, 2 snacks/day; portion size balanced to maintain weight 🥣',
        'Limit processed foods: 1 pizza slice/week to avoid high sodium, obesity 🚫',
        'Healthy fats: 1 tbsp avocado oil, 15 almonds/day for cholesterol control 🥑',
        'Hygiene: Wash hands, produce; cook thoroughly to prevent foodborne illness 🧼'
      ],
      te: [
        'ప్రోటీన్లు: 150g చికెన్, 1 కప్పు పప్పు, 2 గుడ్లు/రోజు కండరాల నిర్వహణకు 🍗',
        'పూర్తి ధాన్యాలు: 2-3 కప్పుల బ్రౌన్ రైస్, 4 రొట్టెలు, 1 గిన్నె ఓట్స్ 🍚',
        'పండ్లు: 1 ఆపిల్, 1 అరటి, 1 కప్పు బెర్రీలు/రోజు యాంటీఆక్సిడంట్లు, గుండె ఆరోగ్యం 🍎',
        'కూరగాయలు: 1.5 కప్పుల పాలకూర, క్యారెట్, కాలీఫ్లవర్ కూరల్లో ఫైబర్, రోగనిరోధకశక్తి 🥕',
        '3 భోజనాలు, 2 స్నాక్స్/రోజు; బరువు నిర్వహణకు సమతుల భాగం 🥣',
        'ప్రాసెస్డ్ ఫుడ్స్ తగ్గించండి: వారానికి 1 పిజ్జా స్లైస్ హై సోడియం, ఊబకాయం నివారణకు 🚫',
        'ఆరోగ్యకర కొవ్వులు: 1 tbsp అవకాడో ఆయిల్, 15 బాదం/రోజు కొలెస్ట్రాల్ నియంత్రణకు 🥑',
        'పరిశుభ్రత: చేతులు, ఉత్పత్తులు కడగండి; ఫుడ్‌బోర్న్ ఇల్‌నెస్ నివారణకు బాగా ఉడికించండి 🧼'
      ]
    };
    yoga = {
      en: [
        'Yoga: 30-45 min/day for stress relief, flexibility, mental clarity 🧘‍♀️',
        'Warrior Pose: 5 reps/side (15 min) to strengthen legs, improve balance ⚔️',
        'Corpse Pose: Lie flat, relax 5-10 min to reduce anxiety, improve sleep 😌',
        'Join group classes or apps for variety; practice in a quiet space 🎶',
        'Use a yoga mat; avoid overextension to prevent joint strain 🚫',
        'Stop if dizzy or fatigued; tailor sessions to energy levels 😊'
      ],
      te: [
        'యోగా: 30-45 నిమిషాలు/రోజు ఒత్తిడి ఉపశమనం, సౌకర్యం, మానసిక స్పష్టత కోసం 🧘‍♀️',
        'వారియర్ పోజ్: 5 రెప్స్/వైపు (15 నిమిషాలు) కాళ్ల బలం, బ్యాలెన్స్ కోసం ⚔️',
        'శవాసనం: ఫ్లాట్‌గా పడుకొని, 5-10 నిమిషాలు రిలాక్స్ ఆందోళన తగ్గించడానికి, నిద్రకు 😌',
        'గ్రూప్ క్లాస్‌లు లేదా యాప్‌లు వైవిధ్యం కోసం; నిశ్శబ్ద స్థలంలో ప్రాక్టీస్ 🎶',
        'యోగా మాట్ ఉపయోగించండి; జాయింట్ స్ట్రెయిన్ నివారణకు ఓవర్‌ఎక్స్‌టెన్షన్ నివారించండి 🚫',
        'తలతిరిగినా లేదా అలసిపోతే ఆపండి; శక్తి స్థాయిలకు సెషన్‌లు టైలర్ చేయండి 😊'
      ]
    };
    workout = {
      en: [
        '60-90 min/day: Brisk walking, cycling, or gym workouts for overall fitness 🏃‍♂️',
        'Strength training: 12-15 reps of squats, bench press (3 sets) 3 times/week 💪',
        'Cardio: 30-40 min running or HIIT for heart health; include 5 min warm-up 😎',
        'Rest 1-2 days/week to prevent burnout, muscle fatigue 🛌',
        'Use proper form, equipment (weights, shoes) to avoid injuries; stay hydrated 💧',
        'Consult trainer for personalized plans; avoid overtraining to protect joints 🚫'
      ],
      te: [
        '60-90 నిమిషాలు/రోజు: బ్రిస్క్ వాకింగ్, సైక్లింగ్, జిమ్ వర్కౌట్స్ ఫిట్‌నెస్ కోసం 🏃‍♂️',
        'బల శిక్షణ: స్క్వాట్స్, బెంచ్ ప్రెస్ 12-15 రెప్స్ (3 సెట్లు) వారానికి 3 సార్లు 💪',
        'కార్డియో: 30-40 నిమిషాల రన్నింగ్ లేదా HIIT గుండె ఆరోగ్యానికి; 5 నిమిషాల వార్మ్-అప్ 😎',
        'బర్న్‌ఔట్, కండరాల అలసట నివారణకు వారానికి 1-2 రోజులు విశ్రాంతి 🛌',
        'గాయాల నివారణకు సరైన ఫార్మ్, ఎక్విప్‌మెంట్ (వెయిట్స్, షూస్); హైడ్రేటెడ్‌గా ఉండండి 💧',
        'వ్యక్తిగత ప్లాన్‌ల కోసం ట్రైనర్‌ను సంప్రదించండి; జాయింట్స్ రక్షణకు ఓవర్‌ట్రైనింగ్ నివారించండి 🚫'
      ]
    };
    water = {
      en: [
        '2-3 liters/day; increase to 3.5 liters if active or in hot climates 💧',
        'Drink 250 ml every 1-2 hours; keep a reusable bottle at work/home 🥤',
        'Dehydration signs: Dry mouth, headache, lethargy; sip water promptly 😓',
        'Limit alcohol, sugary drinks (<200 ml/day) to avoid dehydration, weight gain 🚫',
        'Use filtered water; clean bottles daily to prevent bacterial growth 🧼'
      ],
      te: [
        '2-3 లీటర్లు/రోజు; ఆక్టివ్ లేదా వేడి వాతావరణంలో 3.5 లీటర్లు 💧',
        'ప్రతి 1-2 గంటలకు 250 ml తాగండి; పని/ఇంట్లో రీయూసబుల్ బాటిల్ ఉంచండి 🥤',
        'డీహైడ్రేషన్ సంకేతాలు: నోరు ఆరడం, తలనొప్పి, నీరసం; వెంటనే నీరు తాగండి 😓',
        'ఆల్కహాల్, చక్కెర పానీయాలు (<200 ml/రోజు) డీహైడ్రేషన్, బరువు పెరగకుండా తగ్గించండి 🚫',
        'ఫిల్టర్ చేసిన నీరు; బాటిల్స్ రోజూ శుభ్రం చేయండి బ్యాక్టీరియా నివారణకు 🧼'
      ]
    };
    sleep = {
      en: [
        '7-9 hours/night for productivity, mood, and immune health 😴',
        'Bedtime routine: No screens 1 hour before, read or stretch to unwind 🌙',
        'Keep bedroom cool (20-22°C), dark, quiet; invest in a good mattress 🛌',
        'Avoid caffeine (tea, coffee) after 3 PM to ensure restful sleep 💤',
        'Manage work stress with meditation, journaling; seek therapy if needed 😊',
        'Chronic insomnia or sleep apnea requires medical evaluation 😩'
      ],
      te: [
        '7-9 గంటలు/రాత్రి ఉత్పాదకత, మూడ్, రోగనిరోధక ఆరోగ్యం కోసం 😴',
        'నిద్ర రొటీన్: నిద్రకు 1 గంట ముందు స్క్రీన్స్ లేకుండా, చదవండి లేదా స్ట్రెచ్ చేయండి 🌙',
        'బెడ్‌రూమ్ చల్లగా (20-22°C), చీకటిగా, నిశ్శబ్దంగా; మంచి మ్యాట్రెస్‌లో ఇన్వెస్ట్ చేయండి 🛌',
        '3 PM తర్వాత కెఫీన్ (టీ, కాఫీ) లేకుండా విశ్రాంతి నిద్ర కోసం 💤',
        'పని ఒత్తిడిని ధ్యానం, జర్నలింగ్‌తో నిర్వహించండి; అవసరమైతే థెరపీ తీసుకోండి 😊',
        'దీర్ఘకాల నిద్రలేమి లేదా స్లీప్ అప్నియాకు వైద్య పరీక్ష అవసరం 😩'
      ]
    };
    nutrients = {
      en: [
        'Calories: 2000-2500 kcal/day based on activity for energy, maintenance 🍽️',
        'Carbohydrates: 250-350g from grains, fruits, veggies for fuel 🥞',
        'Proteins: 60-80g from meat, beans, dairy to repair tissues 🦴',
        'Vitamin C (75-90mg): For immunity, skin; from oranges, tomatoes 🍊',
        'Vitamin D (600-800 IU): For bones; from sun, milk; deficiency risks osteoporosis ☀️',
        'Calcium (1000mg): For bones, muscles; from yogurt, cheese; low levels cause cramps 🧀',
        'Iron (8-18mg): For energy; from red meat, greens; low iron causes fatigue 😓',
        'Supplements only if deficient; excess risks organ damage 👩‍⚕️'
      ],
      te: [
        'కేలరీలు: 2000-2500 kcal/రోజు, ఆక్టివిటీ ఆధారంగా శక్తి, నిర్వహణ 🍽️',
        'కార్బోహైడ్రేట్స్: 250-350g ధాన్యాలు, పండ్లు, కూరగాయల నుండి ఇంధనం కోసం 🥞',
        'ప్రోటీన్లు: 60-80g మాంసం, బీన్స్, డైరీ నుండి టిష్యూస్ రిపేర్ 🦴',
        'విటమిన్ C (75-90mg): రోగనిరోధక శక్తి, చర్మం; నారింజ, టమాటోల నుండి 🍊',
        'విటమిన్ D (600-800 IU): ఎముకలు; ఎండ, పాలు; లోపం ఆస్టియోపోరోసిస్ రిస్క్ ☀️',
        'కాల్షియం (1000mg): ఎముకలు, కండరాలు; పెరుగు, చీజ్; తక్కువ స్థాయిలు తిమ్మిరి 🧀',
        'ఇనుము (8-18mg): శక్తి; రెడ్ మీట్, ఆకుకూరలు; తక్కువ ఇనుము అలసట 😓',
        'లోపం ఉంటేనే సప్లిమెంట్స్; ఎక్కువ అవయవ డ్యామేజ్ రిస్క్ 👩‍⚕️'
      ]
    };
    disadvantages = {
      en: [
        'Excess processed foods: Risks obesity, hypertension, heart disease 😓',
        'Overtraining: Causes joint pain, muscle tears, chronic fatigue 😥',
        'Excess water: Hyponatremia (nausea, seizures); balance intake 🚫',
        'Excess supplements: Toxicity (e.g., Vitamin A damages liver); consult doctor ⚠️',
        'Poor hygiene: Contaminated food causes diarrhea, hepatitis A 🧼',
        'Skipping meals: Leads to weight gain, low energy, metabolic issues 😩',
        'Excess caffeine/alcohol: Disrupts sleep, increases anxiety, dehydration 😴',
        'Ignoring stress: Work pressure risks depression, poor immunity 👶'
      ],
      te: [
        'ఎక్కువ ప్రాసెస్డ్ ఫుడ్స్: ఊబకాయం, హైపర్‌టెన్షన్, గుండె జబ్బు రిస్క్ 😓',
        'ఓవర్‌ట్రైనింగ్: జాయింట్ నొప్పి, కండరాల చీలిక, దీర్ఘకాల అలసట 😥',
        'ఎక్కువ నీరు: హైపోనాట్రేమియా (వికారం, మూర్ఛలు); బ్యాలెన్స్ తీసుకోండి 🚫',
        'ఎక్కువ సప్లిమెంట్స్: టాక్సిసిటీ (విటమిన్ A లివర్ డ్యామేజ్); డాక్టర్‌ను అడగండి ⚠️',
        'పరిశుభ్రత లేకపోవడం: కలుషిత ఆహారం డయేరియా, హెపటైటిస్ A 🧼',
        'భోజనం స్కిప్ చేయడం: బరువు పెరగడం, తక్కువ శక్తి, మెటబాలిక్ సమస్యలు 😩',
        'ఎక్కువ కెఫీన్/ఆల్కహాల్: నిద్ర భంగం, ఆందోళన, డీహైడ్రేషన్ 😴',
        'స్ట్రెస్‌ను పట్టించుకోకపోవడం: పని ఒత్తిడి డిప్రెషన్, పేలవమైన రోగనిరోధకశక్తి 👶'
      ]
    };
     quote = { en: 'Health is wealth; invest in it daily.', te: 'ఆరోగ్యమే సంపద; దానిని రోజూ పెట్టుబడి పెట్టండి.' };
    } else if (age <= 59) {
        category = { en: 'Middle Age Adult (40-59 years)', te: 'మధ్య వయస్సు పెద్దవారు (40-59 సంవత్సరాలు)' };
       food = {
      en: [
        'Proteins: 120g fish, 1 cup chickpeas, 1 egg/day for muscle preservation 🍗',
        'Whole grains: 2 cups quinoa, 3 rotis, 1 bowl millet for sustained energy 🍚',
        'Fruits: 1 orange, 1 pear, 1 cup blueberries/day for antioxidants, heart health 🍎',
        'Veggies: 2 cups kale, broccoli, bell peppers in salads or curries for fiber 🥕',
        '3 meals, 1-2 snacks/day; smaller portions to manage weight, digestion 🥣',
        'Limit red meat: 1 small portion/week to reduce cholesterol, heart risk 🚫',
        'Healthy fats: 1 tbsp flaxseed oil, 10 walnuts/day for joint, heart health 🥑',
        'Hygiene: Wash hands, veggies; avoid raw/undercooked food to prevent illness 🧼'
      ],
      te: [
        'ప్రోటీన్లు: 120g చేపలు, 1 కప్పు శనగలు, 1 గుడ్డు/రోజు కండరాల నిర్వహణకు 🍗',
        'పూర్తి ధాన్యాలు: 2 కప్పుల క్వినోవా, 3 రొట్టెలు, 1 గిన్నె రాగులు 🍚',
        'పండ్లు: 1 నారింజ, 1 పియర్, 1 కప్పు బ్లూబెర్రీస్/రోజు యాంటీఆక్సిడంట్లు, గుండె ఆరోగ్యం 🍎',
        'కూరగాయలు: 2 కప్పుల కేల్, బ్రోకలీ, బెల్ పెప్పర్స్ సలాడ్ లేదా కూరల్లో 🥕',
        '3 భోజనాలు, 1-2 స్నాక్స్/రోజు; బరువు, జీర్ణం కోసం చిన్న భాగాలు 🥣',
        'రెడ్ మీట్ తగ్గించండి: వారానికి 1 చిన్న భాగం కొలెస్ట్రాల్, గుండె రిస్క్ తగ్గించడానికి 🚫',
        'ఆరోగ్యకర కొవ్వులు: 1 tbsp ఫ్లాక్స్‌సీడ్ ఆయిల్, 10 వాల్‌నట్స్/రోజు జాయింట్, గుండె ఆరోగ్యం 🥑',
        'పరిశుభ్రత: చేతులు, కూరగాయలు కడగండి; పచ్చి/తక్కువ ఉడికిన ఆహారం నివారించండి 🧼'
      ]
    };
    yoga = {
      en: [
        'Yoga: 30-45 min/day for flexibility, joint health, stress reduction 🧘‍♀️',
        'Downward Dog: Hold 30 sec, 5 reps for back, shoulder strength 🐶',
        'Seated Twist: 1 min/side, 3 reps to improve digestion, spine mobility 🌀',
        'Use guided videos or classes for proper form; practice in a calm space 🎶',
        'Use a thick mat for joint comfort; avoid overextension to prevent strains 🚫',
        'Modify poses if stiff or fatigued; keep sessions gentle and restorative 😊'
      ],
      te: [
        'యోగా: 30-45 నిమిషాలు/రోజు సౌకర్యం, జాయింట్ ఆరోగ్యం, ఒత్తిడి తగ్గించడానికి 🧘‍♀️',
        'డౌన్‌వర్డ్ డాగ్: 30 సెకన్లు పట్టుకొని, 5 రెప్స్ వీపు, భుజం బలం కోసం 🐶',
        'సీటెడ్ ట్విస్ట్: 1 నిమిషం/వైపు, 3 రెప్స్ జీర్ణం, వెన్నెముక సౌకర్యం కోసం 🌀',
        'సరైన ఫార్మ్ కోసం గైడెడ్ వీడియోలు లేదా క్లాస్‌లు; శాంతమైన స్థలంలో ప్రాక్టీస్ 🎶',
        'జాయింట్ సౌకర్యం కోసం మందమైన మాట్; స్ట్రెయిన్స్ నివారణకు ఓవర్‌ఎక్స్‌టెన్షన్ నివారించండి 🚫',
        'గట్టిగా లేదా అలసిపోతే భంగిమలు మార్చండి; సెషన్‌లు సౌమ్యంగా, పునరుద్ధరణగా ఉంచండి 😊'
      ]
    };
    workout = {
      en: [
        '60 min/day: Walking, swimming, or light weights for heart, muscle health 🏃‍♂️',
        'Strength training: 10-12 reps of lunges, dumbbell curls (2-3 sets) 2-3 times/week 💪',
        'Cardio: 20-30 min brisk walking or cycling for stamina; include stretching 😎',
        'Rest 2-3 days/week to avoid joint stress, muscle fatigue 🛌',
        'Use supportive shoes, low-impact exercises to protect knees, back 💧',
        'Consult doctor before intense workouts; avoid overexertion to prevent injuries 🚫'
      ],
      te: [
        '60 నిమిషాలు/రోజు: వాకింగ్, స్విమ్మింగ్, లైట్ వెయిట్స్ గుండె, కండరాల ఆరోగ్యం కోసం 🏃‍♂️',
        'బల శిక్షణ: లంగెస్, డంబెల్ కర్ల్స్ 10-12 రెప్స్ (2-3 సెట్లు) వారానికి 2-3 సార్లు 💪',
        'కార్డియో: 20-30 నిమిషాల బ్రిస్క్ వాకింగ్ లేదా సైక్లింగ్ స్టామినా కోసం; స్ట్రెచింగ్ చేర్చండి 😎',
        'జాయింట్ స్ట్రెస్, కండరాల అలసట నివారణకు వారానికి 2-3 రోజులు విశ్రాంతి 🛌',
        'మోకాళ్లు, వీపు రక్షణకు సపోర్టివ్ షూస్, లో-ఇంపాక్ట్ వ్యాయామాలు 💧',
        'తీవ్రమైన వర్కౌట్స్ ముందు డాక్టర్‌ను సంప్రదించండి; గాయాల నివారణకు ఓవర్‌ఎక్సర్షన్ నివారించండి 🚫'
      ]
    };
    water = {
      en: [
        '2-2.5 liters/day; 3 liters if active or in hot weather for hydration 💧',
        'Drink 200-250 ml every 2 hours; use a reusable bottle for convenience 🥤',
        'Dehydration signs: Dry skin, constipation, fatigue; sip water regularly 😓',
        'Limit alcohol, caffeinated drinks (<200 ml/day) to avoid dehydration 🚫',
        'Use filtered water; clean bottles daily to prevent contamination 🧼'
      ],
      te: [
        '2-2.5 లీటర్లు/రోజు; ఆక్టివ్ లేదా వేడి వాతావరణంలో 3 లీటర్లు హైడ్రేషన్ కోసం 💧',
        'ప్రతి 2 గంటలకు 200-250 ml తాగండి; సౌలభ్యం కోసం రీయూసబుల్ బాటిల్ ఉపయోగించండి 🥤',
        'డీహైడ్రేషన్ సంకేతాలు: పొడి చర్మం, మలబద్ధకం, అలసట; నీరు రెగ్యులర్‌గా తాగండి 😓',
        'డీహైడ్రేషన్ నివారణకు ఆల్కహాల్, కెఫీన్ పానీయాలు (<200 ml/రోజు) తగ్గించండి 🚫',
        'ఫిల్టర్ చేసిన నీరు; కంటామినేషన్ నివారణకు బాటిల్స్ రోజూ శుభ్రం చేయండి 🧼'
      ]
    };
    sleep = {
      en: [
        '7-8 hours/night for cognitive function, heart health, mood stability 😴',
        'Bedtime routine: No screens 1-2 hours before, meditate or read to relax 🌙',
        'Keep bedroom cool (20-22°C), dark, quiet; use supportive pillows 🛌',
        'Avoid heavy meals, caffeine after 2 PM to improve sleep quality 💤',
        'Address stress (work, family) with therapy, relaxation techniques 😊',
        'Sleep apnea, restless legs syndrome need medical attention 😩'
      ],
      te: [
        '7-8 గంటలు/రాత్రి కాగ్నిటివ్ ఫంక్షన్, గుండె ఆరోగ్యం, మూడ్ స్థిరత్వం కోసం 😴',
        'నిద్ర రొటీన్: నిద్రకు 1-2 గంటల ముందు స్క్రీన్స్ లేకుండా, ధ్యానం లేదా చదవండి 🌙',
        'బెడ్‌రూమ్ చల్లగా (20-22°C), చీకటిగా, నిశ్శబ్దంగా; సపోర్టివ్ దిండ్లు ఉపయోగించండి 🛌',
        'నిద్ర నాణ్యత కోసం భారీ భోజనం, 2 PM తర్వాత కెఫీన్ నివారించండి 💤',
        'ఒత్తిడి (పని, కుటుంబం) థెరపీ, రిలాక్సేషన్ టెక్నిక్స్‌తో నిర్వహించండి 😊',
        'స్లీప్ అప్నియా, రెస్ట్‌లెస్ లెగ్స్ సిండ్రోమ్‌కు వైద్య శ్రద్ధ అవసరం 😩'
      ]
    };
    nutrients = {
      en: [
        'Calories: 1800-2200 kcal/day based on activity to maintain weight 🍽️',
        'Carbohydrates: 200-300g from whole grains, veggies for energy 🥞',
        'Proteins: 50-70g from fish, legumes, dairy for muscle, tissue repair 🦴',
        'Vitamin C (75-90mg): For immunity, collagen; from citrus, greens 🍊',
        'Vitamin D (800-1000 IU): For bones; from sun, fortified foods; deficiency risks fractures ☀️',
        'Calcium (1000-1200mg): For bones, heart; from dairy, almonds; low levels cause osteoporosis 🧀',
        'Iron (8-18mg): For energy; from greens, lean meat; deficiency causes anemia 😓',
        'Supplements only under medical advice; excess harms kidneys, liver 👩‍⚕️'
      ],
      te: [
        'కేలరీలు: 1800-2200 kcal/రోజు, ఆక్టివిటీ ఆధారంగా బరువు నిర్వహణకు 🍽️',
        'కార్బోహైడ్రేట్స్: 200-300g పూర్తి ధాన్యాలు, కూరగాయల నుండి శక్తి కోసం 🥞',
        'ప్రోటీన్లు: 50-70g చేపలు, శనగలు, డైరీ నుండి కండరాలు, టిష్యూ రిపేర్ 🦴',
        'విటమిన్ C (75-90mg): రోగనిరోధక శక్తి, కొల్లాజెన్; సిట్రస్, ఆకుకూరలు 🍊',
        'విటమిన్ D (800-1000 IU): ఎముకలు; ఎండ, ఫోర్టిఫైడ్ ఫుడ్స్; లోపం విరిగే రిస్క్ ☀️',
        'కాల్షియం (1000-1200mg): ఎముకలు, గుండె; డైరీ, బాదం; తక్కువ స్థాయిలు ఆస్టియోపోరోసిస్ 🧀',
        'ఇనుము (8-18mg): శక్తి; ఆకుకూరలు, లీన్ మీట్; లోపం రక్తహీనత 😓',
        'వైద్య సలహాతోనే సప్లిమెంట్స్; ఎక్కువ కిడ్నీలు, లివర్ హాని 👩‍⚕️'
      ]
    };
    disadvantages = {
      en: [
        'Excess red meat: Increases cholesterol, heart disease, colon cancer risk 😓',
        'Overexertion: Risks joint damage, back pain, chronic injuries 😥',
        'Excess water: Hyponatremia (confusion, seizures); monitor intake 🚫',
        'Excess supplements: Toxicity (e.g., Vitamin D causes kidney stones); doctor’s advice needed ⚠️',
        'Poor hygiene: Contaminated food risks salmonella, gastroenteritis 🧼',
        'Skipping meals: Causes weight gain, low energy, diabetes risk 😩',
        'Excess alcohol/caffeine: Disrupts sleep, raises blood pressure, anxiety 😴',
        'Ignoring stress: Chronic stress risks heart issues, mental health decline 👶'
      ],
      te: [
        'ఎక్కువ రెడ్ మీట్: కొలెస్ట్రాల్, గుండె జబ్బు, కోలన్ క్యాన్సర్ రిస్క్ 😓',
        'ఓవర్‌ఎక్సర్షన్: జాయింట్ డ్యామేజ్, వీపు నొప్పి, దీర్ఘకాల గాయాలు 😥',
        'ఎక్కువ నీరు: హైపోనాట్రేమియా (గందరగోళం, మూర్ఛలు); తీసుకోవడం గమనించండి 🚫',
        'ఎక్కువ సప్లిమెంట్స్: టాక్సిసిటీ (విటమిన్ D కిడ్నీ రాళ్లు); డాక్టర్ సలహా అవసరం ⚠️',
        'పరిశుభ్రత లేకపోవడం: కలుషిత ఆహారం సాల్మొనెల్లా, గ్యాస్ట్రోఎంటరైటిస్ రిస్క్ 🧼',
        'భోజనం స్కిప్ చేయడం: బరువు పెరగడం, తక్కువ శక్తి, డయాబెటిస్ రిస్క్ 😩',
        'ఎక్కువ ఆల్కహాల్/కెఫీన్: నిద్ర భంగం, బ్లడ్ ప్రెషర్, ఆందోళన 😴',
        'స్ట్రెస్‌ను పట్టించుకోకపోవడం: దీర్ఘకాల ఒత్తిడి గుండె సమస్యలు, మానసిక ఆరోగ్యం క్షీణత 👶'
      ]
    };
     quote = { en: 'Age gracefully with a healthy lifestyle.', te: 'ఆరోగ్యకరమైన జీవనశైలితో గౌరవంగా వృద్ధాప్యం చెందండి.' };
    } else {
        category = { en: 'Senior Adult (60+ years)', te: 'సీనియర్ పెద్దవారు (60+ సంవత్సరాలు)' };
       food = {
      en: [
        'Proteins: 100g paneer, 1 cup lentils, 1 egg/day for muscle maintenance 🍗',
        'Whole grains: 1.5 cups oats, 2 rotis, 1 bowl brown rice for energy 🍚',
        'Fruits: 1 banana, 1 apple, 1/2 cup pomegranate/day for antioxidants 🍎',
        'Veggies: 1.5 cups carrots, spinach, pumpkin in soups or curries for fiber 🥕',
        '3 small meals, 1-2 snacks/day; soft, easy-to-digest foods to aid digestion 🥣',
        'Limit salt: <5g/day to manage blood pressure, kidney health 🚫',
        'Healthy fats: 1 tsp olive oil, 8 almonds/day for heart, brain health 🥑',
        'Hygiene: Wash hands, cook food thoroughly to avoid infections 🧼'
      ],
      te: [
        'ప్రోటీన్లు: 100g పనీర్, 1 కప్పు పప్పు, 1 గుడ్డు/రోజు కండరాల నిర్వహణకు 🍗',
        'పూర్తి ధాన్యాలు: 1.5 కప్పుల ఓట్స్, 2 రొట్టెలు, 1 గిన్నె బ్రౌన్ రైస్ 🍚',
        'పండ్లు: 1 అరటి, 1 ఆపిల్, 1/2 కప్పు దానిమ్మ/రోజు యాంటీఆక్సిడంట్లు 🍎',
        'కూరగాయలు: 1.5 కప్పుల క్యారెట్, పాలకూర, గుమ్మడికాయ సూప్ లేదా కూరల్లో 🥕',
        '3 చిన్న భోజనాలు, 1-2 స్నాక్స్/రోజు; జీర్ణం కోసం మెత్తని ఆహారం 🥣',
        'ఉప్పు తగ్గించండి: <5g/రోజు బ్లడ్ ప్రెషర్, కిడ్నీ ఆరోగ్యం కోసం 🚫',
        'ఆరోగ్యకర కొవ్వులు: 1 tsp ఆలివ్ ఆయిల్, 8 బాదం/రోజు గుండె, మెదడు ఆరోగ్యం 🥑',
        'పరిశుభ్రత: చేతులు కడగండి, ఆహారం బాగా ఉడికించి ఇన్ఫెక్షన్ల నివారణ 🧼'
      ]
    };
    yoga = {
      en: [
        'Yoga: 20-30 min/day for mobility, balance, and mental calm 🧘‍♀️',
        'Chair Yoga: 10 min seated stretches for joints, flexibility 🪑',
        'Breathing Exercises: 5 min alternate nostril breathing for relaxation 😌',
        'Follow senior-friendly classes or videos; practice in a safe space 🎶',
        'Use a sturdy chair or wall for support; avoid poses risking falls 🚫',
        'Stop if feeling pain or dizzy; keep sessions light and comfortable 😊'
      ],
      te: [
        'యోగా: 20-30 నిమిషాలు/రోజు చలనశీలత, బ్యాలెన్స్, మానసిక శాంతి కోసం 🧘‍♀️',
        'చైర్ యోగా: 10 నిమిషాల సీటెడ్ స్ట్రెచెస్ జాయింట్స్, సౌకర్యం కోసం 🪑',
        'శ్వాస వ్యాయామాలు: 5 నిమిషాల ఆల్టర్నేట్ నాస్ట్రిల్ బ్రీతింగ్ రిలాక్సేషన్ కోసం 😌',
        'సీనియర్-ఫ్రెండ్లీ క్లాస్‌లు లేదా వీడియోలు అనుసరించండి; సురక్షిత స్థలంలో ప్రాక్టీస్ 🎶',
        'సపోర్ట్ కోసం గట్టి కుర్చీ లేదా గోడ ఉపయోగించండి; పడిపోయే భంగిమలు నివారించండి 🚫',
        'నొప్పి లేదా తలతిరిగితే ఆపండి; సెషన్‌లు లైట్‌గా, సౌకర్యంగా ఉంచండి 😊'
      ]
    };
    workout = {
      en: [
        '30-45 min/day: Gentle walking, tai chi, or swimming for heart health 🏃‍♂️',
        'Strength training: 8-10 reps of light dumbbells or resistance bands (2 sets) 2 times/week 💪',
        'Balance exercises: 10 min heel-to-toe walking to prevent falls 😎',
        'Rest 3-4 days/week to avoid fatigue, joint strain 🛌',
        'Use non-slip shoes, flat surfaces to reduce fall risk; stay hydrated 💧',
        'Consult doctor before starting; avoid high-impact exercises to protect joints 🚫'
      ],
      te: [
        '30-45 నిమిషాలు/రోజు: సౌమ్యమైన వాకింగ్, తాయ్ చీ, లేదా స్విమ్మింగ్ గుండె ఆరోగ్యం కోసం 🏃‍♂️',
        'బల శిక్షణ: లైట్ డంబెల్స్ లేదా రెసిస్టెన్స్ బ్యాండ్స్ 8-10 రెప్స్ (2 సెట్లు) వారానికి 2 సార్లు 💪',
        'బ్యాలెన్స్ వ్యాయామాలు: 10 నిమిషాల హీల్-టు-టో వాకింగ్ పడిపోకుండా 😎',
        'అలసట, జాయింట్ స్ట్రెస్ నివారణకు వారానికి 3-4 రోజులు విశ్రాంతి 🛌',
        'పడిపోయే రిస్క్ తగ్గించడానికి నాన్-స్లిప షూస్, ఫ్లాట్ సర్ఫస్; హైడ్రేటెడ్‌గా ఉండండి 💧',
        'ప్రారంభించే ముందు డాక్టర్‌ను సంప్రదించండి; జాయింట్స్ రక్షణకు హై-ఇంపాక్ట్ వ్యాయామాలు నివారించండి 🚫'
      ]
    };
    water = {
      en: [
        '1.5-2 liters drinking water/day; adjust for activity, weather to stay hydrated 💧',
        'Sip 100-150 ml every 2-3 hours; keep a small bottle handy 🥤',
        'Dehydration signs: Confusion, dry mouth, low urine output; drink promptly 😓',
        'Limit tea/coffee (<100 ml/day) to avoid dehydration, sleep issues 🚫',
        'Use filtered water; sterilize bottles to prevent bacterial infections 🧼'
      ],
      te: [
        '1.5-2 లీటర్లు తాగునీరు/రోజు; ఆక్టివిటీ, వాతావరణానికి సర్దుబాటు చేయండి 💧',
        'ప్రతి 2-3 గంటలకు 100-150 ml సిప ; చిన్న బాటిల సిద్ధంగా ఉంచండి 🥤',
        'డీహైడ్రేషన్ సంకేతాలు: గందరగోళం, నోరు ఆరడం, తక్కువ మూత్రం; త్వరగా తాగండి 😓',
        'డీహైడ్రేషన్, నిద్ర సమస్యల నివారణకు టీ/కాఫీ (<100 ml/రోజు) తగ్గించండి 🚫',
        'ఫిల్టర్ చేసిన నీరు; బాక్టీరియల్ ఇన్ఫెక్షన్ల నివారణకు బాటిల్స్ స్టెరిలైజ్ చేయండి 🧼'
      ]
    };
    sleep = {
      en: [
        '7-8 hours/night for immune health, memory, and emotional balance 😴',
        'Bedtime routine: No screens 2 hours before, try warm milk or reading 🌙',
        'Keep bedroom cool (20-22°C), dark, quiet; use firm mattress, pillows 🛌',
        'Avoid heavy meals, caffeine after noon to prevent sleep disruption 💤',
        'Manage stress (health, family) with meditation, light stretching 😊',
        'Frequent waking or snoring may indicate sleep apnea; consult doctor 😩'
      ],
      te: [
        '7-8 గంటలు/రాత్రి రోగనిరోధక ఆరోగ్యం, జ్ఞాపకశక్తి, భావోద్వేగ బ్యాలెన్స్ కోసం 😴',
        'నిద్ర రొటీన్: నిద్రకు 2 గంటల ముందు స్క్రీన్స్ లేకుండా, వెచ్చని పాలు లేదా చదవండి 🌙',
        'బెడ్‌రూమ్ చల్లగా (20-22°C), చీకటిగా, నిశ్శబ్దంగా; గట్టి మ్యాట్రెస్, దిండ్లు 🛌',
        'నిద్ర భంగం నివారణకు మధ్యాహ్నం తర్వాత భారీ భోజనం, కెఫీన్ నివారించండి 💤',
        'ఒత్తిడి (ఆరోగ్యం, కుటుంబం) ధ్యానం, లైట్ స్ట్రెచింగ్‌తో నిర్వహించండి 😊',
        'తరచూ మేల్కొనడం లేదా గురక స్లీప్ అప్నియా సూచిస్తాయి; డాక్టర్‌ను సంప్రదించండి 😩'
      ]
    };
    nutrients = {
      en: [
        'Calories: 1400-2000 kcal/day based on activity to maintain health 🍽️',
        'Carbohydrates: 150-200g from grains, fruits for energy, digestion 🥞',
        'Proteins: 50-60g from fish, beans, dairy to preserve muscle mass 🦴',
        'Vitamin C (75-90mg): For immunity, skin; from oranges, bell peppers 🍊',
        'Vitamin D (1000-1200 IU): For bones; from sun, supplements; deficiency risks falls ☀️',
        'Calcium (1200mg): For bones, teeth; from milk, greens; low levels cause fragility 🧀',
        'Iron (8mg): For energy; from greens, fortified cereals; low iron risks anemia 😓',
        'Supplements only with doctor’s approval; excess risks organ damage 👩‍⚕️'
      ],
      te: [
        'కేలరీలు: 1400-2000 kcal/రోజు, ఆక్టివిటీ ఆధారంగా ఆరోగ్య నిర్వహణకు 🍽️',
        'కార్బోహైడ్రేట్స్: 150-200g ధాన్యాలు, పండ్ల నుండి శక్తి, జీర్ణం కోసం  ',
        'ప్రోటీన్లు: 50-60g చేపలు, బీన్స్, డైరీ నుండి కండరాల సంరక్షణకు 🦴',
        'విటమిన్ C (75-90mg): రోగనిరోధక శక్తి, చర్మం; నారింజ, బెల్ పెప్స్ నుండి 🍊',
        'Vitamin D (1000-1200 IU): For bones; from sun, supplements; deficiency risks falls ☀️',
        'Calcium (1200mg): For bones, teeth; from milk, yogurt, greens; calcium low calcium causes fragility 😓🧤',
        'Iron (8mg): For energy; from greens, iron, fortified cereals; iron deficiency anemia 😴',
        'Supplements only with doctor’s approval; excess risks organ damage 👶‍⚕️'
      ]
    };
    disadvantages = {
      en: [
        'Excess salt/sugar: Worsens hypertension, heart disease, diabetes risk 😓',
        'Overexertion: Risks fractures, falls, heart strain; avoid intense workouts 🚫',
        'Excess water: Hyponatremia (confusion, seizures); monitor intake carefully 🚫',
        'Excess supplements: Toxicity (e.g., Vitamin D harms kidneys); medical advice needed ⚠️',
        'Poor hygiene: Contaminated food risks infections, weakened immunity 🧼',
        'Skipping meals: Causes weakness, weight loss, nutrient deficiency 😩',
        'Excess caffeine: Disrupts sleep, worsens blood pressure, anxiety 😴',
        'Ignoring health issues: Delaying check-ups risks worsening chronic conditions 👶'
      ],
      te: [
        'ఎక్కువ ఉప్పు/చక్కెర: హైపర్టెన్షన్, గుండె జబ్బు, డయాబెటిస్ రిస్క్‌ను మరింత తీవ్రతరం చేస్తాయి 😓',
        'ఓవర్‌ఎక్సర్షన్: ఫ్రాక్చర్స్, గాయం, గర, గుండె, ఒత్తిడి రిస్క్; తీవ్రమ వ్యాయామాలు నివారించండి 🚫',
        'ఎక్కవడం నీరు: హం: हाइपोन (confusion, seizures); తీసుకోవడం గమనించండి 🚫',
        'ఎక్కవడం సప్లిమెంట్స్: టాక్సిసిటీ (e.g., Vitamin D harms kidneys); medical doctor’s advice needed ⚠️',
        'Poor hygiene practices: Contaminated food risks increases infections, weakened immune system 😷🧤',
        'Skipping meals: Causes weakness, fatigue, weight loss, nutrient deficiencies 😩',
        'Excessive caffeine consumption: Disrupts sleep patterns, worsens anxiety, increases blood pressure, anxiety 😴',
        'Ignoring health issues: Delaying medical check-ups risks worsening chronic conditions 👶‍⚕️'
      ]
    };
    quote = { en: 'Stay active, stay strong, live long.', te: 'సక్రియంగా ఉండండి, బలంగా ఉండండి, ఎక్కువ కాలం జీవించండి.' };
    }

    document.getElementById('age').innerText = `Your Age: ${age} years`;
    document.getElementById('category').innerText = `Age Category: ${category[lang] || category.en}`;
    populateList('food', food);
    populateList('yoga', yoga);
    populateList('workout', workout);
    populateList('water', water);
    populateList('sleep', sleep);
    populateList('nutrients', nutrients);
    populateList('disadvantages', disadvantages);

    const result = document.getElementById('result');
    result.classList.remove('hidden');
    result.setAttribute('aria-live', 'polite');
}

function populateList(category, data) {
    const lang = document.getElementById('language').value || 'en';
    const enList = document.getElementById(`${category}-en`);
    const teList = document.getElementById(`${category}-te`);
    const enContainer = document.getElementById(`${category}-en-container`);
    const teContainer = document.getElementById(`${category}-te-container`);

    enList.innerHTML = '';
    teList.innerHTML = '';

    const enFragment = document.createDocumentFragment();
    data.en.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        enFragment.appendChild(li);
    });
    enList.appendChild(enFragment);

    const teFragment = document.createDocumentFragment();
    data.te.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        teFragment.appendChild(li);
    });
    teList.appendChild(teFragment);

    if (lang === 'en') {
        enContainer.classList.remove('hidden');
        enContainer.style.width = '100%';
        teContainer.classList.add('hidden');
    } else if (lang === 'te') {
        teContainer.classList.remove('hidden');
        teContainer.style.width = '100%';
        enContainer.classList.add('hidden');
    } else {
        enContainer.classList.remove('hidden');
        teContainer.classList.remove('hidden');
        enContainer.style.width = '48%';
        teContainer.style.width = '48%';
    }
}