
import React from 'react';
import { PersonNode } from './PersonNode';
import type { Person } from '../types';

interface FamilyTreeProps {
  people: Person[];
  onNodeClick: (id: string) => void;
}

export const FamilyTree: React.FC<FamilyTreeProps> = ({ people, onNodeClick }) => {
  const peopleMap = new Map(people.map(p => [p.id, p]));

  const rootNodes = people.filter(p => 
    p.parentIds.length === 0 || p.parentIds.every(pid => !peopleMap.has(pid))
  );

  if (rootNodes.length === 0 && people.length > 0) {
    rootNodes.push(people[0]);
  }

  return (
    <div className="flex justify-center items-start gap-16 p-8 min-w-max">
      {rootNodes.map(root => (
        <PersonNode
          key={root.id}
          personId={root.id}
          people={people}
          onNodeClick={onNodeClick}
        />
      ))}
    </div>
  );
};
