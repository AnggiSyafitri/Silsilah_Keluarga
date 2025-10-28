
import React, { useState, ChangeEvent, FormEvent } from 'react';
import type { Person, NewPersonData } from '../types';
import { Gender, RelationshipType } from '../types';
import { CloseIcon, UserPlusIcon } from './icons';

interface AddPersonFormProps {
  people: Person[];
  onSubmit: (data: NewPersonData) => void;
  onClose: () => void;
}

export const AddPersonForm: React.FC<AddPersonFormProps> = ({ people, onSubmit, onClose }) => {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<Gender>(Gender.Male);
  const [address, setAddress] = useState('');
  const [residence, setResidence] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const [relatedToId, setRelatedToId] = useState<string | null>(people.length > 0 ? people[0].id : null);
  const [relationshipType, setRelationshipType] = useState<RelationshipType | null>(null);
  const [isFirstPerson, setIsFirstPerson] = useState(people.length === 0);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
        setPhotoPreview(URL.createObjectURL(file));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !dateOfBirth) {
        alert('Nama Lengkap dan Tanggal Lahir wajib diisi.');
        return;
    }
    
    const formData: NewPersonData = {
      details: {
        name,
        dateOfBirth,
        gender,
        address,
        residence,
        photoUrl: photo,
      },
      relation: {
        relatedToId: isFirstPerson ? null : relatedToId,
        type: isFirstPerson ? null : relationshipType,
      },
    };
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-30 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Tambah Anggota Keluarga Baru</h2>
              <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <CloseIcon />
              </button>
            </div>
          </div>
          <div className="p-6 space-y-6">
            {/* Person Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1 flex flex-col items-center">
                <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-4">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover rounded-full" />
                  ) : (
                    <UserPlusIcon />
                  )}
                </div>
                <label htmlFor="photo-upload" className="cursor-pointer text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                  Unggah Foto
                </label>
                <input id="photo-upload" type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
              </div>
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                  <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" required />
                </div>
                <div>
                  <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">Tanggal Lahir</label>
                  <input type="date" id="dateOfBirth" value={dateOfBirth} onChange={e => setDateOfBirth(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" required/>
                </div>
                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Gender</label>
                  <select id="gender" value={gender} onChange={e => setGender(e.target.value as Gender)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
                    <option>{Gender.Male}</option>
                    <option>{Gender.Female}</option>
                  </select>
                </div>
                 <div className="sm:col-span-2">
                  <label htmlFor="residence" className="block text-sm font-medium text-gray-700">Tempat Tinggal (Kota)</label>
                  <input type="text" id="residence" value={residence} onChange={e => setResidence(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">Alamat Lengkap</label>
                  <textarea id="address" value={address} onChange={e => setAddress(e.target.value)} rows={2} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"></textarea>
                </div>
              </div>
            </div>

            {/* Relationship */}
            {!isFirstPerson && (
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-medium text-gray-900">Hubungan Keluarga</h3>
                <p className="mt-1 text-sm text-gray-600">Tentukan hubungan Anda dengan anggota keluarga yang sudah ada.</p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="relatedTo" className="block text-sm font-medium text-gray-700">Terhubung dengan</label>
                    <select id="relatedTo" value={relatedToId ?? ''} onChange={e => setRelatedToId(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
                      {people.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="relationshipType" className="block text-sm font-medium text-gray-700">Sebagai</label>
                    <select id="relationshipType" value={relationshipType ?? ''} onChange={e => setRelationshipType(e.target.value as RelationshipType)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" required>
                      <option value="" disabled>Pilih hubungan...</option>
                      <option value={RelationshipType.Parent}>Orang Tua</option>
                      <option value={RelationshipType.Child}>Anak</option>
                      <option value={RelationshipType.Spouse}>Pasangan</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Batal
            </button>
            <button type="submit" className="px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
