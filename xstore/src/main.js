const loginPanel = document.getElementById("loginPanel");
const openLogin = document.getElementById("openLogin");
const openLoginText = document.getElementById("openLoginText");
const closeLogin = document.getElementById("closeLogin");

[openLogin, openLoginText].forEach(btn => {
  btn.addEventListener("click", () => {
    loginPanel.classList.remove("translate-x-full");
  });
});

closeLogin.addEventListener("click", () => {
  loginPanel.classList.add("translate-x-full");
});


const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

loginTab.addEventListener("click", () => {
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
  loginTab.classList.add("border-black", "text-black");
  registerTab.classList.remove("border-black", "text-black");
  registerTab.classList.add("text-gray-500");
});

registerTab.addEventListener("click", () => {
  registerForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
  registerTab.classList.add("border-black", "text-black");
  loginTab.classList.remove("border-black", "text-black");
  loginTab.classList.add("text-gray-500");
});

const card = document.getElementById('testimonial-card');
if (card) {
  card.addEventListener('mousemove', function(e) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 10;
    const rotateX = -((y - centerY) / centerY) * 10;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });
  card.addEventListener('mouseleave', function() {
    card.style.transform = '';
  });
}

const modal = document.getElementById('modal');
    const openModal = document.getElementById('openModal');
    const openModalText = document.getElementById('openModalText');
    const closeModal = document.getElementById('closeModal');

    
    function openLoginModal() {
      modal.classList.remove('hidden');
      document.getElementById('modalPanel').classList.remove('translate-x-full');
    }
    function closeLoginModal() {
      document.getElementById('modalPanel').classList.add('translate-x-full');
      setTimeout(() => modal.classList.add('hidden'), 300);
    }
    openModal.addEventListener('click', openLoginModal);
    openModalText.addEventListener('click', openLoginModal);

   
    closeModal.addEventListener('click', closeLoginModal);

  
    window.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeLoginModal();
      }
    });


    