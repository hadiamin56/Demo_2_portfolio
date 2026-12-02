import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import { About, Clients, Contact, NotFound, Videos, Work } from './pages/Pages.jsx';
import Client from './pages/Client.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="work" element={<Work />} />
        <Route path="videos" element={<Videos />} />
        <Route path="about" element={<About />} />
        <Route path="clients" element={<Clients />} />
        <Route path="client/:slug" element={<Client />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
