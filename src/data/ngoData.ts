export interface NGO {
  id: number;
  name: string;
  description: string;
  website: string;
  image: string;
  category: string;
  location: string;
  founded: string;
  focus: string[];
  impact: string;
}

export interface NGORegion {
  id: string;
  name: string;
  ngos: NGO[];
}

export const ngoData: NGORegion[] = [
  {
    id: 'palestine',
    name: 'Palestine Relief',
    ngos: [
      {
        id: 1,
        name: 'Islamic Relief Palestine',
        description: 'Leading Islamic charity providing emergency relief, healthcare, and development programs in Palestine.',
        website: 'https://www.islamic-relief.org.uk/palestine/',
        image: '/assets/img/NGOs/islamic-relief-palestine.jpg',
        category: 'Emergency Relief',
        location: 'Palestine, UK',
        founded: '1984',
        focus: ['Emergency Aid', 'Healthcare', 'Food Security', 'Education'],
        impact: 'Helping over 2 million Palestinians annually'
      },
      {
        id: 2,
        name: 'UNRWA USA',
        description: 'Supporting Palestinian refugees through education, healthcare, and social services.',
        website: 'https://www.unrwausa.org',
        image: '/assets/img/NGOs/unrwa.png',
        category: 'Refugee Support',
        location: 'USA, Palestine',
        founded: '1949',
        focus: ['Education', 'Healthcare', 'Social Services', 'Emergency Aid'],
        impact: 'Serving 5.7 million Palestinian refugees'
      },
      {
        id: 3,
        name: 'Medical Aid for Palestinians',
        description: 'Providing essential healthcare services and medical training in Palestine.',
        website: 'https://www.map.org.uk',
        image: '/assets/img/NGOs/MedicalAidforPalestinians.jpg',
        category: 'Medical Aid',
        location: 'UK, Palestine',
        founded: '1984',
        focus: ['Healthcare', 'Medical Training', 'Emergency Medicine', 'Mental Health'],
        impact: 'Supporting 2.5 million Palestinians with healthcare'
      },
      {
        id: 4,
        name: 'Palestine Children\'s Relief Fund',
        description: 'Dedicated to providing medical and humanitarian relief to Palestinian children.',
        website: 'https://www.pcrf.net',
        image: '/assets/img/NGOs/pcrf.jpg',
        category: 'Children\'s Aid',
        location: 'USA, Palestine',
        founded: '1991',
        focus: ['Children\'s Healthcare', 'Medical Treatment', 'Emergency Relief', 'Education'],
        impact: 'Helping thousands of Palestinian children annually'
      },
      {
        id: 5,
        name: 'American Near East Refugee Aid',
        description: 'Supporting Palestinian communities through education, healthcare, and economic development.',
        website: 'https://www.anera.org',
        image: '/assets/img/NGOs/anera.png',
        category: 'Community Development',
        location: 'USA, Palestine',
        founded: '1968',
        focus: ['Education', 'Healthcare', 'Economic Development', 'Water Projects'],
        impact: 'Serving 5 million Palestinians across the region'
      },
      {
        id: 6,
        name: 'Muslim Hands Palestine',
        description: 'Islamic charity providing emergency relief and long-term development in Palestine.',
        website: 'https://muslimhands.org.uk/palestine',
        image: '/assets/img/NGOs/muslim-hands.jpg',
        category: 'Islamic Relief',
        location: 'UK, Palestine',
        founded: '1993',
        focus: ['Emergency Relief', 'Food Aid', 'Healthcare', 'Education'],
        impact: 'Supporting vulnerable Palestinian families'
      }
    ]
  },
  {
    id: 'islamic',
    name: 'Islamic Charities',
    ngos: [
      {
        id: 7,
        name: 'Islamic Relief Worldwide',
        description: 'Global Islamic charity providing emergency relief, healthcare, and development programs worldwide.',
        website: 'https://www.islamic-relief.org',
        image: '/assets/img/NGOs/islamic-relief.jpg',
        category: 'Islamic Relief',
        location: 'UK, Global',
        founded: '1984',
        focus: ['Emergency Relief', 'Healthcare', 'Education', 'Water Projects'],
        impact: 'Helping over 100 million people in 40+ countries'
      },
      {
        id: 8,
        name: 'Muslim Hands',
        description: 'International Islamic charity focused on emergency relief and sustainable development.',
        website: 'https://muslimhands.org.uk',
        image: '/assets/img/NGOs/muslim-hands.jpg',
        category: 'Islamic Relief',
        location: 'UK, Global',
        founded: '1993',
        focus: ['Emergency Aid', 'Orphan Support', 'Education', 'Healthcare'],
        impact: 'Supporting communities in 50+ countries'
      },
      {
        id: 9,
        name: 'Human Appeal',
        description: 'UK-based Islamic charity providing emergency relief and long-term development programs.',
        website: 'https://www.humanappeal.org.uk',
        image: '/assets/img/NGOs/human-appeal.png',
        category: 'Islamic Relief',
        location: 'UK, Global',
        founded: '1991',
        focus: ['Emergency Relief', 'Orphan Care', 'Water Wells', 'Education'],
        impact: 'Helping millions of people worldwide'
      },
      {
        id: 10,
        name: 'Al-Khair Foundation',
        description: 'UK-based Islamic charity providing emergency relief and development aid globally.',
        website: 'https://www.alkhair.org',
        image: '/assets/img/NGOs/al-khair-foundation.jpg',
        category: 'Islamic Relief',
        location: 'UK, Global',
        founded: '2003',
        focus: ['Emergency Aid', 'Orphan Support', 'Education', 'Healthcare'],
        impact: 'Supporting vulnerable communities worldwide'
      },
      {
        id: 11,
        name: 'Penny Appeal',
        description: 'UK-based Islamic charity providing emergency relief and sustainable development.',
        website: 'https://pennyappeal.org',
        image: '/assets/img/NGOs/penny-appeal.jpg',
        category: 'Islamic Relief',
        location: 'UK, Global',
        founded: '2009',
        focus: ['Emergency Relief', 'Orphan Care', 'Water Projects', 'Education'],
        impact: 'Transforming lives across the globe'
      },
      {
        id: 12,
        name: 'Muslim Aid',
        description: 'International Islamic charity providing emergency relief and development assistance.',
        website: 'https://www.muslimaid.org',
        image: '/assets/img/NGOs/muslim-aid.jpg',
        category: 'Islamic Relief',
        location: 'UK, Global',
        founded: '1985',
        focus: ['Emergency Relief', 'Orphan Support', 'Education', 'Healthcare'],
        impact: 'Helping millions of people in need'
      }
    ]
  },
  {
    id: 'global',
    name: 'Global Relief',
    ngos: [
      {
        id: 13,
        name: 'Doctors Without Borders',
        description: 'International humanitarian organization providing medical aid in crisis zones worldwide.',
        website: 'https://www.doctorswithoutborders.org',
        image: '/assets/img/NGOs/doctors-without-borders.svg',
        category: 'Medical Aid',
        location: 'Global',
        founded: '1971',
        focus: ['Emergency Medicine', 'Crisis Response', 'Refugee Care', 'Disease Treatment'],
        impact: 'Over 45,000 staff in 70+ countries'
      },
      {
        id: 14,
        name: 'Oxfam International',
        description: 'Global movement fighting inequality and poverty through sustainable development.',
        website: 'https://www.oxfam.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Development',
        location: 'Global',
        founded: '1995',
        focus: ['Poverty Alleviation', 'Education', 'Water Projects', 'Gender Equality'],
        impact: 'Helping over 25 million people annually'
      },
      {
        id: 15,
        name: 'Save the Children',
        description: 'Global organization fighting for children\'s rights and providing emergency aid.',
        website: 'https://www.savethechildren.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Children\'s Aid',
        location: 'Global',
        founded: '1919',
        focus: ['Children\'s Rights', 'Education', 'Emergency Relief', 'Healthcare'],
        impact: 'Reaching over 185 million children worldwide'
      },
      {
        id: 16,
        name: 'Amnesty International',
        description: 'Global movement fighting for human rights and against injustice worldwide.',
        website: 'https://www.amnesty.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Human Rights',
        location: 'Global',
        founded: '1961',
        focus: ['Human Rights', 'Legal Aid', 'Advocacy', 'Justice'],
        impact: 'Over 10 million members and supporters'
      },
      {
        id: 17,
        name: 'Greenpeace International',
        description: 'Global environmental organization fighting for climate action and environmental protection.',
        website: 'https://www.greenpeace.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Environmental',
        location: 'Global',
        founded: '1971',
        focus: ['Climate Action', 'Ocean Protection', 'Forest Conservation', 'Clean Energy'],
        impact: 'Active in over 55 countries'
      },
      {
        id: 18,
        name: 'World Vision International',
        description: 'Christian humanitarian organization focused on children and community development.',
        website: 'https://www.wvi.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Community Development',
        location: 'Global',
        founded: '1950',
        focus: ['Child Sponsorship', 'Emergency Relief', 'Development Projects', 'Education'],
        impact: 'Helping over 200 million people worldwide'
      }
    ]
  },
  {
    id: 'emergency',
    name: 'Emergency Response',
    ngos: [
      {
        id: 19,
        name: 'Red Cross International',
        description: 'Global humanitarian network providing emergency assistance and disaster relief.',
        website: 'https://www.icrc.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Emergency Relief',
        location: 'Global',
        founded: '1863',
        focus: ['Disaster Response', 'Emergency Aid', 'Healthcare', 'Refugee Support'],
        impact: 'Helping millions in crisis situations worldwide'
      },
      {
        id: 20,
        name: 'UNICEF',
        description: 'United Nations agency providing humanitarian aid to children and mothers worldwide.',
        website: 'https://www.unicef.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Children\'s Aid',
        location: 'Global',
        founded: '1946',
        focus: ['Children\'s Rights', 'Education', 'Healthcare', 'Emergency Relief'],
        impact: 'Reaching over 190 countries and territories'
      },
      {
        id: 21,
        name: 'World Food Programme',
        description: 'UN agency fighting hunger worldwide through food assistance and nutrition programs.',
        website: 'https://www.wfp.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Food Security',
        location: 'Global',
        founded: '1961',
        focus: ['Food Assistance', 'Nutrition', 'Emergency Relief', 'School Meals'],
        impact: 'Feeding over 100 million people in 80+ countries'
      },
      {
        id: 22,
        name: 'UNHCR',
        description: 'UN refugee agency protecting and supporting refugees and displaced people worldwide.',
        website: 'https://www.unhcr.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Refugee Support',
        location: 'Global',
        founded: '1950',
        focus: ['Refugee Protection', 'Emergency Shelter', 'Legal Aid', 'Integration'],
        impact: 'Protecting over 100 million displaced people'
      },
      {
        id: 23,
        name: 'CARE International',
        description: 'Global humanitarian organization fighting poverty and social injustice.',
        website: 'https://www.care.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Development',
        location: 'Global',
        founded: '1945',
        focus: ['Poverty Alleviation', 'Gender Equality', 'Emergency Response', 'Education'],
        impact: 'Reaching over 200 million people in 100+ countries'
      },
      {
        id: 24,
        name: 'Action Against Hunger',
        description: 'International humanitarian organization fighting hunger and malnutrition worldwide.',
        website: 'https://www.actionagainsthunger.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Food Security',
        location: 'Global',
        founded: '1979',
        focus: ['Hunger Relief', 'Nutrition', 'Water & Sanitation', 'Emergency Response'],
        impact: 'Helping over 25 million people in 50+ countries'
      }
    ]
  },
  {
    id: 'environmental',
    name: 'Environmental & Climate',
    ngos: [
      {
        id: 25,
        name: 'WWF International',
        description: 'Global conservation organization protecting nature and wildlife worldwide.',
        website: 'https://www.worldwildlife.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Conservation',
        location: 'Global',
        founded: '1961',
        focus: ['Wildlife Protection', 'Climate Action', 'Ocean Conservation', 'Forest Protection'],
        impact: 'Protecting over 100 species and ecosystems'
      },
      {
        id: 26,
        name: 'Conservation International',
        description: 'Protecting nature for the benefit of humanity through science and partnerships.',
        website: 'https://www.conservation.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Conservation',
        location: 'Global',
        founded: '1987',
        focus: ['Biodiversity', 'Climate Solutions', 'Ocean Protection', 'Indigenous Rights'],
        impact: 'Protecting over 6 million km² of marine areas'
      },
      {
        id: 27,
        name: 'The Nature Conservancy',
        description: 'Global environmental organization protecting lands and waters for nature and people.',
        website: 'https://www.nature.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Conservation',
        location: 'Global',
        founded: '1951',
        focus: ['Land Protection', 'Water Conservation', 'Climate Solutions', 'Sustainable Development'],
        impact: 'Protecting over 125 million acres of land'
      },
      {
        id: 28,
        name: '350.org',
        description: 'Global grassroots movement fighting climate change and fossil fuel industry.',
        website: 'https://350.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Climate Action',
        location: 'Global',
        founded: '2008',
        focus: ['Climate Justice', 'Fossil Fuel Divestment', 'Renewable Energy', 'Grassroots Organizing'],
        impact: 'Mobilizing millions of climate activists worldwide'
      },
      {
        id: 29,
        name: 'Sierra Club',
        description: 'America\'s largest and most influential grassroots environmental organization.',
        website: 'https://www.sierraclub.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Environmental',
        location: 'USA, Global',
        founded: '1892',
        focus: ['Climate Action', 'Clean Energy', 'Wilderness Protection', 'Environmental Justice'],
        impact: 'Over 3.8 million members and supporters'
      },
      {
        id: 30,
        name: 'Friends of the Earth International',
        description: 'Global network of environmental organizations fighting for environmental and social justice.',
        website: 'https://www.foei.org',
        image: '/assets/img/placeholder.jpg',
        category: 'Environmental Justice',
        location: 'Global',
        founded: '1971',
        focus: ['Climate Justice', 'Environmental Rights', 'Corporate Accountability', 'Grassroots Action'],
        impact: 'Active in over 75 countries'
      }
    ]
  }
];
