export function createAddAccount(){
    const addAccount = document.createElement('div')
    addAccount.id = "add-account"

    addAccount.innerHTML = `
        <div id="account-title-container">
            <h3>New Account</h3>
            <p class="form-info">Enter the account details below</p>
        </div>

        <form>
            <label for="inputAccountNumber">Account Number</label>
            <input id="inputAccountNumber" type="text" inputmode="numeric" autocomplete="off" placeholder="Enter the account number" required>
            <p class="form-info">The unique number used to identify the account</p>

            <label for="inputAccountHolder">Account Holder</label>
            <input id="inputAccountHolder" type="text" autocomplete="name" placeholder="Enter the account holder's name" required>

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
