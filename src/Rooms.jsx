import {formatDate, useResource} from './api.js';

export default function Rooms({date, onDateChange}) {
  const {data: rooms, error} = useResource(`/api/rooms?date=${encodeURIComponent(date)}`);

  return (
    <>
      <label className="date-picker">
        <span>Ngày: <time dateTime={date}>{formatDate(date)}</time></span>
        <input
          type="date"
          aria-label="Ngày xem lịch phòng"
          value={date}
          required
          onChange={(event) => {
            if (event.target.value) onDateChange(event.target.value);
          }}
        />
      </label>
      {error && <p role="alert" className="error">{error}</p>}
      {!rooms && !error && <p role="status">Đang tải phòng…</p>}
      {rooms?.length === 0 && <p>Chưa có phòng họp.</p>}
      {rooms && (
        <div className="card-grid">
          {rooms.map((room) => (
            <article className="card" key={room.id}>
              <h2>{room.name}</h2>
              <p>Sức chứa: {room.capacity} người</p>
              {room.slots.length ? (
                <ul className="slots">
                  {room.slots.map(({startTime, endTime}) => (
                    <li key={`${startTime}-${endTime}`}>{startTime}–{endTime} đã đặt</li>
                  ))}
                </ul>
              ) : <p>Còn trống cả ngày</p>}
              <a className="button card-action" href={`#dat-phong?roomId=${room.id}&date=${date}`}>
                Đặt phòng này<span className="visually-hidden"> — {room.name}</span>
              </a>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
