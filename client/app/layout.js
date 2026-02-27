import { Inter } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'E-Waste Disposal Guide',
  description: 'AI-powered e-waste disposal and recycling assistance',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="AI-powered e-waste disposal and recycling guidance" />
        <title>E-Waste Disposal Guide</title>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
