export interface Doctor {
    id: string;
    name: string;
    specialty: string;
    experience: number;
    location: string;
    verified: boolean;
    rating: number;
}

export const matchSymptomsToSpecialty = (symptoms: string): string => {
    const input = symptoms.toLowerCase();

    if (input.includes('heart') || input.includes('chest pain') || input.includes('palpitations')) {
        return 'Cardiology';
    }
    if (input.includes('eyes') || input.includes('vision') || input.includes('blurred')) {
        return 'Ophthalmology';
    }
    if (input.includes('headache') || input.includes('nerve') || input.includes('seizure')) {
        return 'Neurology';
    }
    if (input.includes('skin') || input.includes('rash') || input.includes('itch')) {
        return 'Dermatology';
    }
    if (input.includes('bone') || input.includes('joint') || input.includes('fracture')) {
        return 'Orthopedics';
    }

    return 'General Physician';
};

export const MOCK_DOCTORS: Doctor[] = [
    {
        id: '1',
        name: 'Dr. Ahmed Khan',
        specialty: 'Cardiology',
        experience: 12,
        location: 'Islamabad',
        verified: true,
        rating: 4.8,
    },
    {
        id: '2',
        name: 'Dr. Sara Malik',
        specialty: 'General Physician',
        experience: 5,
        location: 'Rawalpindi',
        verified: true,
        rating: 4.5,
    },
    {
        id: '3',
        name: 'Dr. Usman Ali',
        specialty: 'Cardiology',
        experience: 8,
        location: 'Lahore',
        verified: false,
        rating: 4.2,
    },
    {
        id: '4',
        name: 'Dr. Maria Bibi',
        specialty: 'Dermatology',
        experience: 7,
        location: 'Karachi',
        verified: true,
        rating: 4.9,
    }
];
