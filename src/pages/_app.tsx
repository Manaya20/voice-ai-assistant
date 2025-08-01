import { AppProps } from 'next/app';
import { Workbox } from 'workbox-window';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  React.useEffect(() => {
    if ('serviceWorker' in navigator) {
      const wb = new Workbox('/sw.js');
      wb.register();
    }
  }, []);
  return <Component {...pageProps} />;
}
