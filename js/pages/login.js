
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
                        <button class="modal-close" type="button" aria-label="Close login dialog">&times;</button>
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
                        <button class="modal-close" type="button" aria-label="Close login dialog">&times;</button>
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

    switchLogin.addEventListener('click', () => {
        const newCard = createLoginCard(opposite)
        loginCard.replaceWith(newCard)
    })

    return loginCard
}
