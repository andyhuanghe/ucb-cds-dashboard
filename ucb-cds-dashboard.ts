export interface YearData {
  year: string;
  total: number;
  undergrad: number;
  applied: number;
  admitted: number;
  enrolled: number;
  acceptRate: number;
  grad6: number;
  tuition: number;
  fees: number;
  menUg: number;
  womenUg: number;
}

export const data: YearData[] = [
  { year: '2022-23', total: 45307, undergrad: 32478, applied: 125910, admitted: 14500, enrolled: 6395, acceptRate: 11.5, grad6: 93.0, tuition: 12738, fees: 3834, menUg: 15200, womenUg: 17278 },
  { year: '2023-24', total: 46128, undergrad: 33405, applied: 119894, admitted: 13950, enrolled: 6535, acceptRate: 11.6, grad6: 93.3, tuition: 13146, fees: 3927, menUg: 14293, womenUg: 18136 },
  { year: '2024-25', total: 46403, undergrad: 33469, applied: 124245, admitted: 13714, enrolled: 6272, acceptRate: 11.0, grad6: 92.8, tuition: 13602, fees: 4119, menUg: 14293, womenUg: 18136 },
];

export function latest<T extends keyof YearData>(key: T): YearData[T] {
  return data[data.length - 1][key];
}

export function delta(key: keyof YearData): number {
  const cur = data[data.length - 1][key] as number;
  const prev = data[data.length - 2][key] as number;
  return cur - prev;
}
