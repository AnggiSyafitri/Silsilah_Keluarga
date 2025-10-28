import React, { useState, useMemo, useEffect } from 'react'; // <--- PERUBAHAN 1
import { FamilyTree } from './components/FamilyTree';
import { PersonDetailModal } from './components/PersonDetailModal';
import { AddPersonForm } from './components/AddPersonForm';
import { INITIAL_FAMILY_DATA } from './constants';
import type { Person, NewPersonData } from './types';
import { PlusIcon } from './components/icons';

const APP_STORAGE_KEY = 'silsilah_keluarga_data'; // <--- PERUBAHAN 2

export default function App(): React.ReactElement {
  // v--- PERUBAHAN 3 ---v
  const [people, setPeople] = useState<Person[]>(() => {
    // Coba baca dari localStorage dulu
    try {
      const storedData = localStorage.getItem(APP_STORAGE_KEY);
      if (storedData) {
        return JSON.parse(storedData) as Person[];
      }
    } catch (error) {
      console.error("Gagal memuat data dari localStorage:", error);
    }
    // Jika gagal atau tidak ada, gunakan data awal
    return INITIAL_FAMILY_DATA;
  });
  // ^--- SAMPAI DI SINI ---^

  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [isAddModalOpen, setAddModalOpen] = useState(false);

  // v--- PERUBAHAN 4 ---v
  useEffect(() => {
    try {
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(people));
    } catch (error) {
      console.error("Gagal menyimpan data ke localStorage:", error);
    }
  }, [people]); // Efek ini akan berjalan setiap kali 'people' berubah
  // ^--- SAMPAI DI SINI ---^

  const handleAddPerson = (data: NewPersonData) => {
    const newPerson: Person = {
      id: `person_${Date.now()}_${Math.random()}`,
      ...data.details,
      parentIds: [],
      spouseIds: [],
      childIds: [],
    };

    const updatedPeople = [...people, newPerson];

    if (data.relation.relatedToId && data.relation.type) {
      const relatedPerson = updatedPeople.find(p => p.id === data.relation.relatedToId);
      if (relatedPerson) {
        switch (data.relation.type) {
          case 'Parent':
            newPerson.childIds.push(relatedPerson.id);
            relatedPerson.parentIds.push(newPerson.id);
            break;
          case 'Child':
            newPerson.parentIds.push(relatedPerson.id);
            relatedPerson.childIds.push(newPerson.id);
            break;
          case 'Spouse':
            newPerson.spouseIds.push(relatedPerson.id);
            relatedPerson.spouseIds.push(newPerson.id);
            break;
        }
      }
    }

    setPeople(updatedPeople);
    setAddModalOpen(false);
  };

  const selectedPerson = useMemo(() => {
    return people.find(p => p.id === selectedPersonId) || null;
  }, [selectedPersonId, people]);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Pohon Silsilah Keluarga</h1>
          <button
            onClick={() => setAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
          >
            <PlusIcon />
            <span>Tambah Anggota</span>
          </button>
        </div>
      </header>

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="bg-white p-6 rounded-xl shadow-lg w-full overflow-auto">
          <p className="text-center text-gray-600 mb-8">Klik pada foto atau nama untuk melihat detail anggota keluarga.</p>
           {people.length > 0 ? (
                <FamilyTree people={people} onNodeClick={setSelectedPersonId} />
           ) : (
                <div className="text-center py-20">
                    <h2 className="text-xl font-semibold text-gray-700">Pohon Keluarga Masih Kosong</h2>
                    <p className="text-gray-500 mt-2">Mulai dengan menambahkan anggota keluarga pertama Anda.</p>
                </div>
           )}
        </div>
      </main>

      {selectedPerson && (
        <PersonDetailModal
          person={selectedPerson}
          onClose={() => setSelectedPersonId(null)}
        />
      )}

      {isAddModalOpen && (
        <AddPersonForm
          people={people}
          onSubmit={handleAddPerson}
          onClose={() => setAddModalOpen(false)}
        />
      )}
    </div>
  );
}