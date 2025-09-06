export type ITransaction = {
  id: number;
  reference_number: string;
  sender: string;
  receiver: string;
  kacha_reference: string;
  amount_with_currency: string;
  amount_in_etb: string;
  exchange_rate: number;
  transaction_status: string;
  payment_gateway_status: string;
  payment_method: string;
  is_guest_transaction: boolean;
  approved_by: string | null;
  approval_date: string | null;
  rejected_by: string | null;
  rejection_date: string | null;
  transaction_date: string;
};

export interface ITransactionFilters {
  status: string[];
  payment_method: string;
  sender: string;
  receiver: string;
  start_date: string;
  end_date: string;
}
