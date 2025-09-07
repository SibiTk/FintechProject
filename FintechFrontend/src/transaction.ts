const TRANSFER_API_BASE = 'http://localhost:8029/v1/helloworld';

export interface TransferData {
  transactionid: string;
  account_id: string;
  related_transaction_id: string;
  transaction_type: string;
  amount: string;
  currency: string;
  status: string;
  description: string;
  reference_number: string;
  posting_date: string;
}

export interface TransferResponse {
  transactionid: string;
  account_id: string;
  related_transaction_id: string;
  transaction_type: string;
  amount: number;
  currency: string;
  status: string;
  description: string;
  reference_number: string;
  posting_date: string;
  created_at: string;
  updated_at: string;
}

export interface KratosErrorResponse {
  code: number;
  message: string;
  reason: string;
  metadata?: Record<string, any>;
}
export class TransferAPI {
  // Create Transfer
  static async createTransfer(transferData: TransferData): Promise<TransferResponse> {
    try {
      const response = await fetch(`${TRANSFER_API_BASE}/transaction`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(transferData)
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
      console.error('Error creating transfer:', error);
      throw error;
    }
  }

  // Update Transfer
  static async updateTransfer(transactionid: string, transferData: Partial<TransferData>): Promise<TransferResponse> {
    try {
      const response = await fetch(`${TRANSFER_API_BASE}/transaction/${transactionid}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(transferData)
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
      console.error('Error updating transfer:', error);
      throw error;
    }
  }

  // Delete Transfer
  static async deleteTransfer(transaction_id: string): Promise<void> {
    try {
      const response = await fetch(`${TRANSFER_API_BASE}/transaction/${transaction_id}`, {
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
      console.error('Error deleting transfer:', error);
      throw error;
    }
  }

  // Get Transfer by ID
  static async getTransfer(transaction_id: string): Promise<TransferResponse> {
    try {
      const response = await fetch(`${TRANSFER_API_BASE}/transaction/${transaction_id}`, {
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
      console.error('Error fetching transfer:', error);
      throw error;
    }
  }
}