import type { Booking, ClientUser, ContactMessage } from '../types';

const BOOKINGS_KEY = 'legal-help-bookings';
const CONTACT_MESSAGES_KEY = 'legal-help-contact-messages';
const USERS_KEY = 'legal-help-users';

function read<T>(key: string): T[] {
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? '[]') as T[];
  } catch {
    return [];
  }
}

function write<T>(key: string, value: T[]) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function id(prefix: string) {
  return `${prefix}-${crypto.randomUUID()}`;
}

export const storage = {
  getBookedTimes(date: string) {
    return read<Booking>(BOOKINGS_KEY)
      .filter((booking) => booking.date === date && booking.status !== 'Completed')
      .map((booking) => booking.time);
  },

  saveBooking(booking: Omit<Booking, 'id' | 'created_at'>) {
    const saved: Booking = {
      ...booking,
      id: id('booking'),
      created_at: new Date().toISOString(),
    };
    write(BOOKINGS_KEY, [...read<Booking>(BOOKINGS_KEY), saved]);
    return saved;
  },

  saveContactMessage(message: Omit<ContactMessage, 'id' | 'created_at'>) {
    const saved: ContactMessage = {
      ...message,
      id: id('message'),
      created_at: new Date().toISOString(),
    };
    write(CONTACT_MESSAGES_KEY, [...read<ContactMessage>(CONTACT_MESSAGES_KEY), saved]);
    return saved;
  },

  getBookings(userId?: string) {
    const bookings = read<Booking>(BOOKINGS_KEY);
    return userId ? bookings.filter((booking) => booking.user_id === userId) : bookings;
  },

  signUp(email: string, fullName: string, phone: string) {
    const users = read<ClientUser>(USERS_KEY);
    const existing = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
    if (existing) return existing;

    const user: ClientUser = {
      id: id('user'),
      email,
      full_name: fullName,
      phone,
      created_at: new Date().toISOString(),
    };
    write(USERS_KEY, [...users, user]);
    return user;
  },

  signIn(email: string) {
    const existing = read<ClientUser>(USERS_KEY).find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );
    return existing ?? this.signUp(email, email.split('@')[0], '');
  },
};
