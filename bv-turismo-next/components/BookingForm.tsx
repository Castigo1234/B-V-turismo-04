'use client';

import { useState, ChangeEvent, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { cpf } from 'cpf-cnpj-validator';
import { createReservation } from '@/app/viagens/[id]/actions';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import BusSeatSelector from './BusSeatSelector';
import { getOccupiedSeats } from '@/lib/getOccupiedSeats';

// Schema Frontend
const formSchema = z.object({
    full_name: z.string().min(3, "Nome completo é obrigatório"),
    cpf: z.string().refine((val) => cpf.isValid(val), "CPF inválido"),
    email: z.string().email("E-mail inválido"),
    phone: z.string().min(14, "Telefone inválido"), // (XX) XXXXX-XXXX
    address: z.string().min(5, "Endereço completo é obrigatório"),
    birth_date: z.string().min(1, "Data de nascimento obrigatória"),
    selected_boarding_location: z.string().min(1, "Selecione o local de embarque"),
    payment_method: z.enum(['pix', 'credit_card'], { errorMap: () => ({ message: "Selecione a forma de pagamento" }) }),
});

type FormData = z.infer<typeof formSchema>;

interface BookingFormProps {
    tripId: string;
    boardingLocations: string[];
    busSeats: number;
    onCancel: () => void;
}

// Funções utilitárias de máscara
const maskCPF = (value: string) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})/, '$1-$2')
        .replace(/(-\d{2})\d+?$/, '$1');
};

const maskPhone = (value: string) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
};

