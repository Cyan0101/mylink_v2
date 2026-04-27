export type LinkItem = {
  id: string;
  title: string;
  url: string;
  iconUrl?: string;
};

export const DUMMY_LINKS: LinkItem[] = [
  { id: '1', title: 'YouTube', url: 'https://youtube.com', iconUrl: 'https://www.google.com/s2/favicons?domain=youtube.com&sz=64' },
  { id: '2', title: 'Instagram', url: 'https://instagram.com', iconUrl: 'https://www.google.com/s2/favicons?domain=instagram.com&sz=64' },
  { id: '3', title: 'Twitch', url: 'https://twitch.tv', iconUrl: 'https://www.google.com/s2/favicons?domain=twitch.tv&sz=64' },
  { id: '4', title: 'GitHub', url: 'https://github.com', iconUrl: 'https://www.google.com/s2/favicons?domain=github.com&sz=64' },
];

export const DUMMY_USER = {
  username: 'cyan0101',
  displayName: 'Cyan Developer',
  email: 'cyan0101@example.com'
};
