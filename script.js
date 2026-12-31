---

### 3. Plik `script.js` (menu, kod QR vCard, pobieranie wizytówki, formularz)

```javascript
// 1. Rok w stopce
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Menu mobilne
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 3. Dane wizytówki vCard i generowanie kodu QR
const vCardText = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Tech;EL;;;',
    'FN:EL Tech Pomiary Elektryczne',
    'ORG:EL Tech Pomiary Elektryczne',
    'TITLE:Pomiary Elektryczne - Uprawnienia SEP',
    'TEL;TYPE=CELL,VOICE:+48791612179',
    'EMAIL;TYPE=PREF,INTERNET:eltech.elektroinstal@gmail.com',
    'ADR;TYPE=WORK:;;Siemiatycze;;;;Polska',
    'END:VCARD'
].join('\n');

const qrImg = document.getElementById('qrImage');
qrImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' + encodeURIComponent(vCardText);

// Pobieranie pliku .vcf na telefon
document.getElementById('downloadVcfBtn').addEventListener('click', () => {
    const blob = new Blob([vCardText], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'EL_Tech_Pomiary_Elektryczne.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
});

// 4. Wysyłka formularza zgłoszeniowego przez FormSubmit
const bookingForm = document.getElementById('bookingForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Wysyłanie zgłoszenia...';
    formStatus.className = 'form-status';

    const formData = new FormData(bookingForm);

    try {
        const response = await fetch('https://formsubmit.co/ajax/eltech.elektroinstal@gmail.com', {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            formStatus.className = 'form-status success';
            formStatus.textContent = '✓ Dziękujemy! Zgłoszenie zostało wysłane. Skontaktujemy się z Tobą wkrótce.';
            bookingForm.reset();
        } else {
            throw new Error('Błąd wysyłki');
        }
    } catch (err) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Nie udało się wysłać automatycznie. Zadzwoń pod 791 612 179 lub napisz na eltech.elektroinstal@gmail.com.';
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Wyślij zgłoszenie';
    }
});
