const img = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`;

export const ASSETS = {
  twiceCandybong: img('twiceCandybong.png'),
  skzNachimbong: img('skzNachimbong.png'),
  twiceLovelySheet: img('twiceLovelySheet.png'),
  skzSkzooSheet: img('skzSkzooSheet.png'),
  fanchantMegaphone: img('fanchantMegaphone.png'),
  concertCrowd: img('concertCrowd.png'),
  twiceAlbumCover: img('twiceAlbumCover.png'),
  skzAlbumCover: img('skzAlbumCover.png'),
  twicePhotoSheet: img('twicePhotoSheet.png'),
  skzPhotoSheet: img('skzPhotoSheet.png'),
  twiceGroupPhoto: img('twiceGroupPhoto.png'),
  skzGroupPhoto: img('skzGroupPhoto.png'),
  twiceStickerBanner: img('twiceStickerBanner.png'),
  skzStickerBanner: img('skzStickerBanner.png'),
  twiceCandybong9Chart: img('twiceCandybong9Chart.png'),
} as const;
