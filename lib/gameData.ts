import { Location } from '@/types/game';

export const gameLocations: Location[] = [
  {
    id: 'eiffel-tower',
    name: 'Eiffel Tower',
    coordinates: [48.8584, 2.2945],
    country: 'France',
    description: 'An iconic iron lattice tower located on the Champ de Mars in Paris.',
    category: 'landmark',
    questions: [
      {
        id: 'q1',
        text: 'In which year was the Eiffel Tower completed?',
        type: 'multiple-choice',
        options: ['1887', '1889', '1891', '1893'],
        correctAnswer: 1,
        points: 10,
        hint: 'It was built for the 1889 World\'s Fair.'
      },
      {
        id: 'q2',
        text: 'The Eiffel Tower is approximately how tall?',
        type: 'multiple-choice',
        options: ['300m', '324m', '350m', '380m'],
        correctAnswer: 1,
        points: 10,
        hint: 'It\'s about the height of an 81-story building.'
      }
    ]
  },
  {
    id: 'statue-of-liberty',
    name: 'Statue of Liberty',
    coordinates: [40.6892, -74.0445],
    country: 'USA',
    description: 'A neoclassical sculpture on Liberty Island in New York Harbor.',
    category: 'landmark',
    questions: [
      {
        id: 'q3',
        text: 'Which country gifted the Statue of Liberty to the United States?',
        type: 'multiple-choice',
        options: ['United Kingdom', 'France', 'Italy', 'Germany'],
        correctAnswer: 1,
        points: 10,
        hint: 'The same country that built the Eiffel Tower.'
      },
      {
        id: 'q4',
        text: 'What does the Statue of Liberty symbolize?',
        type: 'multiple-choice',
        options: ['Freedom and Democracy', 'Victory in War', 'Industrial Progress', 'Maritime Trade'],
        correctAnswer: 0,
        points: 15
      }
    ]
  },
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    coordinates: [27.1750, 78.0422],
    country: 'India',
    description: 'An ivory-white marble mausoleum in Agra, built by Mughal emperor Shah Jahan.',
    category: 'cultural',
    questions: [
      {
        id: 'q5',
        text: 'The Taj Mahal was built in memory of which person?',
        type: 'multiple-choice',
        options: ['Shah Jahan\'s wife Mumtaz Mahal', 'Shah Jahan\'s father', 'Shah Jahan\'s son', 'A Hindu deity'],
        correctAnswer: 0,
        points: 10
      },
      {
        id: 'q6',
        text: 'In which century was the Taj Mahal built?',
        type: 'multiple-choice',
        options: ['15th century', '16th century', '17th century', '18th century'],
        correctAnswer: 2,
        points: 10
      }
    ]
  },
  {
    id: 'great-wall',
    name: 'Great Wall of China',
    coordinates: [40.4319, 116.5704],
    country: 'China',
    description: 'A series of fortifications made of various materials, generally built along an east-to-west line.',
    category: 'historical',
    questions: [
      {
        id: 'q7',
        text: 'Approximately how long is the Great Wall of China?',
        type: 'multiple-choice',
        options: ['5,000 km', '10,000 km', '13,000 km', '20,000 km'],
        correctAnswer: 2,
        points: 15,
        hint: 'It\'s longer than the distance from New York to Los Angeles.'
      },
      {
        id: 'q8',
        text: 'The Great Wall was primarily built to protect against which group?',
        type: 'multiple-choice',
        options: ['Mongolian nomads', 'Japanese samurai', 'European traders', 'Indian armies'],
        correctAnswer: 0,
        points: 10
      }
    ]
  },
  {
    id: 'colosseum',
    name: 'Colosseum',
    coordinates: [41.8902, 12.4922],
    country: 'Italy',
    description: 'An oval amphitheatre in the centre of Rome, the largest ancient amphitheatre ever built.',
    category: 'historical',
    questions: [
      {
        id: 'q9',
        text: 'In which century was the Colosseum completed?',
        type: 'multiple-choice',
        options: ['1st century AD', '2nd century AD', '3rd century AD', '4th century AD'],
        correctAnswer: 0,
        points: 10
      },
      {
        id: 'q10',
        text: 'What was the primary use of the Colosseum?',
        type: 'multiple-choice',
        options: ['Gladiator contests and public spectacles', 'Religious ceremonies', 'Marketplace', 'Residential housing'],
        correctAnswer: 0,
        points: 10
      }
    ]
  },
  {
    id: 'sydney-opera',
    name: 'Sydney Opera House',
    coordinates: [-33.8568, 151.2153],
    country: 'Australia',
    description: 'A multi-venue performing arts centre at Sydney Harbour.',
    category: 'cultural',
    questions: [
      {
        id: 'q11',
        text: 'The Sydney Opera House is known for its distinctive design resembling what?',
        type: 'multiple-choice',
        options: ['Sails', 'Shells', 'Waves', 'Mountains'],
        correctAnswer: 0,
        points: 10
      },
      {
        id: 'q12',
        text: 'Who designed the Sydney Opera House?',
        type: 'multiple-choice',
        options: ['Jørn Utzon', 'Frank Gehry', 'Zaha Hadid', 'Norman Foster'],
        correctAnswer: 0,
        points: 15
      }
    ]
  },
  {
    id: 'machu-picchu',
    name: 'Machu Picchu',
    coordinates: [-13.1631, -72.5450],
    country: 'Peru',
    description: 'A 15th-century Inca citadel located in the Eastern Cordillera of southern Peru.',
    category: 'cultural',
    questions: [
      {
        id: 'q13',
        text: 'Machu Picchu is located in which mountain range?',
        type: 'multiple-choice',
        options: ['Andes', 'Himalayas', 'Rockies', 'Alps'],
        correctAnswer: 0,
        points: 10
      },
      {
        id: 'q14',
        text: 'What was Machu Picchu primarily used for?',
        type: 'multiple-choice',
        options: ['Royal estate for Inca emperor', 'Military fortress', 'Agricultural center', 'Trading post'],
        correctAnswer: 0,
        points: 15
      }
    ]
  },
  {
    id: 'petra',
    name: 'Petra',
    coordinates: [30.3285, 35.4444],
    country: 'Jordan',
    description: 'An ancient Nabataean city famous for its rock-cut architecture and water conduit system.',
    category: 'historical',
    questions: [
      {
        id: 'q15',
        text: 'Petra is also known as the "Rose City" because of what?',
        type: 'multiple-choice',
        options: ['The color of the stone it is carved from', 'Rose gardens surrounding it', 'Sunset reflections', 'Historical trade in roses'],
        correctAnswer: 0,
        points: 10
      },
      {
        id: 'q16',
        text: 'In which modern-day country is Petra located?',
        type: 'multiple-choice',
        options: ['Egypt', 'Jordan', 'Syria', 'Israel'],
        correctAnswer: 1,
        points: 10
      }
    ]
  }
];

export const achievements = [
  {
    id: 'first-explorer',
    title: 'First Explorer',
    description: 'Visit your first location',
    icon: '🗺️',
    points: 10
  },
  {
    id: 'quiz-master',
    title: 'Quiz Master',
    description: 'Answer 10 questions correctly',
    icon: '🧠',
    points: 50
  },
  {
    id: 'world-traveler',
    title: 'World Traveler',
    description: 'Explore 5 different locations',
    icon: '✈️',
    points: 100
  },
  {
    id: 'perfect-score',
    title: 'Perfect Score',
    description: 'Get all questions right at a location',
    icon: '⭐',
    points: 25
  },
  {
    id: 'continent-hopper',
    title: 'Continent Hopper',
    description: 'Visit locations on 3 different continents',
    icon: '🌍',
    points: 150
  }
];

