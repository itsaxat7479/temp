// --- 1. MOCK DATABASE (डमी डेटाबेस) ---
// असली वेबसाइट में यह डेटा सर्वर पर होता है, यहाँ हम JS Object यूज़ कर रहे हैं।
const studentDatabase = [
    { id: "202501", dob: "2010-01-01", name: "Rahul Kumar", class: "10th", marks: { math: 95, sci: 88, eng: 90, total: "91%" } },
    { id: "202502", dob: "2010-05-15", name: "Anjali Singh", class: "10th", marks: { math: 78, sci: 82, eng: 85, total: "81.6%" } },
    { id: "202503", dob: "2012-08-20", name: "Kabir Das", class: "8th", marks: { math: 99, sci: 95, eng: 92, total: "95.3%" } }
];

// --- 2. RESULT PORTAL LOGIC ---
const resultForm = document.getElementById('resultForm');

if (resultForm) {
    resultForm.addEventListener('submit', function(e) {
        e.preventDefault(); // पेज रीलोड होने से रोके
        
        const rollInput = document.getElementById('rollNo').value;
        const dobInput = document.getElementById('dob').value;
        const btn = this.querySelector('button');
        const errorMsg = document.getElementById('errorMsg');
        
        // Button Loading animation
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Checking...';
        btn.disabled = true;

        setTimeout(() => {
            // Check Database
            const student = studentDatabase.find(s => s.id === rollInput && s.dob === dobInput);

            if (student) {
                // Success: Show Result
                document.getElementById('loginSection').classList.add('hidden');
                document.getElementById('resultSection').classList.remove('hidden');
                document.getElementById('resName').innerText = student.name;
                document.getElementById('resClass').innerText = student.class;
                document.getElementById('mMath').innerText = student.marks.math;
                document.getElementById('mSci').innerText = student.marks.sci;
                document.getElementById('mEng').innerText = student.marks.eng;
                document.getElementById('mTotal').innerText = student.marks.total;
            } else {
                // Failed: Show Error
                errorMsg.classList.remove('hidden');
                btn.innerHTML = originalText;
                btn.disabled = false;
            }
        }, 1500); // 1.5 second delay for realism
    });
}

// --- 3. ADMISSION FORM LOGIC ---
const admissionForm = document.getElementById('admissionForm');
if (admissionForm) {
    admissionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('button');
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Sending...';
        
        setTimeout(() => {
            alert("✅ Application Submitted Successfully! We will contact you soon.");
            this.reset();
            btn.innerHTML = 'Submit Application';
        }, 2000);
    });
}

// --- 4. SCROLL ANIMATIONS (AOS Alternative) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); 
        }
    });
});
document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));