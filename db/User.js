import { v4 as uuidv4 } from "uuid";

// Bellekte tutulacak user listesi
export const users = [];

// Yeni user oluştur
export function createUser({ username, email, password }) {
  const user = {
    id: uuidv4(),
    username,
    email,
    password, // kayıtta dursun ama response’ta dönmeyecek
  };
  users.push(user);
  return user;
}

// Tüm user’ları getir (password hariç)
export function getAllUsers() {
  return users.map(({ password, ...safe }) => safe);
}

// Id’ye göre user bul
export function findUserById(id) {
  return users.find(u => u.id === id);
}
