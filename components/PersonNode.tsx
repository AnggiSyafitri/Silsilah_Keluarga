
import React from 'react';
import type { Person } from '../types';
import { Gender } from '../types';

interface PersonNodeProps {
  personId: string;
  people: Person[];
  onNodeClick: (id: string) => void;
}

const NodeCard: React.FC<{ person: Person, onNodeClick: (id: string) => void }> = ({ person, onNodeClick }) => {
  const genderColor = person.gender === Gender.Male ? 'border-blue-400' : 'border-pink-400';
  
  return (
    <div 
      className="flex flex-col items-center cursor-pointer group"
      onClick={() => onNodeClick(person.id)}
    >
      <div className={`w-24 h-24 rounded-full p-1 border-4 ${genderColor} bg-white transition-transform transform group-hover:scale-110 shadow-md`}>
        <img
          src={person.photoUrl || 'https://picsum.photos/seed/placeholder/200'}
          alt={person.name}
          className="w-full h-full object-cover rounded-full"
        />
      </div>
      <p className="mt-2 text-center font-semibold text-gray-800 break-words w-28">{person.name}</p>
    </div>
  );
};

export const PersonNode: React.FC<PersonNodeProps> = ({ personId, people, onNodeClick }) => {
  const person = people.find(p => p.id === personId);
  if (!person) return null;

  const spouses = person.spouseIds.map(spouseId => people.find(p => p.id === spouseId)).filter(Boolean) as Person[];
  const children = person.childIds.map(childId => people.find(p => p.id === childId)).filter(Boolean) as Person[];
  
  return (
    <div className="flex flex-col items-center relative pt-12">
      {/* Couple container */}
      <div className="flex items-center gap-4">
        <NodeCard person={person} onNodeClick={onNodeClick} />
        {spouses.map(spouse => (
          <NodeCard key={spouse.id} person={spouse} onNodeClick={onNodeClick} />
        ))}
      </div>

      {/* Children container */}
      {children.length > 0 && (
        <div className="flex justify-center gap-8 pt-12 relative 
                        before:content-[''] before:absolute before:left-1/2 before:-translate-x-1/2 before:top-0 before:h-12 before:w-0.5 before:bg-gray-400">
          {children.map(child => (
            <div key={child.id} className="relative 
                                          before:content-[''] before:absolute before:left-1/2 before:-translate-x-1/2 before:bottom-full before:h-12 before:w-0.5 before:bg-gray-400
                                          after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-full after:h-0.5 after:bg-gray-400">
              <PersonNode
                personId={child.id}
                people={people}
                onNodeClick={onNodeClick}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
