const PAYMENT_API_BASE = 'http://localhost:9045/v1';

export interface PaymentData {
  payment_id: string;
  from_account_id: string;
  to_account_id: string;
  payment_type: string;
  amount: string;
  currency: string;
  status: string;
  payment_method: string;
  reference_number: string;
  external_reference: string;
}

export interface PaymentResponse {
  payment_id: string;
  from_account_id: string;
  to_account_id: string;
  payment_type: string;
  amount: number;
  currency: string;
  status: string;
  payment_method: string;
  reference_number: string;
  external_reference: string;
  created_at: string;
  updated_at: string;
}

export interface KratosErrorResponse {
  code: number;
  message: string;
  reason: string;
  metadata?: Record<string, any>;
}
export class PaymentAPI {
  // Create Payment
  static async createPayment(paymentData: PaymentData): Promise<PaymentResponse> {
    try {
      const response = await fetch(`${PAYMENT_API_BASE}/payments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(paymentData)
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
      console.error('Error creating payment:', error);
      throw error;
    }
  }

  // Update Payment
  static async updatePayment(paymentId: string, paymentData: Partial<PaymentData>): Promise<PaymentResponse> {
    try {
      const response = await fetch(`${PAYMENT_API_BASE}/payments/${paymentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(paymentData)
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
      console.error('Error updating payment:', error);
      throw error;
    }
  }

  // Delete Payment
  static async deletePayment(paymentId: string): Promise<void> {
    try {
      const response = await fetch(`${PAYMENT_API_BASE}/payments/${paymentId}`, {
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
      console.error('Error deleting payment:', error);
      throw error;
    }
  }

  // Get Payment by ID
  static async getPayment(paymentId: string): Promise<PaymentResponse> {
    try {
      const response = await fetch(`${PAYMENT_API_BASE}/payments/${paymentId}`, {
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
      console.error('Error fetching payment:', error);
      throw error;
    }
  }

  
}