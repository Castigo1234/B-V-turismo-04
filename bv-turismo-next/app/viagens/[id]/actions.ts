'use server';

import { supabase } from '@/lib/supabase';
import { z } from 'zod';
import { cpf } from 'cpf-cnpj-validator';

// Schema de validação Zod (agora aceita ID como string qualquer)
const reservationSchema = z.object({
    trip_id: z.string().min(1, "ID da viagem inválido"),
    full_name: z.string().min(3, "Nome muito curto"),
    cpf: z.string().refine((val) => cpf.isValid(val), "CPF inválido"),
    email: z.string().email("E-mail inválido"),
    phone: z.string().min(10, "Telefone inválido"),
    address: z.string().min(5, "Endereço incompleto"),
    birth_date: z.string().date("Data inválida"), // Formato YYYY-MM-DD
    selected_boarding_location: z.string().min(1, "Selecione um local de embarque"),
    payment_method: z.enum(['pix', 'credit_card']),
    bus_seat_number: z.number().int().min(9, "Assento inválido"), // Assentos começam do 9
});

export type ReservationState = {
    success?: boolean;
    message?: string;
    errors?: Record<string, string[]>;
};

export async function createReservation(prevState: ReservationState, formData: FormData): Promise<ReservationState> {
    const rawData = {
        trip_id: formData.get('trip_id'),
        full_name: formData.get('full_name'),
        cpf: formData.get('cpf'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        birth_date: formData.get('birth_date'),
        selected_boarding_location: formData.get('selected_boarding_location'),
        payment_method: formData.get('payment_method'),
        bus_seat_number: parseInt(formData.get('bus_seat_number') as string),
    };

    // Validação
    const validatedFields = reservationSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Erro na validação dos dados",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    // Verificar se o assento ainda está disponível
    try {
        const { data: existingSeat } = await supabase
            .from('reservations')
            .select('bus_seat_number')
            .eq('trip_id', validatedFields.data.trip_id)
            .eq('bus_seat_number', validatedFields.data.bus_seat_number)
            .neq('status', 'cancelled') // Usando coluna 'status'
            .single();

        if (existingSeat) {
            return {
                success: false,
                message: `Assento ${validatedFields.data.bus_seat_number} já foi reservado. Por favor, escolha outro.`
            };
        }
    } catch (err) {
        // Se não encontrou, está disponível (erro é esperado aqui)
    }

    // Inserção no Supabase
    try {
        const { error } = await supabase
            .from('reservations')
            .insert({
                ...validatedFields.data,
                status: 'pendente' // Status inicial padrão
            });

        if (error) {
            console.error("Supabase Error:", error.code, error.message);

            // Detectar erro de CPF duplicado (violação de constraint unique)
            if (error.code === '23505') {
                return {
                    success: false,
                    message: "Você já possui uma reserva para esta viagem. Cada CPF pode fazer apenas uma reserva por viagem."
                };
            }

            return { success: false, message: "Erro ao salvar reserva. Tente novamente." };
        }

        return { success: true, message: "Reserva realizada com sucesso!" };

    } catch (err) {
        console.error("Server Action Error:", err);
        return { success: false, message: "Erro interno no servidor." };
    }
}
