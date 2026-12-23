import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import MyBookings from './MyBookings.jsx';
import Rooms from './Rooms.jsx';
import './styles.css';

const screens = [
  {id: 'dat-phong', label: 'Đặt phòng', title: 'Đặt phòng họp'},
  {id: 'phong-hop', label: 'Phòng họp', title: 'Phòng họp'},
  {id: 'lich-cua-toi', label: 'Lịch của tôi', title: 'Lịch của tôi'},
];

function App() {
  const [location, setLocation] = useState(window.location.hash);
  const [roomsDate, setRoomsDate] = useState('2026-12-14');

  useEffect(() => {
    const handleLocation = () => setLocation(window.location.hash);
    window.addEventListener('hashchange', handleLocation);
    return () => window.removeEventListener('hashchange', handleLocation);
  }, []);

  const [screenId, query] = location.slice(1).split('?');
  const screen = screens.find(({id}) => id === screenId) ?? screens[0];
  const prefill = new URLSearchParams(query);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#dat-phong">Đặt phòng họp</a>
        <nav aria-label="Điều hướng chính">
          {screens.map(({id, label}) => (
            <a key={id} href={`#${id}`} aria-current={id === screen.id ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main className="page">
        <h1>{screen.title}</h1>
        {screen.id === 'dat-phong' && (
          <BookingForm key={location} initialRoomId={prefill.get('roomId')} initialDate={prefill.get('date')} />
        )}
        {screen.id === 'phong-hop' && <Rooms date={roomsDate} onDateChange={setRoomsDate} />}
        {screen.id === 'lich-cua-toi' && <MyBookings />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
