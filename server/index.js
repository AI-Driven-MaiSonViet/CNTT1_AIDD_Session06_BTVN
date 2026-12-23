import {createServer} from 'node:http';
import {db} from './db.js';

const currentOwner = 'Nam';
const listRooms = db.prepare('SELECT id, name, capacity FROM rooms ORDER BY id');
const occupiedSlots = db.prepare(`
  SELECT room_id AS roomId, start_time AS startTime, end_time AS endTime
  FROM bookings
  WHERE date = ? AND status = 'booked'
  ORDER BY start_time, end_time
`);
const listBookings = db.prepare(`
  SELECT bookings.id, title, rooms.name AS roomName, date,
         start_time AS startTime, end_time AS endTime, status
  FROM bookings
  JOIN rooms ON rooms.id = bookings.room_id
  WHERE owner = ?
  ORDER BY date, start_time, bookings.id
`);
const cancelBooking = db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ? AND owner = ?");
const findRoom = db.prepare('SELECT id FROM rooms WHERE id = ?');
const addBooking = db.prepare(`
  INSERT INTO bookings (room_id, owner, title, date, start_time, end_time)
  SELECT ?, ?, ?, ?, ?, ?
  WHERE NOT EXISTS (
    SELECT 1 FROM bookings
    WHERE room_id = ? AND date = ? AND status = 'booked' AND start_time < ? AND end_time > ?
  )
`);

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const hasFormat = (value, pattern) => typeof value === 'string' && pattern.test(value);

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');

  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    const rooms = listRooms.all();
    const date = url.searchParams.get('date');
    if (date === null) return send(response, 200, rooms);
    if (!datePattern.test(date)) return send(response, 400, {error: 'Ngày chưa hợp lệ'});

    const slotsByRoom = new Map(rooms.map((room) => [room.id, []]));
    for (const {roomId, startTime, endTime} of occupiedSlots.all(date)) {
      slotsByRoom.get(roomId)?.push({startTime, endTime});
    }
    return send(response, 200, rooms.map((room) => ({...room, slots: slotsByRoom.get(room.id)})));
  }

  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    return send(response, 200, listBookings.all(currentOwner));
  }

  const cancellation = /^\/api\/bookings\/(\d+)\/cancel$/.exec(url.pathname);
  if (request.method === 'POST' && cancellation) {
    const result = cancelBooking.run(cancellation[1], currentOwner);
    if (!result.changes) return send(response, 404, {error: 'Không tìm thấy lịch của bạn'});
    return send(response, 200, {ok: true});
  }

  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    for await (const chunk of request) raw += chunk;

    let booking;
    try {
      booking = JSON.parse(raw);
    } catch {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }

    const {roomId, owner, title, date, startTime, endTime} = booking ?? {};
    if (
      !['string', 'number'].includes(typeof roomId) || !findRoom.get(roomId) ||
      typeof owner !== 'string' || !owner.trim() || typeof title !== 'string' || !title.trim() ||
      !hasFormat(date, datePattern) || !hasFormat(startTime, timePattern) || !hasFormat(endTime, timePattern) || endTime <= startTime
    ) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }

    const result = addBooking.run(
      roomId, owner, title, date, startTime, endTime, roomId, date, endTime, startTime,
    );
    if (!result.changes) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    return send(response, 201, {ok: true});
  }

  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
