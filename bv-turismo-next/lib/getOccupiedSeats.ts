import { supabase } from '@/lib/supabase';

/**
 * Busca os números de assentos já ocupados para uma determinada viagem
 * @param tripId - ID da viagem
 * @returns Array com números dos assentos ocupados
 */
export async function getOccupiedSeats(tripId: string): Promise<number[]> {
    try {
        const { data, error } = await supabase
            .from('reservations')
            .select('bus_seat_number')
            .eq('trip_id', tripId)
            .neq('status', 'cancelled'); // Usando coluna 'status'

        if (error) {
            console.error('Erro ao buscar assentos ocupados:', error.message);
            return [];
        }

        // Filtra valores nulos e retorna apenas números válidos
        return data
            ?.map((reservation: any) => reservation.bus_seat_number)
            .filter((seat: any): seat is number => typeof seat === 'number') || [];

    } catch (err) {
        console.error('Erro na consulta de assentos:', err);
        return [];
    }
}
