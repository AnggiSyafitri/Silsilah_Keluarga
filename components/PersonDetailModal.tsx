
import React from 'react';
import type { Person } from '../types';
import { Gender } from '../types';
import { CloseIcon } from './icons';

interface PersonDetailModalProps {
  person: Person;
  onClose: () => void;
}

export const PersonDetailModal: React.FC<PersonDetailModalProps> = ({ person, onClose }) => {
  const genderColor = person.gender === Gender.Male ? 'border-blue-500' : 'border-pink-500';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all animate-fade-in-up">
        <div className="p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <CloseIcon />
          </button>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className={`flex-shrink-0 w-32 h-32 rounded-full p-1 border-4 ${genderColor}`}>
                <img
                    src={person.photoUrl || 'https://picsum.photos/seed/placeholder/200'}
                    alt={person.name}
                    className="w-full h-full object-cover rounded-full"
                />
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-3xl font-bold text-gray-900">{person.name}</h2>
              <p className="text-md text-gray-500 mt-1">{person.gender}</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 px-6 py-4">
            <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">Tanggal Lahir</dt>
                    <dd className="mt-1 text-sm text-gray-900">{new Date(person.dateOfBirth).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</dd>
                </div>
                 <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">Tempat Tinggal</dt>
                    <dd className="mt-1 text-sm text-gray-900">{person.residence}</dd>
                </div>
                <div className="sm:col-span-2">
                    <dt className="text-sm font-medium text-gray-500">Alamat Lengkap</dt>
                    <dd className="mt-1 text-sm text-gray-900">{person.address}</dd>
                </div>
            </dl>
        </div>
         <div className="bg-gray-50 px-6 py-3 rounded-b-xl text-right">
             <button
                type="button"
                className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                onClick={onClose}
              >
                Tutup
              </button>
         </div>
      </div>
    </div>
  );
};
