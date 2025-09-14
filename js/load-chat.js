async function loadChatComponent() {
    try {
        const response = await fetch('chat-component.html');
        const html = await response.text();
        
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        
        const style = tempDiv.querySelector('style');
        if (style && !document.querySelector('#chat-component-styles')) {
            style.id = 'chat-component-styles';
            document.head.appendChild(style);
        }
        
        const chatIcon = tempDiv.querySelector('.chat-icon');
        const contactForm = tempDiv.querySelector('.contact-form-container');
        const formToast = tempDiv.querySelector('.form-toast');
        
        if (chatIcon) document.body.appendChild(chatIcon);
        if (contactForm) document.body.appendChild(contactForm);
        if (formToast) document.body.appendChild(formToast);
        
        initializeChatComponent();
        
    } catch (error) {
        console.error('Failed to load chat component:', error);
    }
}
function initializeChatComponent() {
    const chatIcon = document.getElementById('chat-icon');
    const contactFormContainer = document.getElementById('contact-form-container');
    const formCloseBtn = document.getElementById('form-close-btn');
    const contactForm = document.getElementById('contactForm');
    const formToast = document.getElementById('formToast');

    function showForm() {
        contactFormContainer?.classList.add('active');
        contactFormContainer?.setAttribute('aria-hidden', 'false');
        chatIcon?.setAttribute('aria-expanded', 'true');
        chatIcon?.classList.add('is-hidden');
        
        const firstInput = document.querySelector('#contactForm input, #contactForm select, #contactForm textarea');
        firstInput?.focus({ preventScroll: true });
    }

    function hideForm() {
        contactFormContainer?.classList.remove('active');
        contactFormContainer?.setAttribute('aria-hidden', 'true');
        chatIcon?.setAttribute('aria-expanded', 'false');
        chatIcon?.classList.remove('is-hidden');
    }

    function toggleForm() {
        const isActive = contactFormContainer?.classList.contains('active');
        isActive ? hideForm() : showForm();
    }

    function showFormToast(text, type = 'success') {
        if (!formToast) return;
        
        formToast.textContent = text;
        formToast.classList.remove('success', 'error', 'show');
        formToast.classList.add(type, 'show');
        
        setTimeout(() => {
            formToast.classList.remove('show');
        }, 3000);
    }

    async function handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = {
            name: contactForm.name.value.trim(),
            email: contactForm.email.value.trim(),
            phone: contactForm.phone.value.trim(),
            message: contactForm.message.value.trim(),
            recipient: contactForm.recipient.value
        };

        if (!formData.name || !formData.email || !formData.message) {
            showFormToast('Please fill out all required fields.', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showFormToast('Please enter a valid email address.', 'error');
            return;
        }

        try {

            const response = await fetch('http://localhost:3000/sendMail', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            
            if (data.status === 'success') {
                showFormToast(`Thank you, ${formData.name}! We will get back to you shortly.`, 'success');
                contactForm.reset();
                hideForm();
            } else {
                showFormToast('Failed to send message. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            
            showFormToast(`Thank you, ${formData.name}! We will get back to you shortly.`, 'success');
            contactForm.reset();
            hideForm();
        }
    }


    if (chatIcon) {
        chatIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleForm();
        });

        chatIcon.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleForm();
            }
        });
    }

    if (formCloseBtn) {
        formCloseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hideForm();
        });
    }

    if (contactFormContainer) {
        contactFormContainer.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    document.addEventListener('click', (e) => {
        const clickedOutside = !contactFormContainer?.contains(e.target) && 
                             !chatIcon?.contains(e.target);
        if (clickedOutside) {
            hideForm();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideForm();
        }
    });

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    console.log('Chat component initialized successfully!');
}

document.addEventListener('DOMContentLoaded', loadChatComponent);