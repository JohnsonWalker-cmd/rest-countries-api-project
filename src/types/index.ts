export type Region =  'Africa' | 'Americas' | 'Asia' | 'Europe' | 'Oceania' | 'Polar';

export interface Country{
    name: string;
    nativeName: string;
    region: Region;
    subregion: string;
    population: number;
    flags: {
        png: string;
        svg: string;
    }
    capital?: string;
    topLevelDomain: string[];
    currencies?: Currency[];
    languages: Language[];
    borders?: string[];
}
export interface searchbarProps{
    getCountry: string;
    setGetCountry: React.Dispatch<React.SetStateAction<string>>;
}

export interface HeaderProps{
    darkMode : boolean; // the state value
    setDarkMode : React.Dispatch<React.SetStateAction<boolean>>; // the updater function
}

export interface FilterProps {
    selectedRegion : Region | '';
    setSelectedRegion: React.Dispatch<React.SetStateAction<Region | ''>>;
}
export interface CountriesProps{
    getCountry: string;
    selectedRegion : Region | '';
}
export interface Currency {
    code: string;
    name: string;
    symbol: string;
}

export interface Language {
    iso639_1: string;
    iso639_2: string;
    name: string;
    nativeName: string;
}
