'use client';

import { useEffect, useState } from 'react';
import { Travel } from '@/data/travels';

interface TravelModalProps {
    isOpen: boolean;
    onClose: () => void;
    travel: Travel | null;
}

import BookingForm from './BookingForm';

export default function TravelModal({ isOpen, onClose, travel }: TravelModalProps) {
    const [selectedDateIndex, setSelectedDateIndex] = useState(0);
    const [isBooking, setIsBooking] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            setIsBooking(false); // Resetar ao abrir
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!isOpen || !travel) return null;

    const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

    return (
        <div
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl max-w-3xl w-full my-4 relative animate-fadeIn flex flex-col max-h-[90vh] shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Botão Fechar */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 bg-black/10 hover:bg-black/20 text-white rounded-full flex items-center justify-center transition-all z-20 backdrop-blur-sm"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Header (Fixo) */}
                <div className="bg-[#380e12] p-6 md:p-8 rounded-t-2xl text-white flex-shrink-0 relative overflow-hidden text-center shadow-md z-10">
                    <div className="relative z-10">
                        <h2 className="font-playfair text-2xl md:text-3xl font-bold mb-2">{travel.title}</h2>
                        <p className="flex items-center justify-center text-base md:text-lg text-white/90">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {travel.multiDate ? 'Múltiplas datas disponíveis' : travel.date}
                        </p>
                    </div>
                </div>

                {/* Body (Com Scroll) */}
                <div className="p-6 md:p-8 overflow-y-auto scrollbar-thin scrollbar-thumb-vinho-escuro scrollbar-track-gray-100">
                    {isBooking ? (
                        <BookingForm
                            tripId={travel.id.toString()} // Convertendo para string conforme esperado
                            boardingLocations={travel.boarding}
                            busSeats={travel.busSeats}
                            onCancel={() => setIsBooking(false)}
                        />
                    ) : (
                        <>
                            {/* Inclusos e Preço */}
                            <div className="grid md:grid-cols-2 gap-6 mb-8">
                                {/* Inclusos */}
                                <div>
                                    <h3 className="font-playfair text-xl text-[#380e12] font-bold mb-4 flex items-center">
                                        <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        O que está incluso:
                                    </h3>
                                    <ul className="space-y-2">
                                        {travel.included.map((item, index) => (
                                            <li key={index} className="flex items-start text-gray-700">
                                                <span className="text-vermelho-terra mr-2">✓</span>
                                                {item.text}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Preço */}
                                <div className="bg-white p-6 rounded-xl border-2 border-[#FFD700] shadow-sm text-center flex flex-col justify-center h-fit">
                                    <p className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">POR PESSOA</p>
                                    <div className="text-4xl font-bold text-[#380e12] mb-2">
                                        R$ {travel.price}
                                    </div>
                                    <p className="text-xs text-gray-500 font-medium">{travel.conditions}</p>
                                </div>
                            </div>

                            {/* Logística */}
                            <div className="grid md:grid-cols-2 gap-6 mb-8">
                                {/* Embarque */}
                                <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 flex flex-col h-full">
                                    <div className="border-b border-gray-200 pb-3 mb-3">
                                        <h4 className="font-bold text-gray-800 flex items-center gap-2 text-lg">
                                            <svg className="w-5 h-5 text-vinho" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            Embarque
                                        </h4>
                                    </div>
                                    <ul className="space-y-2 text-sm text-gray-600 flex-1">
                                        {travel.boarding.map((location, index) => (
                                            <li key={index} className="flex items-start">
                                                <span className="mr-2 text-vinho">•</span>
                                                {location}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Horários */}
                                <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 flex flex-col h-full">
                                    <div className="border-b border-gray-200 pb-3 mb-3">
                                        <h4 className="font-bold text-gray-800 flex items-center gap-2 text-lg">
                                            <svg className="w-5 h-5 text-vinho" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Horários
                                        </h4>
                                    </div>
                                    <div className="space-y-3 flex-1">
                                        <div className="flex flex-col">
                                            <strong className="text-sm text-gray-500 uppercase tracking-wide mb-1">Saída:</strong>
                                            <span className="text-gray-800 font-medium">{travel.schedule.departure}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <strong className="text-sm text-gray-500 uppercase tracking-wide mb-1">Retorno:</strong>
                                            <span className="text-gray-800 font-medium">{travel.schedule.return}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Seletor de Datas (Multi-data) */}
                            {travel.multiDate && travel.dates && (
                                <div className="mb-8">
                                    <h3 className="font-playfair text-xl text-vinho-escuro mb-4 flex items-center">
                                        <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        Escolha a data da viagem:
                                    </h3>
                                    <div className="flex gap-4 justify-center">
                                        {travel.dates.map((dateOption, index) => {
                                            const [day, month] = dateOption.fullDate.split('/');
                                            const monthName = months[parseInt(month) - 1];
                                            return (
                                                <button
                                                    key={dateOption.id}
                                                    onClick={() => setSelectedDateIndex(index)}
                                                    className={`flex flex-col items-center p-6 rounded-xl border-2 transition-all ${selectedDateIndex === index
                                                        ? 'border-vinho bg-vinho text-white scale-105'
                                                        : 'border-gray-200 hover:border-vinho hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    <div className="text-3xl font-bold">{day}</div>
                                                    <div className="text-sm">{monthName} 2026</div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Botão CTA */}
                            <button
                                onClick={() => setIsBooking(true)}
                                className="block w-full bg-gradient-to-r from-vermelho-terra to-vinho hover:from-vinho hover:to-vinho-escuro text-white font-bold py-4 px-8 rounded-full text-center uppercase tracking-wide transition-all duration-300 hover:shadow-xl flex items-center justify-center cursor-pointer"
                            >
                                Garantir Minha Vaga
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
