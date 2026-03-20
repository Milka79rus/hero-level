import { getLevel } from '../src/index';
import fetchData from '../src/http';

jest.mock('../src/http');

beforeEach(() => {
    jest.clearAllMocks();
});

test('should call fetchData with correct URL', () => {
    fetchData.mockReturnValue({ status: 'ok', level: 50 });
    getLevel(1);
    expect(fetchData).toHaveBeenCalledWith('https://server/user/1');
});

test('should return level string', () => {
    fetchData.mockReturnValue({ status: 'ok', level: 80 });
    const result = getLevel(1);
    expect(result).toBe('Ваш текущий уровень: 80');
});

test('should return error message', () => {
    fetchData.mockReturnValue({ status: 'error' });
    const result = getLevel(1);
    expect(result).toBe('Информация об уровне временно недоступна');
});