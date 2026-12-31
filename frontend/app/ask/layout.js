import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Muftii Gaafadhu',
  description: 'Gaaffii Islaamaa Afaan Oromootiin barreeffamaan ykn sagaleen ergi.',
  canonical: '/ask',
});

export default function AskLayout({ children }) {
  return children;
}
