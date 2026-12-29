// Everything the site shows lives here. 
const WHATSAPP = '201556689303';                         // the number the WhatsApp button opens
const PHONES = ['+20 155 668 9303', '+20 115 466 6313', '+20 105 500 1873'];

const FIELDS = {
  edu:    { t: 'Teachers', subs: { hist: 'History', phys: 'Physics', math: 'Math', bio: 'Biology', chem: 'Chemistry', eng: 'English' } },
  food:   { t: 'Food', subs: { rest: 'Restaurants', cafe: 'Cafés and desserts' } },
  gym:    { t: 'Gyms' },
  travel: { t: 'Travel', subs: { egypt: 'In Egypt', world: 'Abroad', serve: 'Travel services' } },
  estate: { t: 'Real estate' },
  clinic: { t: 'Clinics' },
};

// number of the picture | field | subject | the line on the poster. The order is the order on the site.
const POSTERS = `
76|edu|hist|The French Campaign
97|edu|bio|Booking is out
118|edu|phys|Heart of the atom
90|edu|hist|Back in time
104|edu|math|Look from another angle
121|edu|chem|Chemistry is not hard
30|edu|hist|The Battle of Abu Qir
83|edu|eng|Grammar, quickly
109|edu|phys|Heat it up with us
103|edu|bio|Go deep
127|edu|hist|The Day of Hattin
113|edu|math|Next level
125|edu|chem|Clear as crystal
100|edu|eng|The knockout
17|edu|phys|Will you ace physics?
99|edu|bio|It's in the genes
93|edu|hist|Open the treasure
106|edu|phys|Ready for takeoff?
117|edu|math|Crack the code
95|edu|chem|Find the unknown
37|edu|hist|History, with the falcon
87|edu|eng|Speak English
8|edu|bio|Law of the jungle
102|edu|phys|The clock is ticking
58|edu|hist|1919 Revolution revision
115|edu|math|On the same wave
96|edu|chem|Booking is open
119|edu|phys|The force of reaction
120|edu|hist|The crossing
105|edu|bio|Under the microscope
84|edu|eng|The last scene
98|edu|math|There is a way out
15|edu|phys|Physics has a boss
111|edu|hist|Voice of the people
86|edu|chem|React
114|edu|bio|Bone by bone
126|edu|phys|Newton's laws
18|edu|hist|History, in the desert
112|edu|math|New problems every day
92|edu|chem|Charge your grades
124|edu|hist|Hello, Alexandria
123|edu|phys|Light up your mind
122|edu|bio|From the heart
94|edu|eng|Write it right
108|edu|math|Calculus revision
107|edu|hist|Story of the canal
110|edu|phys|Magnetism from the start
101|edu|chem|Organic made easy
89|edu|bio|Inside biology
85|edu|math|Build it right
81|edu|hist|The 1952 Revolution
116|edu|phys|Tuned in
91|edu|hist|Hop on
88|edu|math|Save your seat
64|edu|phys|The spark
80|edu|hist|Unit two
35|edu|phys|Magnetic field
1|edu|hist|Follow us
54|edu|hist|Historians talking
27|food|rest|No thinking needed
10|food|cafe|Brownies
53|food|rest|The sound of crunch
44|food|cafe|Cool your day
2|food|rest|Flavor on fire
16|food|rest|A bigger crunch
38|food|cafe|Energy on ice
49|food|rest|The original crunch
29|food|cafe|Drowning in happiness
75|food|rest|Hot from the oven
82|food|cafe|Cool down and focus
51|gym||Go past your limits
34|gym||Strength, no ceiling
43|gym||Focus, press play
24|gym||Built for the strong
47|gym||Break your limits today
68|travel|world|Dubai
12|travel|egypt|Sharm El Sheikh
63|travel|world|Japan
71|travel|egypt|Siwa, another world
20|travel|world|Netherlands
14|travel|egypt|Nuweiba
0|travel|world|Maldives
74|travel|egypt|Cairo to Siwa, boarding pass
32|travel|world|Switzerland
78|travel|egypt|Aswan
66|travel|world|Italy
65|travel|egypt|Siwa, the adventure
67|travel|egypt|Dahab, jump in
48|travel|world|Greece
9|travel|egypt|Siwa, switch off
79|travel|world|Morocco
61|travel|egypt|Luxor, bigger than any photo
19|travel|world|Malaysia
5|travel|egypt|Dahab in one poster
40|travel|world|Spain
41|travel|egypt|Siwa in 3D letters
3|travel|world|Thailand
57|travel|egypt|Luxor
52|travel|egypt|Siwa, new season
26|travel|egypt|Trips inside Egypt
11|travel|egypt|Nile cruise
62|travel|serve|Honeymoon trips
55|travel|serve|Hotels and resorts
23|travel|serve|Flight booking
46|travel|serve|Airport transfer
72|estate||Attract, value that lasts
56|estate||Smart City, a city that thinks
25|estate||Attract, the staircase
50|estate||Smart City, open the door
28|estate||Attract, the model
31|estate||Smart City, the circuit
13|estate||Attract, the desert
70|estate||Attract, above the clouds
69|estate||Amaer, a home to pass on
22|estate||Attract, where dreams come home
4|estate||Amaer, from plan to home
45|estate||Amaer, before and after
77|estate||Amaer, a home like you
33|clinic||Veneers
7|clinic||Clear aligners in green
42|clinic||Nerve pain storm
36|clinic||Whitening
60|clinic||Implants
6|clinic||Don't let your eye drown
39|clinic||Root canal
21|clinic||Enjoy it again
73|clinic||Clear aligners in blue
59|clinic||A smile made for you`.trim().split('\n').map(l => { const [n, f, s, t] = l.split('|'); return { n: +n, f, s, t }; });

