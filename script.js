let selectedPackage = null;
let selectedPrice = 0;
const whatsappNum = "918967693825";
const advancePercent = 40;

// Set min date to today
document.getElementById('date').min = new Date().toISOString().split('T')[0];

// Package Selection
function selectPkg(name, price) {
  selectedPackage = name;
  selectedPrice = price;
  document.querySelectorAll('.pkg').forEach(c => c.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  document.getElementById('selectedPkg').innerHTML = `✅ ${name} - ₹${price.toLocaleString('en-IN')}`;

  const advAmt = Math.round(price * advancePercent / 100);
  document.getElementById('advPrice').textContent = `₹${advAmt.toLocaleString('en-IN')}`;

  document.getElementById('booking').scrollIntoView({behavior: 'smooth'});
}

// Form Submit - WhatsApp Notification
document.getElementById('bookForm').addEventListener('submit', (e) => {
  e.preventDefault();

  if (!selectedPackage) {
    showToast('⚠️ Please select a package first!');
    return;
  }

  const name = document.getElementById('name').value;
  const mobile = document.getElementById('mobile').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const location = document.getElementById('location').value;
  const msg = document.getElementById('msg').value;
  const advAmt = Math.round(selectedPrice * advancePercent / 100);

  const orderId = `CDS${Date.now()}`;
  const whatsappText = `🔔 *NEW BOOKING ALERT* 🔔%0A%0A*Order ID:* ${orderId}%0A📸 *Package:* ${selectedPackage}%0A💰 *Total Price:* ₹${selectedPrice.toLocaleString('en-IN')}%0A💳 *Advance (${advancePercent}%):* ₹${advAmt.toLocaleString('en-IN')}%0A%0A👤 *Client Name:* ${name}%0A📞 *Mobile:* ${mobile}%0A📅 *Event Date:* ${date}%0A⏰ *Time:* ${time || 'TBA'}%0A📍 *Location:* ${location}%0A💬 *Message:* ${msg || 'N/A'}%0A%0A✅ Please confirm this booking!`;

  // Open WhatsApp - notification goes to 8967693825
  window.open(`https://wa.me/${whatsappNum}?text=${whatsappText}`, '_blank');

  showToast('✅ Booking sent! Check WhatsApp 8967693825');

  setTimeout(() => {
    document.getElementById('bookForm').reset();
    document.getElementById('selectedPkg').innerHTML = '👆 Select a package first';
    document.getElementById('advPrice').textContent = '₹0';
    selectedPackage = null;
    document.querySelectorAll('.pkg').forEach(c => c.classList.remove('selected'));
  }, 2500);
});

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}