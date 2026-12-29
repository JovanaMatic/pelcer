export type SharingOption = 'exchange' | 'adoption' | 'giveaway'

export interface Plant {
  id: number,
  name: string,
  description: string,
  image_path: string,
  email: string,
  sharing_option: SharingOption
}