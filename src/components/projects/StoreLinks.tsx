interface StoreLinksProps {
  title: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
}

export function StoreLinks({ title, playStoreUrl, appStoreUrl }: StoreLinksProps) {
  if (!playStoreUrl && !appStoreUrl) return null;
  return (
    <p className="stores">
      {playStoreUrl && (
        <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={`${title} on Google Play`}>
          Google Play
        </a>
      )}
      {appStoreUrl && (
        <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={`${title} on the App Store`}>
          App Store
        </a>
      )}
    </p>
  );
}