export default function BookingForm({ tripId, boardingLocations, busSeats, onCancel }: BookingFormProps) {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
    const [occupiedSeats, setOccupiedSeats] = useState<number[]>([]);
    const [loadingSeats, setLoadingSeats] = useState(true);

    const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<FormData>({
        resolver: zodResolver(formSchema),
        mode: 'onBlur',
    });

    // Carregar assentos ocupados ao abrir o formulário
    useEffect(() => {
        async function fetchOccupiedSeats() {
            setLoadingSeats(true);
            const occupied = await getOccupiedSeats(tripId);
            setOccupiedSeats(occupied);
            setLoadingSeats(false);
        }
        fetchOccupiedSeats();

        // Atualizar a cada 10 segundos para capturar novas reservas
        const interval = setInterval(fetchOccupiedSeats, 10000);
        return () => clearInterval(interval);
    }, [tripId]);

    const onSubmit = async (data: FormData) => {
        // Validar que um assento foi selecionado
        if (!selectedSeat) {
            setErrorMessage('Por favor, selecione um assento');
            setStatus('error');
            return;
        }

        // Verificar se o assento ainda está disponível (verificação extra)
        if (occupiedSeats.includes(selectedSeat)) {
            setErrorMessage(`Assento ${selectedSeat} foi reservado recentemente. Por favor, escolha outro.`);
            setStatus('error');
            setSelectedSeat(null); // Limpar seleção
            return;
        }

        setStatus('loading');
        setErrorMessage('');

        const formData = new FormData();
        formData.append('trip_id', tripId);
        formData.append('bus_seat_number', selectedSeat.toString());
        Object.entries(data).forEach(([key, value]) => {
            formData.append(key, value);
        });

        const result = await createReservation({} as any, formData);

        if (result.success) {
            setStatus('success');
        } else {
            setStatus('error');
            setErrorMessage(result.message || "Erro desconhecido");

            // Se erro de assento ocupado, atualizar lista imediatamente
            if (result.message?.includes('já foi reservado')) {
                const updatedSeats = await getOccupiedSeats(tripId);
                setOccupiedSeats(updatedSeats);
                setSelectedSeat(null); // Limpar seleção do assento conflitante
            }
        }
    };

    // Handlers para máscaras
    const handleCPFChange = (e: ChangeEvent<HTMLInputElement>) => {
        const masked = maskCPF(e.target.value);
        setValue('cpf', masked);
    };

    const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
        const masked = maskPhone(e.target.value);
        setValue('phone', masked);
    };

    if (status === 'success') {
        return (
            <div className="flex flex-col items-center justify-center py-10 text-center animate-fadeIn">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-playfair font-bold text-vinho-escuro mb-2">Reserva Realizada!</h3>
                <p className="text-gray-600 mb-6 max-w-xs">
                    Recebemos seus dados. Em breve nossa equipe entrará em contato para finalizar a compra.
                </p>
                <button
                    onClick={onCancel}
                    className="bg-vinho hover:bg-vinho-escuro text-white px-6 py-2 rounded-lg transition-colors"
                >
                    Fechar
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 animate-fadeIn">
            <h3 className="font-playfair text-xl md:text-2xl font-bold text-vinho-escuro mb-4 border-b pb-2">
                Garanta sua Vaga
            </h3>

            {status === 'error' && (
                <div className="bg-red-50 text-red-600 p-3 rounded-md flex items-center gap-2 text-sm mb-4">
                    <AlertCircle className="w-4 h-4" />
                    {errorMessage}
                </div>
            )}

            <div className="space-y-3">
                {/* Nome Completo */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                    <input
                        {...register('full_name')}
                        className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-vinho focus:border-transparent outline-none"
                        placeholder="Digite seu nome completo"
                    />
                    {errors.full_name && <span className="text-xs text-red-500">{errors.full_name.message}</span>}
                </div>

                {/* CPF e Data Nascimento */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CPF</label>
                        <input
                            type="text"
                            {...register('cpf')}
                            onChange={handleCPFChange}
                            value={watch('cpf') || ''}
                            maxLength={14}
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-vinho focus:border-transparent outline-none"
                            placeholder="000.000.000-00"
                        />
                        {errors.cpf && <span className="text-xs text-red-500">{errors.cpf.message}</span>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nascimento</label>
                        <input
                            type="date"
                            {...register('birth_date')}
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-vinho focus:border-transparent outline-none"
                        />
                        {errors.birth_date && <span className="text-xs text-red-500">{errors.birth_date.message}</span>}
                    </div>
                </div>

                {/* Email e Telefone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                        <input
                            type="email"
                            {...register('email')}
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-vinho focus:border-transparent outline-none"
                            placeholder="seu@email.com"
                        />
                        {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                        <input
                            type="tel"
                            {...register('phone')}
                            onChange={handlePhoneChange}
                            value={watch('phone') || ''}
                            maxLength={15}
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-vinho focus:border-transparent outline-none"
                            placeholder="(00) 00000-0000"
                        />
                        {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
                    </div>
                </div>

                {/* Endereço */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Endereço Completo</label>
                    <input
                        {...register('address')}
                        className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-vinho focus:border-transparent outline-none"
                        placeholder="Rua, Número, Bairro, Cidade - UF"
                    />
                    {errors.address && <span className="text-xs text-red-500">{errors.address.message}</span>}
                </div>

                {/* Embarque */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Local de Embarque</label>
                    <select
                        {...register('selected_boarding_location')}
                        className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-vinho focus:border-transparent outline-none bg-white"
                    >
                        <option value="">Selecione um local...</option>
                        {boardingLocations.map((loc, idx) => (
                            <option key={idx} value={loc}>{loc}</option>
                        ))}
                    </select>
                    {errors.selected_boarding_location && <span className="text-xs text-red-500">{errors.selected_boarding_location.message}</span>}
                </div>

                {/* Seleção de Assento */}
                {loadingSeats ? (
                    <div className="p-6 bg-gray-50 rounded-xl text-center">
                        <Loader2 className="w-6 h-6 animate-spin mx-auto text-vinho" />
                        <p className="text-sm text-gray-600 mt-2">Carregando disponibilidade...</p>
                    </div>
                ) : (
                    <BusSeatSelector
                        totalSeats={busSeats}
                        occupiedSeats={occupiedSeats}
                        selectedSeat={selectedSeat}
                        onSeatSelect={setSelectedSeat}
                    />
                )}

                {/* Pagamento */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Forma de Pagamento</label>
                    <div className="grid grid-cols-2 gap-4">
                        <label className={`border rounded-lg p-3 flex items-center justify-center gap-2 cursor-pointer transition-all ${status === 'loading' ? 'opacity-50 cursor-not-allowed' : 'hover:border-vinho hover:bg-red-50'
                            }`}>
                            <input type="radio" value="pix" {...register('payment_method')} className="accent-vinho" />
                            <span className="text-sm font-semibold">Pix</span>
                        </label>
                        <label className={`border rounded-lg p-3 flex items-center justify-center gap-2 cursor-pointer transition-all ${status === 'loading' ? 'opacity-50 cursor-not-allowed' : 'hover:border-vinho hover:bg-red-50'
                            }`}>
                            <input type="radio" value="credit_card" {...register('payment_method')} className="accent-vinho" />
                            <span className="text-sm font-semibold">Cartão de Crédito</span>
                        </label>
                    </div>
                    {errors.payment_method && <span className="text-xs text-red-500">{errors.payment_method.message}</span>}
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    disabled={status === 'loading'}
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                    {status === 'loading' ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" /> Processando...
                        </>
                    ) : (
                        'Confirmar Reserva'
                    )}
                </button>
            </div>
        </form>
    );
}
