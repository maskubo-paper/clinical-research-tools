// Verifies a Stripe Checkout session was actually paid.
// The browser only generates the Excel after this returns { paid: true }.
const Stripe = require('stripe');
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

module.exports = async (req, res) => {
  const sessionId = req.query.session_id;
  if (!sessionId) {
    res.status(400).json({ error: 'missing session_id' });
    return;
  }
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    res.status(200).json({ paid: session.payment_status === 'paid' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
