export function createAddTransaction(){
    const addTransaction = document.createElement('div')
    addTransaction.id = "add-transaction"
    addTransaction.setAttribute('role', 'dialog')
    addTransaction.setAttribute('aria-modal', 'true')
    addTransaction.setAttribute('aria-labelledby', 'transaction-title')


    addTransaction.innerHTML = `
        <div id="title-container">
            <h3 id="transaction-title">New Transaction</h3>
            <p class="form-info">Enter the transaction details below</p>
        </div>
        

        <form>

            <label for="transactionAccount">Account</label>
            <select id="transactionAccount" required>
                <option value="" selected disabled>Select an account</option>
            </select>

            <fieldset id="radio-container">
                <legend>Transaction Type</legend>
                <label for="inputCreditType"><input id="inputCreditType" name="transactionType" value="credit" type="radio" required> Credit</label>
                <label for="inputDebitType"><input id="inputDebitType" name="transactionType" value="debit" type="radio"> Debit</label>
                <label for="inputTransferType"><input id="inputTransferType" name="transactionType" value="transfer" type="radio"> Transfer</label>
            </fieldset>

            <table > 
                <tr>
                    <th>
                        <label for="inputAmount">Amount</label>
                    </th>
                    <th>
                        <label for="inputDate">Date</label>
                    </th>
                </tr>
                <tr>
                    <th>
                        <input id="inputAmount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0.00" required>
                    </th>
                    <th>
                        <input id="inputDate" type="date" placeholder="Select date" required>
                    </th>
                </tr>
                
            </table>

            <label for="inputDescription">Description</label>
            <input id="inputDescription" type="text" placeholder="Transaction description" required>

            <label for="selectCategory">Category</label>
            <select id="selectCategory" required>
                <option value="" selected disabled>Select a category</option>
                <option value="income">Income</option>
                <option value="food">Food</option>
                <option value="housing">Housing</option>
                <option value="transport">Transportation</option>
                <option value="entertainment">Entertainment</option>
                <option value="shopping">Shopping</option>
                <option value="health">Health</option>
                <option value="education">Education</option>
                <option value="other">Other</option>
            </select>

            <label for="inputBeneficiary">Beneficiary or destination account</label>
            <input id="inputBeneficiary" type="text" autocomplete="off" placeholder="Enter the recipient or destination account">

            <label for="inputChannel">Transaction Channel</label>
            <select id="inputChannel" required>
                <option value="" selected disabled>Select a channel</option>
                <option>PIX</option>
                <option>TED/DOC</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
                <option>Bank Transfer</option>
                <option>Cash</option>
                <option>Other</option>
            </select>

            <div class="cancel-save-btns">
                <button id="cancel-btn" type="button">Cancel</button>
                <button id="save-btn" type="submit">Save New Transaction</button>
            </div>
            
        </form>
    
    `

    return addTransaction
}
