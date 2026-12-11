export const PLANT_GUIDES = [
  {
    id: 'pg-1',
    crop: 'Boro & Aman Rice (ধান)',
    season: 'Boro / Monsoon',
    region: 'Mymensingh & Sylhet Haor',
    issue: 'Rice Blast & Sheath Blight (ব্লাস্ট ও খোলপোড়া)',
    summary:
      'Diamond-shaped gray lesions on leaves during cool morning dew and high nitrogen fertilization.',
    treatment:
      'Drain standing water for 48 hours, avoid top-dressing urea, and apply Tricyclazole 75WP at DAE recommended dosage.',
  },
  {
    id: 'pg-2',
    crop: 'Potato & Tomato (আলু ও টমেটো)',
    season: 'Rabi / Winter Fog',
    region: 'Munshiganj, Bogura & Rangpur',
    issue: 'Late Blight (নাবী ধ্বসা রোগ)',
    summary:
      'Rapid water-soaked dark blotches on leaves and stems with white fungal sporulation underneath during foggy mornings.',
    treatment:
      'Preventive spray of Mancozeb + Metalaxyl every 7 days during dense fog; remove infected foliage immediately.',
  },
  {
    id: 'pg-3',
    crop: 'Mango & Litchi (আম ও লিচু)',
    season: 'Pre-Flowering / Summer',
    region: 'Rajshahi & Dinajpur',
    issue: 'Anthracnose & Hopper Burn (হপার ও অ্যানথ্রাকনোজ)',
    summary:
      'Sticky honeydew on panicles causing blossom drop and black sunken spots on young fruitlets.',
    treatment:
      'Apply Imidacloprid at pre-bloom stage (never during peak pollinator flight) paired with Carbendazim.',
  },
];

export const LIVESTOCK_GUIDES = [
  {
    id: 'lg-1',
    species: 'Dairy Cattle',
    title: 'Clinical Mastitis Early Detection & Udder Care',
    schedule: 'Daily Morning & Evening Milking',
    summary:
      'Use California Mastitis Test (CMT) paddle weekly. Watch for hot, swollen quarters, flaky milk, or sudden yield drop.',
    urgentSign: 'Fever > 103°F or hard udder quarter requires immediate vet consult.',
  },
  {
    id: 'lg-2',
    species: 'Black Bengal Goat',
    title: 'PPR Vaccination & Monsoon Deworming Calendar',
    schedule: 'Every 6 Months (Before Monsoon & Winter)',
    summary:
      'Vaccinate kids at 3 months old against Peste des Petits Ruminants (PPR). Provide dry elevated bamboo slat housing.',
    urgentSign: 'Nasal discharge with watery diarrhea and mouth ulcers.',
  },
  {
    id: 'lg-3',
    species: 'Commercial Broiler',
    title: 'Summer Heat-Stress & Gumboro Biosecurity',
    schedule: 'Days 1–35 Flock Cycle',
    summary:
      'Maintain cross-ventilation, add vitamin C + electrolytes to cool drinking water between 11 AM and 4 PM.',
    urgentSign: 'Sudden spike in flock mortality or ruffled feathers with white watery droppings.',
  },
];

