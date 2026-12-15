import { getUser, saveUser, setSession } from "../data/store.js";
import { t } from "../services/i18n.js";

export function createLoginCard(type) {
    const opposite = type === "Sign In" ? "Sign Up" : "Sign In";
    const loginCard = document.createElement('div');
    loginCard.id = "login-card";
    loginCard.setAttribute("role", "dialog");
    loginCard.setAttribute("aria-modal", "true");
    loginCard.setAttribute("aria-labelledby", "login-title");
    const pagePrefix = window.location.pathname.includes('/pages/') ? './' : 'pages/';

    const renderCard = () => {
        if (type === 'Sign Up') {
            loginCard.innerHTML = `
                <div>
                    <button class="modal-close" type="button" aria-label="${t('login.closeAria')}"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
                    <h2 id="login-title">${t('login.welcome')}</h2>
                    <p>${t('login.subtitleSignUp')}</p>
                </div>
                <form action="">
                    <label for="login-name">${t('login.name')}</label>
                    <input id="login-name" type="text" placeholder="${t('login.name')}" autocomplete="name" required>
                    <label for="login-email">${t('login.email')}</label>
                    <input id="login-email" type="email" placeholder="${t('login.email')}" autocomplete="email" required>
                    <label for="login-password">${t('login.password')}</label>
                    <input id="login-password" type="password" placeholder="${t('login.password')}" autocomplete="new-password" required>
                    <button type="submit">${t('login.signUpBtn')}</button>
                </form>
                <div id="switch-container">
                    <p>${t('login.alreadyAccount')}</p>
                    <a href="#" id="switch-login">${t('login.signInBtn')}</a>
                </div>
            `;
        } else {
            loginCard.innerHTML = `
                <div>
                    <button class="modal-close" type="button" aria-label="${t('login.closeAria')}"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
                    <h2 id="login-title">${t('login.welcomeBack')}</h2>
                    <p>${t('login.subtitleSignIn')}</p>
                </div>
                <form action="">
                    <label for="login-email">${t('login.email')}</label>
                    <input id="login-email" type="email" placeholder="${t('login.email')}" autocomplete="email" required>
                    <a href="${pagePrefix}forgot-password.html">${t('login.forgotLink')}</a>
                    <label for="login-password">${t('login.password')}</label>
                    <input id="login-password" type="password" placeholder="${t('login.password')}" autocomplete="current-password" required>
                    <button type="submit">${t('login.signInBtn')}</button>
                </form>
                <div id="switch-container">
                    <p>${t('login.noAccount')}</p>
                    <a href="#" id="switch-login">${t('login.signUpBtn')}</a>
                </div>
            `;
        }

        const switchLogin = loginCard.querySelector('#switch-login');
        loginCard.querySelector('.modal-close').addEventListener('click', () => {
            const container = loginCard.closest('#login-container');
            container?.classList.remove('active');
            container?.setAttribute('aria-hidden', 'true');
            window.dispatchEvent(new CustomEvent('close-login-dialog'));
        });

        switchLogin.addEventListener('click', (event) => {
            event.preventDefault();
            const newCard = createLoginCard(opposite);
            loginCard.replaceWith(newCard);
            setTimeout(() => newCard.querySelector('input')?.focus(), 0);
        });

        loginCard.querySelector('form').addEventListener('submit', (event) => {
            event.preventDefault();
            const form = event.target;
            if (!form.checkValidity()) { form.reportValidity(); return; }
            const email = form.querySelector('#login-email').value.trim().toLowerCase();
            const password = form.querySelector('#login-password').value;
            if (type === 'Sign Up') {
                const name = form.querySelector('#login-name').value.trim();
                saveUser({ name, email, password });
                setSession({ name, email });
            } else {
                const user = getUser();
                if (!user || user.email !== email || user.password !== password) {
                    const message = loginCard.querySelector('.login-error') || document.createElement('p');
                    message.className = 'login-error';
                    message.setAttribute('role', 'alert');
                    message.textContent = t('login.invalidCredentials');
                    form.append(message);
                    return;
                }
                setSession({ name: user.name, email: user.email });
            }
            loginCard.closest('#login-container')?.classList.remove('active');
            loginCard.closest('#login-container')?.setAttribute('aria-hidden', 'true');
            window.dispatchEvent(new CustomEvent('close-login-dialog'));
            window.dispatchEvent(new CustomEvent('user-session-changed'));
        });
    };

    renderCard();

    const onLangChange = () => {
        if (!loginCard.isConnected) {
            window.removeEventListener('fraud-detector:language-changed', onLangChange);
            return;
        }
        const activeError = Boolean(loginCard.querySelector('.login-error'));
        const nameVal = loginCard.querySelector('#login-name')?.value || '';
        const emailVal = loginCard.querySelector('#login-email')?.value || '';
        const passwordVal = loginCard.querySelector('#login-password')?.value || '';
        renderCard();
        if (loginCard.querySelector('#login-name')) loginCard.querySelector('#login-name').value = nameVal;
        if (loginCard.querySelector('#login-email')) loginCard.querySelector('#login-email').value = emailVal;
        if (loginCard.querySelector('#login-password')) loginCard.querySelector('#login-password').value = passwordVal;
        if (activeError) {
            const message = document.createElement('p');
            message.className = 'login-error';
            message.setAttribute('role', 'alert');
            message.textContent = t('login.invalidCredentials');
            loginCard.querySelector('form')?.append(message);
        }
    };

    window.addEventListener('fraud-detector:language-changed', onLangChange);

    return loginCard;
}
