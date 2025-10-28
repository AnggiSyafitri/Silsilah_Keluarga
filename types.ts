
export enum Gender {
  Male = 'Pria',
  Female = 'Wanita',
}

export enum RelationshipType {
  Parent = 'Parent',
  Spouse = 'Spouse',
  Child = 'Child',
}

export interface Person {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: Gender;
  address: string;
  residence: string;
  photoUrl: string | null;
  parentIds: string[];
  spouseIds: string[];
  childIds: string[];
}


export interface PersonDetails {
  name: string;
  dateOfBirth: string;
  gender: Gender;
  address: string;
  residence: string;
  photoUrl: string | null;
}

export interface Relation {
  relatedToId: string | null;
  type: RelationshipType | null;
}

export interface NewPersonData {
  details: PersonDetails;
  relation: Relation;
}
