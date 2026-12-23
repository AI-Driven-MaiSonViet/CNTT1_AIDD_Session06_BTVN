import {useState} from 'react';
import {requestJson, useResource} from './api.js';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({initialRoomId, initialDate}) {
  const {data: rooms, error} = useResource('/api/rooms');
  const [form, setForm] = useState({
    ...empty,
    roomId: initialRoomId || empty.roomId,
    date: initialDate || empty.date,
  });
  const [message, setMessage] = useState(null);
  const [saving, setSaving] = useState(false);
  const selectedRoom = rooms?.find((room) => String(room.id) === form.roomId) ?? rooms?.[0];

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await requestJson('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({...form, roomId: selectedRoom.id}),
      });
      setMessage({text: 'Đã đặt phòng'});
    } catch (failure) {
      setMessage({text: failure.message || 'Không đặt được phòng. Vui lòng thử lại.', error: true});
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card booking-form" onSubmit={submit}>
      <label>
        Phòng
        <select {...field('roomId')} value={selectedRoom?.id ?? ''} disabled={!selectedRoom} required>
          {!selectedRoom && <option value="">{error ? 'Không tải được phòng' : 'Chưa có phòng'}</option>}
          {rooms?.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
        </select>
      </label>
      <label>Nội dung <input {...field('title')} required /></label>
      <label>Ngày <input type="date" {...field('date')} required /></label>
      <div className="time-fields">
        <label>Từ <input type="time" {...field('startTime')} required /></label>
        <label>Đến <input type="time" {...field('endTime')} required /></label>
      </div>
      <button className="button" disabled={!selectedRoom || saving}>
        {saving ? 'Đang đặt phòng…' : 'Đặt phòng'}
      </button>
      {message && <p className={message.error ? 'error' : undefined} role="status">{message.text}</p>}
    </form>
  );
}