export const SYMPTOM_CHECKER_DATA = [
  {
    id: 'sc-1',
    species: 'Cattle',
    symptom: 'Hard swollen udder quarter, reduced milk, fever 103.8°F',
    suspectedCondition: 'Acute Clinical Mastitis (ওলান প্রদাহ)',
    severity: 'High',
    firstAid:
      'Milk out affected quarter gently into separate bucket, apply cool compress, book immediate antibiotic Rx.',
    recommendedSpecialization: 'Cattle & Dairy',
  },
  {
    id: 'sc-2',
    species: 'Cattle',
    symptom: 'Skin nodules across neck & back with high fever and leg swelling',
    suspectedCondition: 'Lumpy Skin Disease (লাম্পি স্কিন ডিজিজ)',
    severity: 'High',
    firstAid:
      'Isolate animal, control flies/mosquitoes with neem oil & nets, avoid unprescribed steroids.',
    recommendedSpecialization: 'Pathology / Cattle',
  },
  {
    id: 'sc-3',
    species: 'Poultry',
    symptom: 'Twisted neck, greenish diarrhea, gasping in broiler/layer shed',
    suspectedCondition: 'Newcastle Disease (রাণীক্ষেত)',
    severity: 'High',
    firstAid:
      'Quarantine affected pens, disinfect drinkers, contact poultry vet immediately for flock containment.',
    recommendedSpecialization: 'Poultry & Hatchery',
  },
  {
    id: 'sc-4',
    species: 'Goat',
    symptom: 'Nasal discharge, mouth sores, foul-smelling diarrhea',
    suspectedCondition: 'PPR (পিপিআর ভাইরাস)',
    severity: 'High',
    firstAid:
      'Separate sick goats, offer oral rehydration solution, urgent supportive antibiotic + fluid prescription.',
    recommendedSpecialization: 'Goats & Black Bengal',
  },
  {
    id: 'sc-5',
    species: 'Fish',
    symptom: 'Fish gasping near pond surface at dawn, reddish ulcers on Pangasius',
    suspectedCondition: 'Low Dissolved Oxygen & Aeromonas Septicemia',
    severity: 'Moderate',
    firstAid:
      'Stop feeding for 24h, run aerators or splash water, check ammonia/pH before liming.',
    recommendedSpecialization: 'Fish & Aquaculture',
  },
  {
    id: 'sc-6',
    species: 'Plant',
    symptom: 'Dark blotches spreading rapidly on potato leaves after morning fog',
    suspectedCondition: 'Late Blight (নাবী ধ্বসা)',
    severity: 'Moderate',
    firstAid:
      'Remove heavily blighted leaves and apply preventive fungicide spray before next evening dew.',
    recommendedSpecialization: 'Agronomy / Plant Care',
  },
];

export const INITIAL_COMMUNITY_POSTS = [
  {
    id: 'qa-1',
    author: 'Farmer Rafiqul Islam',
    location: 'Trishal, Mymensingh',
    category: 'Cattle & Dairy',
    question:
      'My Holstein cross cow calved 3 weeks ago. Today her rear right quarter feels warm and milk looks slightly clotted. What should I do before video consult?',
    doctorReply:
      'Milk out that quarter completely every 4 hours into a separate container (do not mix with normal milk), wash with warm clean water, and join a Jitsi consult today so we can confirm temperature and prescribe targeted intramammary/injectable therapy.',
    repliedBy: 'Dr. Anjali Das, DVM (BAU)',
    repliesCount: 4,
    timeAgo: '25 mins ago',
  },
  {
    id: 'qa-2',
    author: 'kamrul_poultry',
    location: 'Patiya, Chattogram',
    category: 'Poultry & Broiler',
    question:
      '22-day-old broiler flock (1,200 birds) showing sudden panting and drop in feed intake between 1 PM and 4 PM. Mortality was 4 birds today.',
    doctorReply:
      'Check litter moisture and roof temperature immediately. Suspend feeding during peak heat (12 PM–4 PM), supply cool water with Vitamin C + Electrolytes, and verify Gumboro booster history.',
    repliedBy: 'Dr. Tariqul Islam, DVM (CVASU)',
    repliesCount: 6,
    timeAgo: '1 hour ago',
  },
  {
    id: 'qa-3',
    author: 'Sultana Begum',
    location: 'Paba, Rajshahi',
    category: 'Goats & Black Bengal',
    question:
      'Two 4-month-old Black Bengal kids have mild cough and watery eyes since yesterday evening rain. Have not vaccinated for PPR yet.',
    doctorReply:
      'Keep them in a dry, draft-free elevated pen immediately and measure rectal temperature. Book an instant consult—we will stabilize fever first and schedule PPR vaccination once healthy.',
    repliedBy: 'Dr. Farhana Bilkis (35th BCS)',
    repliesCount: 3,
    timeAgo: '3 hours ago',
  },
];
