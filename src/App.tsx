import { useEffect, useRef, useState } from 'react';
import { useAuth } from './auth';
import Aanmelden from './screens/Aanmelden';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { TabBar } from './components/ui';
import Splash from './components/Splash';
import { useSettings } from './settings';
import Vandaag from './screens/Vandaag';
import Rooster from './screens/Rooster';
import Regelen from './screens/Regelen';
import Verlof from './screens/Verlof';
import Ziek from './screens/Ziek';
import Declareren from './screens/Declareren';
import Nieuws from './screens/Nieuws';
import Collegas from './screens/Collegas';
import Locaties from './screens/Locaties';
import Ik from './screens/Ik';
import { Privacy, Toegankelijkheid, WatIsNieuw } from './screens/InfoPaginas';
import { ContractUren, Handboek, MijnDocumenten, MijnGegevens } from './screens/IkPaginas';
import Hulp from './screens/Hulp';
import Meldingen from './screens/Meldingen';
import Instellingen from './screens/Instellingen';

const TAB_ROUTES = ['/', '/rooster', '/regelen', '/nieuws', '/ik'];

export default function App() {
  const { pathname } = useLocation();
  const { s } = useSettings();
  const nav = useNavigate();
  const first = useRef(true);
  const { account, busy } = useAuth();
  const DEMO_KEY = 'koersconnect.demo';
  const [demo, setDemo] = useState(() => { try { return localStorage.getItem(DEMO_KEY) === '1'; } catch { return false; } });
  const chooseDemo = () => { try { localStorage.setItem(DEMO_KEY, '1'); } catch { /* geen opslag */ } setDemo(true); };

  // "App opent op" uit Instellingen
  useEffect(() => {
    if (first.current && pathname === '/' && s.startScreen === 'rooster') nav('/rooster', { replace: true });
    first.current = false;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="app">
      <Splash />
      {!account && !demo ? (busy ? null : <Aanmelden onDemo={chooseDemo} />) : (<>
      <Routes>
        <Route path="/" element={<Vandaag />} />
        <Route path="/rooster" element={<Rooster />} />
        <Route path="/regelen" element={<Regelen />} />
        <Route path="/regelen/verlof" element={<Verlof />} />
        <Route path="/regelen/ziek" element={<Ziek />} />
        <Route path="/regelen/declareren" element={<Declareren />} />
        <Route path="/nieuws" element={<Nieuws />} />
        <Route path="/collegas" element={<Collegas />} />
        <Route path="/locaties" element={<Locaties />} />
        <Route path="/ik" element={<Ik />} />
        <Route path="/ik/gegevens" element={<MijnGegevens />} />
        <Route path="/ik/contract" element={<ContractUren />} />
        <Route path="/ik/documenten" element={<MijnDocumenten />} />
        <Route path="/ik/handboek" element={<Handboek />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/nieuw" element={<WatIsNieuw />} />
        <Route path="/toegankelijkheid" element={<Toegankelijkheid />} />
        <Route path="/hulp" element={<Hulp />} />
        <Route path="/meldingen" element={<Meldingen />} />
        <Route path="/instellingen" element={<Instellingen />} />
        <Route path="*" element={<Vandaag />} />
      </Routes>
      {TAB_ROUTES.includes(pathname) && <TabBar />}
      </>)}
    </div>
  );
}
