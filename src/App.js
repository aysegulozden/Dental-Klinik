import './styles/global.css';

import Navbar     from './components/Navbar';
import Hero       from './components/Hero';
import Hizmetler  from './components/Hizmetler';
import Hakkimizda from './components/Hakkimizda';
import Yorumlar   from './components/Yorumlar';
import Iletisim   from './components/Iletisim';
import Footer     from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Hizmetler />
      <Hakkimizda />
      <Yorumlar />
      <Iletisim />
      <Footer />
    </>
  );
}

export default App;
