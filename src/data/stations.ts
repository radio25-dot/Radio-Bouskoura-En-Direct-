export interface RadioStation {
  id: string;
  name: string;
  frequency: string;
  city: string;
  genre: string;
  tagline: string;
  streamUrl: string | null;
  articleSectionId: string;
  neighbors: string[];
  accentColor: string;
}

export const BOUSKOURA_STREAM_URL = 'https://mustaphi.ai.studio//stream.mp3';

export const STATIONS: RadioStation[] = [
  {
    id: 'bouskoura',
    name: 'RADIO BOUSKOURA',
    frequency: '104.5 FM',
    city: 'Bouskoura',
    genre: 'Hits & Culture',
    tagline: "MUSIC 'N' CULTURE",
    streamUrl: BOUSKOURA_STREAM_URL,
    articleSectionId: '#direct',
    neighbors: ['U Radio', 'Med Radio', 'MFM', 'Radio Ifrane', 'Azawan'],
    accentColor: '#1DB954',
  },
  {
    id: 'mars-ifrane',
    name: 'RADIO MARS',
    frequency: '91.2 FM',
    city: 'Ifrane',
    genre: "Sport 'N' Music",
    tagline: "SPORT 'N' MUSIC",
    streamUrl: null,
    articleSectionId: '#radio-mars-aziz-mustaphi',
    neighbors: ['U Radio', 'Med Radio', 'MFM', 'Bouskoura', 'Azawan'],
    accentColor: '#FACC15',
  },
  {
    id: 'ifrane',
    name: 'RADIO IFRANE',
    frequency: '98.4 FM',
    city: 'Ifrane',
    genre: 'Moyen Atlas & Patrimoine',
    tagline: 'VOIX DE LA CÈDRAIE',
    streamUrl: null,
    articleSectionId: '#origines-radio-ifrane',
    neighbors: ['Radio Mars', 'SNRT', 'MFM', 'Bouskoura', 'Azawan'],
    accentColor: '#1DB954',
  },
];
