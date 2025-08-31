import React, { useState, useEffect } from 'react';
import { CreditCard, DollarSign, Calendar, CheckCircle, XCircle, Clock, Plus, Eye, Download } from 'lucide-react';
import { paymentService } from '../lib/supabase';

const PaymentsPage = () => {
  const [payments, setPayments] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [activeTab, setActiveTab] = useState('history');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load payments from database
  useEffect(() => {
    const loadPayments = async () => {
      try {
        setLoading(true);
        setError(null);

        // For demo purposes, we'll use a mock patient ID
        // In a real app, this would come from the authenticated user
        const mockPatientId = 'demo-patient-id';
        
        // TODO: Replace with real patient ID from auth context
        const { data: paymentsData, error: paymentsError } = await paymentService.getByPatient(mockPatientId);

        if (paymentsError) {
          // If no payments found for demo patient, create some mock data that matches DB structure
          console.log('No payments found, using demo data');
          const demoPayments = [
            {
              id: 'demo-payment-1',
              amount: 150.00,
              status: 'completed',
              payment_method: 'card',
              transaction_id: 'txn_demo_123456789',
              created_at: '2024-01-15T10:00:00Z',
              appointments: {
                appointment_date: '2024-01-15',
                appointment_time: '10:00:00',
                doctors: {
                  name: 'Dr. Sarah Johnson',
                  specializations: { name: 'Cardiology' }
                }
              }
            },
            {
              id: 'demo-payment-2',
              amount: 120.00,
              status: 'pending',
              payment_method: 'card',
              transaction_id: 'txn_demo_987654321',
              created_at: '2024-01-20T14:30:00Z',
              appointments: {
                appointment_date: '2024-01-20',
                appointment_time: '14:30:00',
                doctors: {
                  name: 'Dr. Michael Chen',
                  specializations: { name: 'Dermatology' }
                }
              }
            }
          ];
          setPayments(transformPayments(demoPayments));
        } else {
          setPayments(transformPayments(paymentsData || []));
        }

        // Mock payment methods (these would typically be stored securely or fetched from payment provider)
        const mockPaymentMethods = [
          {
            id: 1,
            type: 'Visa',
            last4: '4242',
            expiry: '12/25',
            isDefault: true,
            brand: 'visa'
          },
          {
            id: 2,
            type: 'Mastercard',
            last4: '5555',
            expiry: '08/26',
            isDefault: false,
            brand: 'mastercard'
          }
        ];
        setPaymentMethods(mockPaymentMethods);

      } catch (err) {
        console.error('Error loading payments:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadPayments();
  }, []);

  // Transform database payments to match component expectations
  const transformPayments = React.useCallback((paymentsData) => {
    return paymentsData.map(payment => ({
      id: payment.id,
      appointmentId: payment.appointment_id,
      doctor: payment.appointments?.doctors?.name || 'Unknown Doctor',
      service: `${payment.appointments?.doctors?.specializations?.name || 'Medical'} ${
        payment.appointments?.appointment_date ? 'Consultation' : 'Service'
      }`,
      amount: payment.amount,
      status: payment.status,
      date: payment.appointments?.appointment_date || payment.created_at?.split('T')[0] || 'Unknown',
      paymentMethod: getPaymentMethodDisplay(payment.payment_method),
      transactionId: payment.transaction_id || 'N/A',
      invoice: `INV-${payment.id.slice(-6)}`
    }));
  }, []);

  // Helper function to display payment method
  const getPaymentMethodDisplay = (method) => {
    switch (method) {
      case 'card': return 'Credit Card';
      case 'bank_transfer': return 'Bank Transfer';
      case 'cash': return 'Cash';
      case 'insurance': return 'Insurance';
      default: return 'Payment Method';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'failed': return <XCircle className="w-4 h-4" />;
      case 'refunded': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getCardBrandIcon = (brand) => {
    switch (brand) {
      case 'visa': return '💳';
      case 'mastercard': return '💳';
      case 'amex': return '💳';
      default: return '💳';
    }
  };

  const handleDownloadInvoice = (invoiceNumber) => {
    // In real app, this would download the actual invoice
    console.log('Downloading invoice:', invoiceNumber);
  };

  const handleAddPaymentMethod = () => {
    // In real app, this would open a modal to add payment method
    console.log('Add payment method');
  };

  const handleSetDefaultPaymentMethod = (methodId) => {
    setPaymentMethods(prev => 
      prev.map(method => ({
        ...method,
        isDefault: method.id === methodId
      }))
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="ml-4 text-gray-600">Loading payments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64">
        <div className="text-red-500 text-center">
          <h3 className="text-lg font-medium mb-2">Error Loading Payments</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600">Manage your payment methods and view transaction history</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button
            onClick={handleAddPaymentMethod}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Payment Method</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900">
                ${payments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">
                {payments.filter(p => p.status === 'completed').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {payments.filter(p => p.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <CreditCard className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Payment Methods</p>
              <p className="text-2xl font-bold text-gray-900">{paymentMethods.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { key: 'history', label: 'Payment History', count: payments.length },
            { key: 'methods', label: 'Payment Methods', count: paymentMethods.length }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                activeTab === tab.key
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
              <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                activeTab === tab.key
                  ? 'bg-primary-100 text-primary-600'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'history' && (
          <div className="space-y-4">
            {payments.length > 0 ? (
              payments.map((payment) => (
                <div key={payment.id} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {payment.doctor}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(payment.status)}`}>
                            {getStatusIcon(payment.status)}
                            <span>{payment.status}</span>
                          </span>
                        </div>
                        <p className="text-primary-600 font-medium mb-2">
                          {payment.service}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{payment.date}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <CreditCard className="w-4 h-4" />
                            <span>{payment.paymentMethod}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <span>ID: {payment.transactionId}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end space-y-3">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary-600">
                          ${payment.amount.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-600">Amount</p>
                      </div>
                      
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleDownloadInvoice(payment.invoice)}
                          className="p-2 text-gray-400 hover:text-gray-600"
                          title="Download Invoice"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600" title="View Details">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No payment history</h3>
                <p className="text-gray-600">You haven't made any payments yet.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'methods' && (
          <div className="space-y-4">
            {paymentMethods.length > 0 ? (
              paymentMethods.map((method) => (
                <div key={method.id} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                        {getCardBrandIcon(method.brand)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {method.type} ending in {method.last4}
                          </h3>
                          {method.isDefault && (
                            <span className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600">
                          Expires {method.expiry}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      {!method.isDefault && (
                        <button
                          onClick={() => handleSetDefaultPaymentMethod(method.id)}
                          className="btn-outline text-sm px-3 py-2"
                        >
                          Set as Default
                        </button>
                      )}
                      <button className="btn-outline text-sm px-3 py-2">
                        Edit
                      </button>
                      <button className="text-red-600 hover:text-red-700 text-sm px-3 py-2">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No payment methods</h3>
                <p className="text-gray-600">Add a payment method to get started.</p>
                <div className="mt-4">
                  <button onClick={handleAddPaymentMethod} className="btn-primary">
                    Add Payment Method
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentsPage;
