import { Route, Routes } from 'react-router-dom';
import { Header } from './shared/Header';
import { HomePage } from './modules/HomePage';
import { NotFoundPage } from './modules/NotFoundPage';
//import { DebugGrid } from './shared/DebugGrid/DebugGrid';
export const App = () => {
  return (
    <>
      <Header />
      {/* <DebugGrid /> */}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};
