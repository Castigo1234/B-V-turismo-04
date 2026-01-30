'use client';

import { useState } from 'react';

interface BusSeatSelectorProps {
    totalSeats: number;
    occupiedSeats: number[];
    selectedSeat: number | null;
    onSeatSelect: (seatNumber: number) => void;
}

export default function BusSeatSelector({
    totalSeats,
    occupiedSeats,
    selectedSeat,
    onSeatSelect
}: BusSeatSelectorProps) {
    // Assentos começam do 9 (1-8 reservados para equipe)
    const availableSeats = Array.from({ length: totalSeats - 8 }, (_, i) => i + 9);

    const isSeatOccupied = (seatNum: number) => occupiedSeats.includes(seatNum);
    const isSeatSelected = (seatNum: number) => selectedSeat === seatNum;

    const renderSeat = (seatNumber: number) => {
        const occupied = isSeatOccupied(seatNumber);
        const selected = isSeatSelected(seatNumber);

        let bgColor = 'bg-vermelho-terra'; // Disponível
        let textColor = 'text-white';
        let cursor = 'cursor-pointer';
        let hoverStyle = 'hover:scale-110 hover:shadow-lg';

        if (occupied) {
            bgColor = 'bg-gray-400';
            cursor = 'cursor-not-allowed';
            hoverStyle = '';
        } else if (selected) {
            bgColor = 'bg-green-500';
        }

        return (
            <button
                key={seatNumber}
                type="button"
                onClick={() => !occupied && onSeatSelect(seatNumber)}
                disabled={occupied}
                className={`
                    ${bgColor} ${textColor} ${cursor} ${hoverStyle}
                    w-14 h-12 rounded-lg border-2 
                    ${selected ? 'border-green-700 ring-2 ring-green-300' : 'border-gray-700'}
                    font-bold text-sm transition-all duration-200
                    flex items-center justify-center
                    ${occupied ? 'opacity-50' : ''}
                `}
            >
                {seatNumber}
            </button>
        );
    };

    // Dividir assentos em pares (layout 2x2)
    const rows: number[][] = [];
    for (let i = 0; i < availableSeats.length; i += 4) {
        rows.push(availableSeats.slice(i, i + 4));
    }

    return (
        <div className="bg-gradient-to-b from-amber-50 to-amber-100 p-6 rounded-xl border-2 border-amber-200">
            {/* Título */}
            <h4 className="font-playfair text-lg font-bold text-vinho-escuro mb-4 text-center flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Escolha seu assento
            </h4>

            {/* Indicador da Entrada */}
            <div className="text-center mb-3 text-xs font-bold text-gray-600 uppercase tracking-wide flex items-center justify-center gap-2">
                <div className="w-8 h-8 bg-vinho rounded-full flex items-center justify-center text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
                ESCADA (ENTRADA)
            </div>

            {/* Layout do Ônibus */}
            <div className="space-y-2 mb-4">
                {rows.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex items-center justify-center gap-2">
                        {/* Lado Esquerdo (2 assentos) */}
                        <div className="flex gap-1">
                            {row[0] && renderSeat(row[0])}
                            {row[1] && renderSeat(row[1])}
                        </div>

                        {/* Corredor */}
                        <div className="w-6 h-12 flex items-center justify-center">
                            <div className="w-1 h-full bg-gray-300 rounded"></div>
                        </div>

                        {/* Lado Direito (2 assentos) */}
                        <div className="flex gap-1">
                            {row[2] && renderSeat(row[2])}
                            {row[3] && renderSeat(row[3])}
                        </div>
                    </div>
                ))}
            </div>

            {/* Indicador do Fundo */}
            <div className="text-center mt-3 text-xs font-bold text-gray-600 uppercase tracking-wide">
                BANHEIRO / GELADEIRA
            </div>

            {/* Legenda */}
            <div className="mt-4 pt-4 border-t border-amber-300 flex flex-wrap gap-4 justify-center text-xs">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-vermelho-terra border-2 border-gray-700 rounded"></div>
                    <span className="text-gray-700">Disponível</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-500 border-2 border-green-700 rounded"></div>
                    <span className="text-gray-700">Selecionado</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gray-400 border-2 border-gray-700 rounded opacity-50"></div>
                    <span className="text-gray-700">Ocupado</span>
                </div>
            </div>

            {/* Assento Selecionado */}
            {selectedSeat && (
                <div className="mt-4 p-3 bg-green-100 border-2 border-green-500 rounded-lg text-center">
                    <p className="text-sm font-bold text-green-800">
                        ✓ Assento <span className="text-lg">{selectedSeat}</span> selecionado
                    </p>
                </div>
            )}
        </div>
    );
}
