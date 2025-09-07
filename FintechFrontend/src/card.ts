const CARD_API_BASE = 'http://localhost:8000/v1/helloworld';

export interface CardData {
  cardId: string;
  accountId: string;
  cardnumber: string;
  cardtype: string;
  expirydate: string;
  cardstatus:string;
  dailylimit: string;
  monthlylimit: string;
  pinattempts: string;
}

export interface CardResponse {
  cardId: string;
 accountId: string;
  cardnumber: string;
  cardtype: string;
  expirydate: string;
  cardstatus:string;
  dailylimit: number;
  monthlylimit: number;
  pinattempts: number;
  createdat: string;
  updatedat: string;
}

export interface KratosErrorResponse {
  code: number;
  message: string;
  reason: string;
  metadata?: Record<string, any>;
}
export class CardAPI {
  // Create Card
  static async createCard(cardData: CardData): Promise<CardResponse> {
    try {
      const response = await fetch(`${CARD_API_BASE}/card`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(cardData)
      });

      if (!response.ok) {
        const errorData: KratosErrorResponse = await response.json().catch(() => ({
          code: response.status,
          message: `HTTP error! status: ${response.status}`,
          reason: 'UNKNOWN_ERROR'
        }));
        throw new Error(`${errorData.reason}: ${errorData.message}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating card:', error);
      throw error;
    }
  }

  // Update Card
  static async updateCard(cardId: string, cardData: Partial<CardData>): Promise<CardResponse> {
    try {
      const response = await fetch(`${CARD_API_BASE}/cards/${cardId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(cardData)
      });

      if (!response.ok) {
        const errorData: KratosErrorResponse = await response.json().catch(() => ({
          code: response.status,
          message: `HTTP error! status: ${response.status}`,
          reason: 'UNKNOWN_ERROR'
        }));
        throw new Error(`${errorData.reason}: ${errorData.message}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating card:', error);
      throw error;
    }
  }

  // Delete Card
  static async deleteCard(cardId: string): Promise<void> {
    try {
      const response = await fetch(`${CARD_API_BASE}/cards/${cardId}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
        }
      });

      if (!response.ok) {
        const errorData: KratosErrorResponse = await response.json().catch(() => ({
          code: response.status,
          message: `HTTP error! status: ${response.status}`,
          reason: 'UNKNOWN_ERROR'
        }));
        throw new Error(`${errorData.reason}: ${errorData.message}`);
      }
    } catch (error) {
      console.error('Error deleting card:', error);
      throw error;
    }
  }

  // Get Card by ID
  static async getCard(cardId: string): Promise<CardResponse> {
    try {
      const response = await fetch(`${CARD_API_BASE}/cards/${cardId}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        }
      });

      if (!response.ok) {
        const errorData: KratosErrorResponse = await response.json().catch(() => ({
          code: response.status,
          message: `HTTP error! status: ${response.status}`,
          reason: 'UNKNOWN_ERROR'
        }));
        throw new Error(`${errorData.reason}: ${errorData.message}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching card:', error);
      throw error;
    }
  }

  // Get All Cards
  static async getAllCards(): Promise<CardResponse[]> {
    try {
      const response = await fetch(`${CARD_API_BASE}/cards`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        }
      });

      if (!response.ok) {
        const errorData: KratosErrorResponse = await response.json().catch(() => ({
          code: response.status,
          message: `HTTP error! status: ${response.status}`,
          reason: 'UNKNOWN_ERROR'
        }));
        throw new Error(`${errorData.reason}: ${errorData.message}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching cards:', error);
      throw error;
    }
  }

}