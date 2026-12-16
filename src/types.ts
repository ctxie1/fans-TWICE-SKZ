export type GroupId = 'twice' | 'skz';
export type HomeFocus = 'all' | GroupId;
export type PageId =
  | 'home'
  | 'group-history'
  | 'members'
  | 'member-detail'
  | 'discography'
  | 'lightstick';

export type DiscographySubTab = 'albums' | 'hits';
export type AlbumFilter = 'all' | 'full' | 'mini' | 'jp';

export interface RouteState {
  page: PageId;
  group: GroupId;
  homeFocus: HomeFocus;
  memberId: number;
  discTab: DiscographySubTab;
  albumIdx: number | null;
  lightstickColor?: string;
  lightstickMember?: number;
}
