type UploadStatus = 'loading' | 'success' | 'error';
type TextFormat = 'uppercase' | 'lowercase' | 'capitalize';

export interface IUser {
  id: number;
  name: string;
  email: string;
  age?: number; 
}

export interface IAdmin extends IUser {
  role: string;
  permissions: string[];
}



let uploadStatus: UploadStatus = 'loading';

let textFormat: TextFormat = 'capitalize';

const users: IUser[] = [
  { id: 1, name: 'Алексей', email: 'alex@example.com', age: 25 },
  { id: 2, name: 'Мария', email: 'maria@example.com' },
  { id: 3, name: 'Иван', email: 'ivan@example.com', age: 30 },
  { id: 4, name: 'Елена', email: 'elena@example.com', age: 19 }
];


function sumNumbers(a: number, b: number): number {
  return a + b;
}

function formatText(text: string, format: TextFormat): string {
  switch (format) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'capitalize':
      if (!text) return '';
      return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }
}

function removeChar(str: string, charToRemove: string): string {
  return str.replaceAll(charToRemove, '');
}


const adultUsers: IUser[] = users.filter((user) => user.age !== undefined && user.age > 20);

console.log('Статус загрузки:', uploadStatus);
console.log('Сумма (5 + 7):', sumNumbers(5, 7));
console.log('Форматирование:', formatText('привет, TypeScript!', textFormat));
console.log('Без символа "а":', removeChar('барабан', 'а'));
console.log('Отфильтрованные пользователи:', adultUsers);