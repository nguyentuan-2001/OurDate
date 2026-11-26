import { supabase } from '@/lib/supabase/client';

import type { PlaceResult } from './placesSearch';

export async function listSavedPlaceIds(coupleId: string): Promise<Set<string>> {
  const { data } = await supabase
    .from('saved_places')
    .select('provider_place_id')
    .eq('couple_id', coupleId)
    .eq('provider', 'openstreetmap');
  return new Set((data ?? []).map((row) => row.provider_place_id));
}

export async function savePlace(
  coupleId: string,
  userId: string,
  place: PlaceResult,
): Promise<{ error?: string }> {
  const { error } = await supabase.from('saved_places').insert({
    couple_id: coupleId,
    provider: place.provider,
    provider_place_id: place.placeId,
    name: place.name,
    formatted_address: place.formattedAddress,
    latitude: place.latitude,
    longitude: place.longitude,
    saved_by: userId,
  });
  if (error) return { error: `Không lưu được địa điểm: ${error.message}` };
  return {};
}

export async function unsavePlace(coupleId: string, placeId: string): Promise<{ error?: string }> {
  const { error } = await supabase
    .from('saved_places')
    .delete()
    .eq('couple_id', coupleId)
    .eq('provider', 'openstreetmap')
    .eq('provider_place_id', placeId);
  if (error) return { error: `Không bỏ lưu được địa điểm: ${error.message}` };
  return {};
}
