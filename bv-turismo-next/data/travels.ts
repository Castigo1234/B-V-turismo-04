// Tipos de dados para as viagens
export interface TravelIncluded {
    icon: string;
    text: string;
}

export interface TravelSchedule {
    departure: string;
    return: string;
}

export interface TravelDate {
    id: string;
    date: string;
    fullDate: string;
    link: string;
}

export interface Travel {
    id: string;
    title: string;
    date: string;
    price: string;
    conditions: string;
    included: TravelIncluded[];
    boarding: string[];
    schedule: TravelSchedule;
    link: string;
    image: string;
    busSeats: number;
    multiDate?: boolean;
    dates?: TravelDate[];
}

// Dados das viagens
export const travels: Travel[] = [
    {
        id: 'paraty',
        title: 'Paraty, RJ',
        date: '21 de Fevereiro',
        price: '299,90',
        conditions: 'Crianças de colo até 5 anos não pagam',
        image: '/assets/img/destinos/paraty-01.jpg',
        busSeats: 46,
        included: [
            { icon: 'bus', text: 'Ônibus Executivo' },
            { icon: 'utensils', text: 'Lanche de Cortesia' },
            { icon: 'coffee', text: 'Café da Manhã Buffet à Vontade' },
            { icon: 'ship', text: 'Passeio de Barco até a Ilha do Pelado' }
        ],
        boarding: [
            'Havan (Hortolândia)',
            'Largo do Pará (Campinas)',
            'Praça das Bandeiras (Sumaré)'
        ],
        schedule: {
            departure: '23h30 (Sexta-feira)',
            return: '17h00 (Sábado)'
        },
        link: 'https://forms.gle/Fo75pP2ETvjn6n567'
    },
    {
        id: 'copacabana',
        title: 'Copacabana, RJ',
        date: '14 de Março',
        price: '180,00',
        conditions: 'Crianças de colo até 5 anos não pagam',
        image: '/assets/img/destinos/copacabana.jpg',
        busSeats: 46,
        included: [
            { icon: 'bus', text: 'Ônibus Semi-Leito' },
            { icon: 'utensils', text: 'Kit Lanche' },
            { icon: 'shield', text: 'Seguro Viagem' },
            { icon: 'umbrella-beach', text: 'Dia livre na praia' }
        ],
        boarding: [
            'Havan (Hortolândia)',
            'Largo do Pará (Campinas)',
            'Praça das Bandeiras (Sumaré)'
        ],
        schedule: {
            departure: '23h00 (Quinta) - Chegada prevista 06h00',
            return: '17h00 (Sexta) - Chegada prevista 23h30'
        },
        link: 'https://forms.gle/xtmRgGBi5FQuHKJQ8'
    },
    {
        id: 'festaUva',
        title: 'Festa da Uva & Vinho',
        date: '07 de Fevereiro',
        price: '99,90',
        conditions: 'Crianças de colo até 5 anos não pagam',
        image: '/assets/img/destinos/festa-uva-oficial.jpg',
        busSeats: 30,
        included: [
            { icon: 'wine-bottle', text: 'Vila do Vinho' },
            { icon: 'cheese', text: 'Espaço Deguste Jundiaí' },
            { icon: 'utensils', text: 'Praça de Alimentação' },
            { icon: 'masks-theater', text: 'Atrações Culturais' },
            { icon: 'bus', text: 'Ônibus Semi-Leito' },
            { icon: 'cookie', text: 'Kit Lanche' }
        ],
        boarding: [
            'Havan (Hortolândia)',
            'Largo do Pará (Campinas)',
            'Praça das Bandeiras (Sumaré)'
        ],
        schedule: {
            departure: '07h00 (Sábado)',
            return: '19h00 (Sábado)'
        },
        link: 'https://forms.gle/1vnwGn2KV562dLyv7'
    },
    {
        id: 'campos',
        title: 'Campos do Jordão - SP',
        date: 'Junho e Julho',
        price: '220,00',
        conditions: 'Crianças de colo até 5 anos não pagam',
        image: '/assets/img/destinos/campos-do-jordao.jpg',
        busSeats: 30,
        multiDate: true,
        dates: [
            {
                id: 'campos_junho',
                date: '13 de Junho',
                fullDate: '13/06/2026',
                link: 'https://forms.gle/7Pj47yANAF8Bb3zY9'
            },
            {
                id: 'campos_julho',
                date: '04 de Julho',
                fullDate: '04/07/2026',
                link: 'https://forms.gle/DJC9WfDKtme1rLkJ7'
            }
        ],
        included: [
            { icon: 'bus', text: 'Transporte Executivo' },
            { icon: 'camera', text: 'City Tour nos pontos turísticos' },
            { icon: 'shield', text: 'Seguro Viagem' },
            { icon: 'person-hiking', text: 'Guia Local' }
        ],
        boarding: [
            'Havan (Hortolândia)',
            'Largo do Pará (Campinas)',
            'Praça das Bandeiras (Sumaré)'
        ],
        schedule: {
            departure: '06h00 (Sábado)',
            return: '20h00 (Sábado)'
        },
        link: 'https://forms.gle/7Pj47yANAF8Bb3zY9' // link padrão
    }
];
