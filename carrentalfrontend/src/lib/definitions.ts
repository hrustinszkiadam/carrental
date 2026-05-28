export type Car = {
  id: number;
  license_plate_number: string;
  brand: string;
  model: string;
  daily_cost: number;
};

export type MutationStatusType = {
  type: 'success' | 'error';
  message: string;
};
