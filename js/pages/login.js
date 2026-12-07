
import { getUser, saveUser, setSession } from "../data/store.js"

export function createLoginCard(type){
    let opposite;

    if (type === "Sign In"){
        opposite = "Sign Up"
    }

    if (type === "Sign Up"){
        opposite = "Sign In"
    }

    const loginCard = document.createElement('div')
    loginCard.id = "login-card" 
    loginCard.setAttribute("role", "dialog")
    loginCard.setAttribute("aria-modal", "true")

    switch (type){
        case 'Sign Up':
            loginCard.innerHTML = `
                    <div>
                        <button class="modal-close" type="button" aria-label="Close login dialog"></button>
                        <h2 id="login-title">Welcome</h2>
                        <p>Please ${type} to continue</p>
                    </div>
                    <form action="">
                        <label for="login-name">Name</label><input id="login-name" type="text" placeholder="Name" autocomplete="name">
                        <label for="login-email">E-mail</label><input id="login-email" type="email" placeholder="E-mail" autocomplete="email">
                        <label for="login-password">Password</label><input id="login-password" type="password" placeholder="Password" autocomplete="new-password">
                        <button type="submit">${type}</button>
                    </form>
                    <div id="switch-container">
                        <p>Already have an account?</p>
                        <a href="#" id="switch-login">${opposite}</a>
                    </div>
            
            `;
            break;
        case 'Sign In':
            loginCard.innerHTML = `
                    <div>
                        <button class="modal-close" type="button" aria-label="Close login dialog"></button>
                        <h2 id="login-title">Welcome back</h2>
                        <p>Please ${type} to continue</p>
                    </div>
                    <form action="">
                        <label for="login-email">E-mail</label><input id="login-email" type="email" placeholder="E-mail" autocomplete="email">
                        <a>Forgot your password?</a>
                        <label for="login-password">Password</label><input id="login-password" type="password" placeholder="Password" autocomplete="current-password">
                        <button type="submit">${type}</button>
                    </form>
                    <div id="switch-container">
                        <p>Don't have an account?</p>
                        <a href="#" id="switch-login">${opposite}</a>
                    </div>
            
            `;
            break;
    }

    const switchLogin = loginCard.querySelector('#switch-login');
    loginCard.setAttribute('aria-labelledby', 'login-title')

    loginCard.querySelector('.modal-close').addEventListener('click', () => {
        const container = loginCard.closest('#login-container')
        container?.classList.remove('active')
        container?.setAttribute('aria-hidden', 'true')
    })

    switchLogin.addEventListener('click', (event) => {
        event.preventDefault()
        const newCard = createLoginCard(opposite)
        loginCard.replaceWith(newCard)
    })

    loginCard.querySelector('form').addEventListener('submit', (event) => {
        event.preventDefault()
        const form = event.target
        if (!form.checkValidity()) { form.reportValidity(); return }
        const email = form.querySelector('#login-email').value.trim().toLowerCase()
        const password = form.querySelector('#login-password').value
        if (type === 'Sign Up') {
            const name = form.querySelector('#login-name').value.trim()
            saveUser({ name, email, password })
            setSession({ name, email })
        } else {
            const user = getUser()
            if (!user || user.email !== email || user.password !== password) {
                const message = loginCard.querySelector('.login-error') || document.createElement('p')
                message.className = 'login-error'; message.textContent = 'Invalid email or password.'; form.append(message); return
            }
            setSession({ name: user.name, email: user.email })
        }
        loginCard.closest('#login-container')?.classList.remove('active')
        loginCard.closest('#login-container')?.setAttribute('aria-hidden', 'true')
        window.dispatchEvent(new CustomEvent('user-session-changed'))
    })

    return loginCard
}
