export function createAddTransaction(){
    const addTransaction = document.createElement('div')
    addTransaction.id = "add-transaction"


    addTransaction.innerHTML = `
        <div id="title-container">
            <h3>New Transaction</h3>
            <p class="form-info">Enter the transaction details below</p>
        </div>
        

        <form>

            <label for="selectAccountType">Account</label>
            <select id="selectAccountType" required>
                <option value="" selected disabled>Select an account</option>
            </select>

            <label>Transaction Type</label>
            <div id="radio-container" >
                <input id="inputCreditType" name="transactionType" value="credit" type="radio" required>
                <p>Credit</p >
                <input id="inputDebitType" name="transactionType" value="debit" type="radio">
                <p>Debit</p >
                <input id="inputTransferType" name="transactionType" value="transfer" type="radio">
                <p>Transfer</p >
            </div>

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
                <button id="cancel-btn">Cancel</button>
                <button id="save-btn">Save New Transaction</button>
            </div>
            
        </form>
    
    `

    return addTransaction
}
