export type Unit = 'CM' | 'INCHES';

export type Gender = 'male' | 'female';

export interface Measurements {
  head: number;
  neck: number;
  chest: number;
  waist: number;
  hip: number;
  thigh: number;
  knee: number;
  ankle: number;
}

export interface Profile {
  id: string;
  name: string;
  gender: Gender;
  skinTone: string;
  unit: Unit;
  measurements: Measurements;
  createdAt: Date;
  updatedAt: Date;
}

export interface Fabric {
  id: string;
  name: string;
  type: string;
  price: number;
  rating: number;
  image: string;
  colors: string[];
  description: string;
  material: string;
  stock: number;
  tailorId: string;
}

export interface Tailor {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  rating: number;
  distance: number;
  image: string;
  fabrics: string[];
}

export interface CartItem {
  fabricId: string;
  quantity: number;
  selectedColor: string;
}

export interface Booking {
  id: string;
  tailorId: string;
  profileId: string;
  date: Date;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes: string;
}
