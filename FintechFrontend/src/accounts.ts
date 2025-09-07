
const ACCOUNT_API_BASE = 'http://localhost:8013/v1';


export interface AccountData {
  accountId: string;
  customerId: string;
  accountNumber: string;
  accountType: string;
  currency: string;
  status: string;
  availableBalance: string;
  pendingBalance: string;
  creditLimit: string;
  lastTransactionAt: string;
}


export interface AccountResponse {
  accountId: number;
  customerId: number;
  accountNumber: number;
  accountType: string;
  currency: number;
  status: string;
  availableBalance: number;
  pendingBalance: number;
  creditLimit: string;
  lastTransaction_at: string;
  created_at: string;
  last_used_at: string;
}


export interface KratosErrorResponse {
  code: number;
  message: string;
  reason: string;
  metadata?: Record<string, any>;
}

// API class for accounts
export class AccountAPI {
  static async createAccount(accountData: AccountData): Promise<AccountResponse> {
    try {
      const response = await fetch(`${ACCOUNT_API_BASE}/account`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(accountData),
      });

      if (!response.ok) {
        const errorData: KratosErrorResponse = await response.json().catch(() => ({
          code: response.status,
          message: `HTTP error! status: ${response.status}`,
          reason: 'UNKNOWN_ERROR',
        }));
        throw new Error(`${errorData.reason}: ${errorData.message}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating account:', error);
      throw error;
    }
  }
}
