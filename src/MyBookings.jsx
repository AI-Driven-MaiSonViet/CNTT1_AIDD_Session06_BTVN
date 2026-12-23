import {useEffect, useRef, useState} from 'react';
import {formatDate, requestJson, useResource} from './api.js';

function CancelDialog({booking, onClose}) {
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="cancel-title"
      aria-describedby="cancel-description"
      onClose={(event) => onClose(event.currentTarget.returnValue === 'cancel')}
    >
      <h2 id="cancel-title">Hủy lịch đặt phòng?</h2>
      <p id="cancel-description">Bạn có muốn hủy lịch “{booking.title}”?</p>
      <form method="dialog" className="dialog-actions">
        <button className="button button-outline" value="keep" autoFocus>Giữ lịch</button>
        <button className="button" value="cancel">Xác nhận hủy</button>
      </form>
    </dialog>
  );
}

export default function MyBookings() {
  const {data: bookings, error, updateData} = useResource('/api/bookings');
  const [selected, setSelected] = useState(null);
  const [cancelling, setCancelling] = useState(null);
  const [cancelError, setCancelError] = useState('');

  const finishConfirmation = async (confirmed) => {
    const booking = selected;
    setSelected(null);
    if (!confirmed) return;

    setCancelling(booking.id);
    setCancelError('');
    try {
      await requestJson(`/api/bookings/${booking.id}/cancel`, {method: 'POST'});
      updateData((items) => items.map((item) => (
        item.id === booking.id ? {...item, status: 'cancelled'} : item
      )));
    } catch (failure) {
      setCancelError(failure.message || 'Không hủy được lịch. Vui lòng thử lại.');
    } finally {
      setCancelling(null);
    }
  };

  return (
    <>
      {(error || cancelError) && <p role="alert" className="error">{error || cancelError}</p>}
      {!bookings && !error && <p role="status">Đang tải lịch…</p>}
      {bookings?.length === 0 && <p>Bạn chưa có lịch đặt phòng.</p>}
      {bookings && (
        <div className="card-grid">
          {bookings.map((booking) => (
            <article className="card" key={booking.id}>
              <h2>{booking.title}</h2>
              <p>{booking.roomName}</p>
              <p>
                <time dateTime={booking.date}>{formatDate(booking.date)}</time>
                {' · '}{booking.startTime}–{booking.endTime}
              </p>
              <p className={`badge badge-${booking.status}`} aria-live="polite">
                {booking.status === 'cancelled' ? 'Đã hủy' : 'Đã đặt'}
              </p>
              {booking.status === 'booked' && (
                <button
                  className="button button-outline card-action"
                  onClick={() => setSelected(booking)}
                  disabled={cancelling !== null}
                >
                  {cancelling === booking.id ? 'Đang hủy…' : 'Hủy lịch'}
                  <span className="visually-hidden"> — {booking.title}</span>
                </button>
              )}
            </article>
          ))}
        </div>
      )}
      {selected && <CancelDialog booking={selected} onClose={finishConfirmation} />}
    </>
  );
}
