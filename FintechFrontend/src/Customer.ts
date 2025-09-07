
const CUSTOMER_API_BASE = 'http://localhost:8022/v1';

export interface CustomerData {
  customer_id: string;
  customer_number: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  status: string;
  kyc_status: string;
}

export interface CustomerResponse {
  customer_id: number;
  customer_number: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  status: string;
  kyc_status: string;
  created_at: string;
  updated_at: string;
}

export interface KratosErrorResponse {
  code: number;
  message: string;
  reason: string;
  metadata?: Record<string, any>;
}



export class CustomerAPI {
static async createCustomer(customerData: CustomerData): Promise<CustomerResponse> {
  try {
    const response = await fetch(`${CUSTOMER_API_BASE}/customers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(customerData),
    });

    const responseData = await response.json();

    // Check 1: HTTP status error
    if (!response.ok) {
      // Backend error response with message
      const errorData: KratosErrorResponse = responseData || {
        code: response.status,
        message: `HTTP error! status: ${response.status}`,
        reason: 'UNKNOWN_ERROR',
      };
      throw new Error(`${errorData.reason}: ${errorData.message}`);
    }

    // Check 2: Backend validation failure signaled by message field even if HTTP 200
    if (responseData.message && responseData.message.startsWith('Validation failed')) {
      throw new Error(responseData.message);
    }

    // Everything ok, return parsed response
    return responseData as CustomerResponse;

  } catch (error) {
    console.error('Error creating customer:', error);
    throw error;
  }
}

}