// c: the light the video throws on the stage
const KINDS = { ads: 'Brand ads', cars: 'Cars', med: 'Medical', est: 'Real estate', story: 'Stories and content' };
const VIDEOS = [
  { id: 'okardia', k: 'est', c: '#2f6dff', s: 22, t: 'Okardia', l: 'A walk around the compound: location, progress and payment plan' },
  { id: 'oldreal', k: 'ads', c: '#a01016', s: 31, t: 'Old Real', l: 'An old red TV works its way up to a throne' },
  { id: 'hosny', k: 'med', c: '#2b8b9c', s: 35, t: 'Dr Ahmed Hosny', l: 'Getting a tooth out and an implant in on the same day' },
  { id: 'lego', k: 'ads', c: '#980c13', s: 64, t: 'The LEGO story', l: 'How a wooden toy from 1932 ended up in cinemas. Made for Old Real' },
  { id: 'ferrari', k: 'cars', c: '#a80d18', s: 68, t: 'Ferrari Purosangue', l: 'A tour of the car, with 3D titles placed inside the shots' },
  { id: 'lenor', k: 'ads', c: '#17c3d6', s: 37, t: 'The LENOR ad', l: 'Our own ad. A perfume page gets a proper brand' },
  { id: 'mercedes', k: 'cars', c: '#3d6bff', s: 31, t: 'Mercedes C-Class', l: 'Seven reasons to buy one, with a look at the engine and gearbox' },
  { id: 'mothers', k: 'ads', c: '#4fd0ea', s: 14, t: 'Mother’s Day Shop', l: '14 seconds, and the words move around her while she talks' },
  { id: 'eas', k: 'cars', c: '#8f1219', s: 45, t: 'The air flow sensor', l: 'A mechanic explains what the sensor does and what happens when it fails' },
  { id: 'wall', k: 'story', c: '#3c7a66', s: 35, t: 'The Empty Wall', l: 'The day the Mona Lisa went missing, 1911' },
  { id: 'land', k: 'est', c: '#e2b24a', s: 31, t: 'Your land from above', l: 'Nine plots of land, then what they could look like with houses on them' },
  { id: 'medical', k: 'med', c: '#62c32e', s: 17, t: 'A child’s story', l: 'The family thought it was an allergy. It wasn’t' },
  { id: 'tayron', k: 'cars', c: '#5c93cf', s: 30, t: 'Volkswagen Tayron', l: 'A walkaround of the car, feature by feature' },
  { id: 'reel', k: 'story', c: '#a30f30', s: 16, t: 'A question', l: 'A podcast clip with motion graphics in red' },
  { id: 'news', k: 'story', c: '#8a6f5c', s: 25, t: 'Scenarios', l: 'A news analysis series for Old Real' },
  { id: 'reels', k: 'story', c: '#f08a24', s: 22, t: 'Reels are easier than you think', l: 'What you actually need to shoot reels' },
  { id: 'lenorref', k: 'ads', c: '#8a3cf0', s: 28, t: 'A small dot', l: 'A small dot, a line, and then our logo' },
  { id: 'ittaqi', k: 'story', c: '#4c6a62', s: 15, t: 'Ittaqi Allah', l: 'A short reminder with Arabic lettering' },
];

