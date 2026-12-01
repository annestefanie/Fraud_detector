export function createAddAccount(){
    const addAccount = document.createElement('div')
    addAccount.id = "add-account"
    addAccount.setAttribute('role', 'dialog')
    addAccount.setAttribute('aria-modal', 'true')
    addAccount.setAttribute('aria-labelledby', 'account-title')

    addAccount.innerHTML = `
        <div id="account-title-container">
            <h3 id="account-title">New Account</h3>
            <p class="form-info">Enter the account details below</p>
        </div>

        <form>

            <label for="inputAccountHolder">Account Holder</label>
            <input id="inputAccountHolder" type="text" autocomplete="name" placeholder="Enter the account holder's name" required>

            <label for="inputBank">Bank</label>
            <input id="inputBank" type="text" autocomplete="organization" placeholder="Enter the bank name" required>

            <label for="selectAccountType">Account Type</label>
            <select id="selectAccountType" required>
                <option value="" selected disabled>Select an account type</option>
                <option value="checking">Checking account</option>
                <option value="savings">Savings account</option>
                <option value="payment">Payment account</option>
                <option value="business">Business account</option>
            </select>

            <label for="inputAgency">Agency</label>
            <input id="inputAgency" type="text" inputmode="numeric" autocomplete="off" placeholder="Enter the agency number" required>

            <label for="inputInitialBalance">Initial Balance</label>
            <input id="inputInitialBalance" type="number" min="0" step="0.01" inputmode="decimal" placeholder="0.00" required>
            <p class="form-info">The opening balance must be zero or greater</p>

            <div class="cancel-save-btns">
                <button id="cancel-account-btn" type="button">Cancel</button>
                <button id="save-account-btn" type="submit">Save New Account</button>
            </div>
        </form>
    `

    return addAccount
}
