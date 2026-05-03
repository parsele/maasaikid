function submitContact(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.name.value.trim();
  const subject = form.subject.value.trim();
  if (!name || !subject) {
    alert('Please complete the form before submitting.');
    return;
  }
  form.reset();
  alert(`Thank you, ${name}! Your message has been sent. We will contact you soon.`);
}

function selectDonation(method) {
  const instructions = document.getElementById('donation-instructions');
  if (!instructions) return;
  if (method === 'mpesa') {
    instructions.innerHTML = `
      <div class="instruction-card">
        <h3>Donate with MPESA</h3>
        <p>Use your M-PESA mobile app or USSD to send your donation directly to <strong>+254710334396</strong>.</p>
        <p>If you need help, open WhatsApp and send a message to our support number.</p>
        <a class="btn btn-primary" href="https://wa.me/254710334396?text=I%20want%20to%20donate%20via%20MPESA" target="_blank" rel="noreferrer">Contact via WhatsApp</a>
      </div>
    `;
  } else {
    instructions.innerHTML = `
      <div class="instruction-card">
        <h3>Donate with Bank Card</h3>
        <p>We accept bank card donations through a secure checkout process. Please share your donation amount and we will send a secure payment link.</p>
        <p>For immediate help, email us at <a href="mailto:Enduata.emaa.cbo@gmail.com">Enduata.emaa.cbo@gmail.com</a> or message us on WhatsApp.</p>
        <a class="btn btn-secondary" href="mailto:Enduata.emaa.cbo@gmail.com">Request Secure Card Link</a>
      </div>
    `;
  }
}