const run = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => p + (a + i));
// bar: [colour, share]. Shares come from the strategy itself; equal shares where the file gives none.
const DECKS = [
  { id: 'elaraby', wide: 1, pages: run('ee', 1, 16), bar: [['#0f1012', 50], ['#edeae4', 35], ['#9da1a6', 10], ['#222428', 4], ['#e6392e', 1]],
    t: 'ELARABY', k: 'Concept rebrand',
    l: 'Our idea for a new ELARABY look. We redrew the letter Ain, added one red dot, and tried it on products, packaging, a store, vans and billboards. Not an official project.' },
  { id: 'bintaj', pages: ['bt1', 'bt2', ...run('pf', 3, 6)], bar: [['#e9eae5', 46], ['#11331b', 28], ['#e1d3b7', 12], ['#c7a86d', 9], ['#135434', 5]],
    t: 'Bin Taj Al Sultan', k: 'Coffee brand strategy',
    l: 'Arabic coffee you’d be proud to serve a guest. The file covers the look, the buyers and the first 90 days.' },
  { id: 'linkvalue', pages: [...run('lv', 1, 11), ...run('pf', 7, 9)], bar: [['#1b75bc', 1], ['#29c6cf', 1], ['#2bb673', 1]],
    t: 'LinkValue', k: 'Identity and strategy',
    l: 'A page that explains affiliate marketing in Arabic. We sorted out the colors, the audience and what to post.' },
  { id: 'exotic', pages: run('zx', 1, 8), bar: [['#1a0a06', 1], ['#2b8b6b', 1], ['#f8eadd', 1], ['#7f634c', 1]],
    t: 'Ziad’s Exotic Corner', k: 'Marketing strategy',
    l: 'A page about keeping exotic animals and rare plants the right way, with a plan for the first 90 days.' },
  { id: 'future', pages: ['fe1', 'fa1'], bar: [['#0b2d5b', 1], ['#1b75bc', 1], ['#12a37a', 1], ['#4cc04a', 1]],
    t: 'Future Build', k: 'Sales trainee assessment',
    l: 'A test for new sales staff, in English and Arabic. We’re only showing the covers here.' },
];

// v: pictures for the stage. Wide ones carry w.
const SERVICES = [
  { t: 'Brand strategy', l: 'Who you’re for, what you say, and why people should pick you', v: ['deck/lv1', 'deck/zx1', 'deck/bt1'] },
  { t: 'Full branding', l: 'Logo, colors, type and packaging', w: 1, v: ['deck/ee13', 'deck/ee15', 'deck/ee1'] },
  { t: 'Graphic design', l: 'Posters and social media designs', v: ['img/p16', 'img/p118', 'img/p68'] },
  { t: 'Motion graphics', l: 'Animated type and 3D, timed to the voice', v: ['vid/lego', 'vid/oldreal', 'vid/mothers'] },
  { t: 'Video editing', l: 'Reels, ads and talking videos', v: ['vid/ferrari', 'vid/hosny', 'vid/reel'] },
  { t: 'Media buying', l: 'We run the ads and keep an eye on the numbers', v: ['brand/ad1', 'brand/ad0', 'brand/ad2'] },
  { t: 'Websites', l: 'Designed and built, phone first', w: 1, v: ['deck/ee14', 'deck/ee6', 'deck/ee7'] },
  { t: 'Media kits', l: 'One file to send when someone asks about your brand', w: 1, v: ['deck/ee4', 'deck/ee8', 'deck/ee1'] },
];
const NEEDS = ['Strategy', 'Logo and branding', 'Posters', 'Videos and reels', 'Paid ads', 'Website'];
