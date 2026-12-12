import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  loadRequests,
  saveRequests,
  validateRequest,
  WasteRequest,
} from '../App';

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(),
    setItem: jest.fn(),
  },
}));

describe('e-waste request validation', () => {
  it('rejects a missing item name', () => {
    expect(
      validateRequest({
        itemName: '',
        quantity: 1,
        address: 'Main Road',
        pickupDate: '2026-12-20',
      }),
    ).toBe('Enter an item name.');
  });

  it('rejects a quantity below one', () => {
    expect(
      validateRequest({
        itemName: 'Phone',
        quantity: 0,
        address: 'Main Road',
        pickupDate: '2026-12-20',
      }),
    ).toBe('Quantity must be at least 1.');
  });

  it('accepts a complete request', () => {
    expect(
      validateRequest({
        itemName: 'Laptop',
        quantity: 2,
        address: 'Main Road',
        pickupDate: '2026-12-20',
      }),
    ).toBeNull();
  });
});

describe('request local-storage integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('saves and reloads a request', async () => {
    let storedValue: string | null = null;
    (AsyncStorage.setItem as jest.Mock).mockImplementation(
      async (_key: string, value: string) => {
        storedValue = value;
      },
    );
    (AsyncStorage.getItem as jest.Mock).mockImplementation(
      async () => storedValue,
    );

    const request: WasteRequest = {
      id: 'EW-12345678',
      category: 'Computers',
      itemName: 'Laptop',
      quantity: 1,
      address: 'Main Road',
      pickupDate: '2026-12-20',
      status: 'Requested',
      createdAt: '2026-12-12T20:37:52.124Z',
    };

    await saveRequests([request]);
    await expect(loadRequests()).resolves.toEqual([request]);
  });
});
