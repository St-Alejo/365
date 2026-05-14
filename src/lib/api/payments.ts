const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function createPaymentIntent(
  bookingId: string,
  method: 'pse' | 'card' | 'nequi' | 'daviplata'
): Promise<{ paymentId: string; redirectUrl: string }> {
  // Mock Wompi — siempre éxito tras 1.5s
  await delay(1500);
  const paymentId = `wompi_${method}_${Date.now()}`;
  const redirectUrl = `/confirmacion/${bookingId}?payment=${paymentId}&method=${method}`;
  return { paymentId, redirectUrl };
}

export async function getPaymentStatus(paymentId: string): Promise<'pending' | 'approved' | 'declined'> {
  await delay(200);
  // Mock: siempre aprobado
  void paymentId;
  return 'approved';
}
