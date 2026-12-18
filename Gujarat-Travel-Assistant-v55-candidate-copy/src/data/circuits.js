// Multi-destination circuits. Only the suggested ORDER of places is given.
// Distances, travel times and number of days are intentionally left out (Verification Pending).
export const circuits = [
  {
    id: 'saurashtra-darshan',
    title: { gu: 'સૌરાષ્ટ્ર: દ્વારકા – સોમનાથ – ગીર', en: 'Saurashtra: Dwarka – Somnath – Gir' },
    summary: {
      gu: 'દ્વારકા (ચાર ધામ), સોમનાથ (પ્રથમ જ્યોતિર્લિંગ) અને ગીર નેશનલ પાર્કને એક પ્રવાસમાં જોડતો સૂચિત ક્રમ.',
      en: 'A suggested order combining Dwarka (Char Dham), Somnath (first Jyotirlinga) and Gir National Park in one trip.',
    },
    stops: ['dwarka', 'somnath', 'gir-national-park'],
  },
  {
    id: 'dang-hills',
    title: { gu: 'ડાંગ: સાપુતારા – ગીરા ધોધ', en: 'Dang: Saputara – Gira Waterfall' },
    summary: {
      gu: 'સાપુતારા હિલ સ્ટેશન સાથે ડાંગ જિલ્લાનો ગીરા ધોધ (મોસમી ધોધ, વરસાદ પછી જોવા જેવો).',
      en: 'Saputara hill station with Gira Waterfall in Dang district (a seasonal waterfall, best seen after the rains).',
    },
    stops: ['saputara', 'gira-waterfall'],
  },
  {
    id: 'surat-valsad-coast',
    title: { gu: 'દક્ષિણ ગુજરાત કિનારો: ડુમસ – તિથલ', en: 'South Gujarat coast: Dumas – Tithal' },
    summary: {
      gu: 'સુરત નજીકનો ડુમસ બીચ અને વલસાડનો તિથલ બીચ એક જ પ્રવાસમાં.',
      en: 'Dumas Beach near Surat and Tithal Beach in Valsad in one trip.',
    },
    stops: ['dumas-beach', 'tithal-beach'],
  },
  {
    id: 'narmada-heritage',
    title: { gu: 'નર્મદા કિનારો: કબીરવડ – સ્ટેચ્યુ ઓફ યુનિટી', en: 'Narmada trail: Kabirvad – Statue of Unity' },
    summary: {
      gu: 'ભરૂચ નજીક નર્મદા પરનો કબીરવડ અને કેવડિયા ખાતેનું સ્ટેચ્યુ ઓફ યુનિટી, નર્મદા નદીના બે સ્થળો એક પ્રવાસમાં.',
      en: 'Kabirvad on the Narmada near Bharuch and the Statue of Unity at Kevadia, two Narmada-side places in one trip.',
    },
    stops: ['kabirvad', 'statue-of-unity'],
  },
  {
    id: 'surat-ukai',
    title: { gu: 'સુરત અને ઉકાઈ ડેમ', en: 'Surat and Ukai Dam' },
    summary: {
      gu: 'સુરત શહેરના સ્થળો સાથે તાપી જિલ્લાનો ઉકાઈ ડેમ (વલ્લભ સાગર) એક પ્રવાસમાં.',
      en: 'Surat city sights along with Ukai Dam (Vallabh Sagar) in Tapi district in one trip.',
    },
    stops: ['surat-city', 'ukai-dam'],
  },
  {
    id: 'kutch-saurashtra',
    title: { gu: 'કચ્છ અને સૌરાષ્ટ્ર: રણ – દ્વારકા – સોમનાથ – ગીર', en: 'Kutch & Saurashtra: Rann – Dwarka – Somnath – Gir' },
    summary: {
      gu: 'કચ્છના રણથી શરૂ કરી દ્વારકા, સોમનાથ અને ગીર નેશનલ પાર્ક સુધીનો સૂચિત ક્રમ.',
      en: 'A suggested order starting at the Rann of Kutch, then Dwarka, Somnath and Gir National Park.',
    },
    stops: ['rann-of-kutch', 'dwarka', 'somnath', 'gir-national-park'],
  },
  {
    id: 'dang-nature',
    title: { gu: 'ડાંગ પ્રકૃતિ: વઘઈ બોટનિકલ ગાર્ડન – ગીરા ધોધ – ગિરમાળ ધોધ', en: 'Dang nature: Waghai Botanical Garden – Gira – Girmal' },
    summary: {
      gu: 'ડાંગ જિલ્લાનો વઘઈ બોટનિકલ ગાર્ડન, ગીરા ધોધ અને ગિરમાળ ધોધ એક પ્રવાસમાં. સત્તાવાર પેજ આ સ્થળોને એકબીજાના નજીકના આકર્ષણ તરીકે દર્શાવે છે.',
      en: 'Waghai Botanical Garden, Gira Waterfall and Girmal Waterfall in Dang district in one trip. The official pages list these places as nearby attractions of one another.',
    },
    stops: ['waghai-botanical-garden', 'gira-waterfall', 'girmal-waterfall'],
  },
  {
    id: 'waghai-vansda-padam',
    title: { gu: 'જંગલ અને ઇકો: વઘઈ – વાંસદા નેશનલ પાર્ક – પદમ ડુંગરી', en: 'Forest & eco: Waghai – Vansda National Park – Padam Dungri' },
    summary: {
      gu: 'વઘઈ બોટનિકલ ગાર્ડન, વાંસદા નેશનલ પાર્ક અને પદમ ડુંગરી ઇકો ટુરિઝમ એક પ્રવાસમાં. સત્તાવાર પેજ આ સ્થળોને નજીકના આકર્ષણ તરીકે દર્શાવે છે.',
      en: 'Waghai Botanical Garden, Vansda National Park and Padam Dungri Eco Tourism in one trip. The official pages list these as nearby attractions.',
    },
    stops: ['waghai-botanical-garden', 'vansda-national-park', 'padam-dungri-eco-tourism'],
  },
  {
    id: 'diu-gir-somnath',
    title: { gu: 'દીવ – ગીર – સોમનાથ', en: 'Diu – Gir – Somnath' },
    summary: {
      gu: 'દીવ ટાપુ સાથે ગીર નેશનલ પાર્ક અને સોમનાથ મંદિર. ઇન્ક્રેડિબલ ઇન્ડિયા આ બંનેને દીવ નજીકનાં સ્થળો તરીકે દર્શાવે છે.',
      en: 'Diu island with Gir National Park and Somnath Temple. Incredible India lists both as places near Diu.',
    },
    stops: ['diu', 'gir-national-park', 'somnath'],
  },
  {
    id: 'patan-modhera',
    title: { gu: 'ઉત્તર ગુજરાત હેરિટેજ: રાણકી વાવ – મોઢેરા', en: 'North Gujarat heritage: Rani ki Vav – Modhera' },
    summary: {
      gu: 'પાટણની રાણકી વાવ અને મહેસાણા જિલ્લાનું મોઢેરા સૂર્ય મંદિર. સત્તાવાર પેજ બંનેને એકબીજાના નજીકના આકર્ષણ તરીકે દર્શાવે છે.',
      en: 'Rani ki Vav in Patan and Modhera Sun Temple in Mehsana district. The official pages list each as a nearby attraction of the other.',
    },
    stops: ['rani-ki-vav', 'modhera-sun-temple'],
  },
  {
    id: 'ahmedabad-north-heritage',
    title: { gu: 'અમદાવાદ થી ઉત્તર ગુજરાત: અમદાવાદ – મોઢેરા – રાણકી વાવ', en: 'Ahmedabad to North Gujarat: Ahmedabad – Modhera – Rani ki Vav' },
    summary: {
      gu: 'અમદાવાદથી શરૂ કરી મોઢેરા અને રાણકી વાવ સુધીનો સૂચિત ક્રમ. સત્તાવાર પેજ મુજબ અમદાવાદ એરપોર્ટ બંને માટે સૌથી નજીકનું એરપોર્ટ છે.',
      en: 'A suggested order starting at Ahmedabad, then Modhera and Rani ki Vav. According to the official pages, Ahmedabad Airport is the nearest airport for both.',
    },
    stops: ['ahmedabad', 'modhera-sun-temple', 'rani-ki-vav'],
  },
  {
    id: 'vadodara-champaner-unity',
    title: { gu: 'મધ્ય ગુજરાત: વડોદરા – ચાંપાનેર-પાવાગઢ – સ્ટેચ્યુ ઓફ યુનિટી', en: 'Central Gujarat: Vadodara – Champaner-Pavagadh – Statue of Unity' },
    summary: {
      gu: 'વડોદરા, ચાંપાનેર-પાવાગઢ અને સ્ટેચ્યુ ઓફ યુનિટીનો સૂચિત ક્રમ. સત્તાવાર પેજ આ સ્થળોને એકબીજાના નજીકના આકર્ષણ તરીકે દર્શાવે છે.',
      en: 'A suggested order for Vadodara, Champaner-Pavagadh and the Statue of Unity. The official pages list these as nearby attractions of one another.',
    },
    stops: ['vadodara', 'champaner-pavagadh', 'statue-of-unity'],
  },
  {
    id: 'dholavira-rann',
    title: { gu: 'કચ્છ: ધોળાવીરા – ગ્રેટ રણ ઓફ કચ્છ', en: 'Kutch: Dholavira – Great Rann of Kutch' },
    summary: {
      gu: 'ધોળાવીરા હડપ્પન સાઇટ અને ગ્રેટ રણ ઓફ કચ્છ. સત્તાવાર ધોળાવીરા પેજ રણને નજીકના આકર્ષણ તરીકે દર્શાવે છે.',
      en: 'The Dholavira Harappan site and the Great Rann of Kutch. The official Dholavira page lists the Rann as a nearby attraction.',
    },
    stops: ['dholavira', 'rann-of-kutch'],
  },
  {
    id: 'junagadh-gir',
    title: { gu: 'જૂનાગઢ–ગિરનાર અને ગીર નેશનલ પાર્ક', en: 'Junagadh–Girnar and Gir National Park' },
    summary: {
      gu: 'જૂનાગઢ અને ગિરનાર સાથે ગીર નેશનલ પાર્ક. સત્તાવાર જૂનાગઢ પેજ જંગલ સફારી તરીકે ગીરને દર્શાવે છે.',
      en: 'Junagadh and Girnar with Gir National Park. The official Junagadh page lists Gir under things to do as a jungle safari.',
    },
    stops: ['junagadh-girnar', 'gir-national-park'],
  },
  {
    id: 'purna-saputara',
    title: { gu: 'ડાંગ: પૂર્ણા અભયારણ્ય અને સાપુતારા', en: 'Dang: Purna Sanctuary and Saputara' },
    summary: {
      gu: 'પૂર્ણા વન્યજીવ અભયારણ્ય અને સાપુતારા. સત્તાવાર પૂર્ણા પેજ ડોન હિલ સ્ટેશન (સાપુતારા)ને નજીકના આકર્ષણ તરીકે દર્શાવે છે.',
      en: 'Purna Wildlife Sanctuary and Saputara. The official Purna page lists Don Hill Station (Saputara) as a nearby attraction.',
    },
    stops: ['purna-wildlife-sanctuary', 'saputara'],
  },
  {
    id: 'purna-mahal',
    title: { gu: 'ડાંગ: પૂર્ણા અભયારણ્ય અને મહાલ ઇકો કેમ્પસાઇટ', en: 'Dang: Purna Sanctuary and Mahal Eco Campsite' },
    summary: {
      gu: 'મહાલ ઇકો કેમ્પસાઇટ પૂર્ણા અભયારણ્યની વચ્ચે આવેલી છે (સત્તાવાર ગુજરાત ટુરિઝમ પેજ).',
      en: 'Mahal Eco Campsite lies in the middle of Purna Wildlife Sanctuary (official Gujarat Tourism page).',
    },
    stops: ['purna-wildlife-sanctuary', 'mahal-eco-campsite'],
  },
  {
    id: 'padam-unai',
    title: { gu: 'પદમ ડુંગરી અને ઉનાઈ', en: 'Padam Dungri and Unai' },
    summary: {
      gu: 'સત્તાવાર પદમ ડુંગરી પેજ ઉનાઈને નજીકના સ્થળ તરીકે દર્શાવે છે.',
      en: 'The official Padam Dungri page lists Unai as a nearby site.',
    },
    stops: ['padam-dungri-eco-tourism', 'unai-hot-springs'],
  },
  {
    id: 'ukai-songadh',
    title: { gu: 'ઉકાઈ ડેમ અને સોનગઢ કિલ્લો', en: 'Ukai Dam and Songadh Fort' },
    summary: {
      gu: 'સત્તાવાર ઇન્ક્રેડિબલ ઇન્ડિયા પેજ સોનગઢ કિલ્લાને ઉકાઈ ડેમ નજીક દર્શાવે છે.',
      en: 'The official Incredible India page places Songadh Fort near Ukai Dam.',
    },
    stops: ['ukai-dam', 'songadh-fort'],
  },
  {
    id: 'indus-lothal-dholavira',
    title: { gu: 'સિંધુ સંસ્કૃતિ: લોથલ અને ધોળાવીરા', en: 'Indus Valley sites: Lothal and Dholavira' },
    summary: {
      gu: 'સત્તાવાર લોથલ પેજ ધોળાવીરાને સંબંધિત સિંધુ સંસ્કૃતિ સ્થળ તરીકે દર્શાવે છે. બંને વચ્ચે અંતર અલગથી તપાસો.',
      en: 'The official Lothal page lists Dholavira as a related Indus Valley site. Check the distance between them separately.',
    },
    stops: ['lothal', 'dholavira'],
  },
  {
    id: 'ahmedabad-lothal',
    title: { gu: 'અમદાવાદ અને લોથલ', en: 'Ahmedabad and Lothal' },
    summary: {
      gu: 'સત્તાવાર લોથલ પેજ અમદાવાદથી આશરે 80 કિમી દર્શાવે છે અને સાબરમતી આશ્રમને નજીકનું આકર્ષણ ગણાવે છે.',
      en: 'The official Lothal page gives about 80 km from Ahmedabad and lists Sabarmati Ashram as a nearby attraction.',
    },
    stops: ['ahmedabad', 'lothal'],
  },
  {
    id: 'dholavira-narayan',
    title: { gu: 'કચ્છ: ધોળાવીરા અને નારાયણ સરોવર', en: 'Kutch: Dholavira and Narayan Sarovar' },
    summary: {
      gu: 'સત્તાવાર ધોળાવીરા પેજ નારાયણ સરોવરને નજીકના આકર્ષણ તરીકે દર્શાવે છે. બંને વચ્ચેનું અંતર Google Maps પર તપાસો.',
      en: 'The official Dholavira page lists Narayan Sarovar as a nearby attraction. Check the distance between them on Google Maps.',
    },
    stops: ['dholavira', 'narayan-sarovar'],
  },
  {
    id: 'somnath-madhavpur',
    title: { gu: 'સોમનાથ અને માધવપુર', en: 'Somnath and Madhavpur' },
    summary: {
      gu: 'સત્તાવાર માધવપુર પેજ સોમનાથ મંદિરને નજીકનું આકર્ષણ અને સોમનાથથી 73 કિમી દર્શાવે છે.',
      en: 'The official Madhavpur page lists Somnath Temple as a nearby attraction, 73 km away.',
    },
    stops: ['somnath', 'madhavpur-ghed'],
  },
  {
    id: 'somnath-chorwad',
    title: { gu: 'સોમનાથ અને ચોરવાડ બીચ', en: 'Somnath and Chorwad Beach' },
    summary: {
      gu: 'સત્તાવાર ચોરવાડ પેજ બીચને સોમનાથથી ફરવાના સ્થળ તરીકે દર્શાવે છે (આશરે 35 કિમી). બીચ તરવા માટે અસુરક્ષિત છે.',
      en: 'The official Chorwad page presents the beach as an excursion from Somnath (about 35 km). The beach is unsafe for swimming.',
    },
    stops: ['somnath', 'chorwad-beach'],
  },
  {
    id: 'somnath-prabhas-museum',
    title: { gu: 'સોમનાથ મંદિર અને પ્રભાસ પાટણ મ્યુઝિયમ', en: 'Somnath Temple and Prabhas Patan Museum' },
    summary: {
      gu: 'સત્તાવાર મ્યુઝિયમ પેજ મુજબ મ્યુઝિયમ સોમનાથ મંદિરથી 300 મીટર ઉત્તરે છે.',
      en: 'According to the official museum page, the museum is 300 m north of the Somnath Temple.',
    },
    stops: ['somnath', 'prabhas-patan-museum'],
  },
];
