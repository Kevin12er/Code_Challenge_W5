import catalogdata from '../data/catalog.json'; 
import type { Catalog } from '../types';

export async function catalogLoader(): Promise<Catalog> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return catalogdata;
}
