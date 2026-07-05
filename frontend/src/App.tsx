import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CustomerScreen } from './components/CustomerScreen';
import { PaymentScreen } from './components/PaymentScreen';
import { SuccessScreen } from './components/SuccessScreen';
import { FailureScreen } from './components/FailureScreen';
import { SimulationPanel } from './components/SimulationPanel';
import type { SimOptions } from './components/SimulationPanel';
import { Toast } from './components/Toast';
import type { ToastMessage } from './components/Toast';
import type { Customer, ScreenState, PaymentResult } from './types';
import { Laptop } from 'lucide-react';

function App() {
  const [screen, setScreen] = useState<ScreenState>('WELCOME');
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [lastPaymentResult, setLastPaymentResult] = useState<PaymentResult | null>(null);

  // Simulation Panel state
  const [simOptions, setSimOptions] = useState<SimOptions>({
    status: 'SUCCESS',
    failureReason: 'Insufficient funds',
  });

  // Toasts state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Screen 1 Action: Customer Lookup
  const handleCustomerLookup = async (id: string) => {
    setIsLoading(true);
    setLookupError(null);
    try {
      const response = await fetch(`/api/customer/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Customer record not found.');
        }
        throw new Error('Network error. Failed to retrieve customer data.');
      }
      const data: Customer = await response.json();
      setCustomer(data);
      setScreen('CUSTOMER_INFO');
      addToast(`Retrieved customer details for ${data.name}`, 'success');
    } catch (err: any) {
      console.error(err);
      setCustomer(null);
      setLookupError(err.message || 'An error occurred.');
      setScreen('CUSTOMER_INFO');
      addToast(err.message || 'Lookup failed.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Screen 3 Action: Confirm Payment
  const handleConfirmPayment = async (momoNumber: string, amount: number) => {
    if (!customer) return;
    setIsLoading(true);

    try {
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerId: customer.id,
          momoNumber,
          amount,
          simulationStatus: simOptions.status,
          failureReason: simOptions.failureReason,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Server error occurred during payment processing.');
      }

      const result: PaymentResult = await response.json();
      setLastPaymentResult(result);

      if (result.status === 'SUCCESS') {
        // Update local state amount owed & balance
        setCustomer((prev) => {
          if (!prev) return null;
          return {
            ...prev,
            amountOwed: parseFloat((prev.amountOwed - amount).toFixed(2)),
            balance: parseFloat((prev.balance - amount).toFixed(2)),
          };
        });
        setScreen('SUCCESS');
        addToast('Payment processed successfully!', 'success');
      } else if (result.status === 'FAILED') {
        setScreen('FAILURE');
        addToast(`Payment failed: ${result.reason}`, 'error');
      } else if (result.status === 'PENDING') {
        // Simulate a pending status check that finishes after 3 seconds
        addToast('Payment pending operator approval. Checking status...', 'warning');
        
        // We simulate a status poll
        setTimeout(() => {
          // Resolve based on the tester's requested outcome
          if (simOptions.status === 'PENDING') {
            // If still pending, we resolve to SUCCESS for this demo to not get stuck
            const finalResult: PaymentResult = {
              ...result,
              status: 'SUCCESS',
              message: 'Payment completed successfully after pending delay.',
            };
            setLastPaymentResult(finalResult);
            setCustomer((prev) => {
              if (!prev) return null;
              return {
                ...prev,
                amountOwed: parseFloat((prev.amountOwed - amount).toFixed(2)),
                balance: parseFloat((prev.balance - amount).toFixed(2)),
              };
            });
            setScreen('SUCCESS');
            addToast('Pending payment has been authorized!', 'success');
          } else {
            // Otherwise resolve to the other state
            if (simOptions.status === 'SUCCESS') {
              setCustomer((prev) => {
                if (!prev) return null;
                return {
                  ...prev,
                  amountOwed: parseFloat((prev.amountOwed - amount).toFixed(2)),
                  balance: parseFloat((prev.balance - amount).toFixed(2)),
                };
              });
              setScreen('SUCCESS');
              addToast('Pending payment has been authorized!', 'success');
            } else {
              const finalResult: PaymentResult = {
                ...result,
                status: 'FAILED',
                reason: simOptions.failureReason,
              };
              setLastPaymentResult(finalResult);
              setScreen('FAILURE');
              addToast(`Pending payment declined: ${simOptions.failureReason}`, 'error');
            }
          }
          setIsLoading(false);
        }, 3000);
        return; // Return early as setTimeout handles loading state release
      }
    } catch (err: any) {
      console.error(err);
      addToast(err.message || 'Failed to submit payment.', 'error');
      // Treat as failure screen
      setLastPaymentResult({
        status: 'FAILED',
        reference: 'TXN-ERR-' + Math.floor(10000 + Math.random() * 90000),
        amount,
        customerId: customer.id,
        reason: 'Network error',
        timestamp: new Date().toISOString(),
      });
      setScreen('FAILURE');
    } finally {
      // If we didn't initiate a PENDING checkout flow, close spinner
      if (simOptions.status !== 'PENDING') {
        setIsLoading(false);
      }
    }
  };

  // Reset database state on server
  const handleResetDb = async () => {
    setIsResetting(true);
    try {
      const response = await fetch('/api/reset', { method: 'POST' });
      if (response.ok) {
        addToast('Database reset successful!', 'success');
        // If we currently have a customer loaded, reload them to refresh details
        if (customer) {
          const currentId = customer.id;
          const refreshRes = await fetch(`/api/customer/${currentId}`);
          if (refreshRes.ok) {
            const data = await refreshRes.json();
            setCustomer(data);
          } else {
            setCustomer(null);
            setScreen('WELCOME');
          }
        }
      } else {
        throw new Error('Server returned error on reset');
      }
    } catch (err) {
      addToast('Failed to reset backend database.', 'error');
    } finally {
      setIsResetting(false);
    }
  };

  // Full-screen form layouts
  if (screen === 'WELCOME' || screen === 'CUSTOMER_INFO' || screen === 'PAYMENT') {
    return (
      <>
        <Toast toasts={toasts} removeToast={removeToast} />
        <AnimatePresence mode="wait">
          {screen === 'WELCOME' && (
            <WelcomeScreen
              key="welcome"
              onSubmit={handleCustomerLookup}
              isLoading={isLoading}
            />
          )}
          {screen === 'CUSTOMER_INFO' && (
            <CustomerScreen
              key="customer"
              customer={customer}
              onMakePayment={() => setScreen('PAYMENT')}
              onBack={() => {
                setScreen('WELCOME');
                setCustomer(null);
                setLookupError(null);
              }}
              errorMsg={lookupError}
            />
          )}
          {screen === 'PAYMENT' && customer && (
            <PaymentScreen
              key="payment"
              customer={customer}
              onConfirm={handleConfirmPayment}
              onCancel={() => setScreen('CUSTOMER_INFO')}
              isLoading={isLoading}
            />
          )}
        </AnimatePresence>
        <SimulationPanel
          options={simOptions}
          onChange={setSimOptions}
          onResetDb={handleResetDb}
          isResetting={isResetting}
        />
      </>
    );
  }

  // Centered card layouts (Success and Failure screens)
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
      {/* Decorative top branding */}
      <div className="absolute top-6 flex items-center gap-2 text-slate-800/80">
        <Laptop className="h-5 w-5 text-blue-600" />
        <span className="text-sm font-extrabold tracking-wider uppercase">PayPortal Mobile Merchant</span>
      </div>

      <Toast toasts={toasts} removeToast={removeToast} />

      <main className="w-full flex items-center justify-center py-12">
        <AnimatePresence mode="wait">
          {screen === 'SUCCESS' && lastPaymentResult && (
            <SuccessScreen
              key="success"
              paymentResult={lastPaymentResult}
              onDone={() => {
                setScreen('WELCOME');
                setCustomer(null);
                setLastPaymentResult(null);
              }}
            />
          )}

          {screen === 'FAILURE' && (
            <FailureScreen
              key="failure"
              paymentResult={lastPaymentResult}
              onTryAgain={() => setScreen('PAYMENT')}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Floating Simulation Controls */}
      <SimulationPanel
        options={simOptions}
        onChange={setSimOptions}
        onResetDb={handleResetDb}
        isResetting={isResetting}
      />
    </div>
  );
}

export default App;
