"""CA Foundation Paper 1 (Accounting) concept-check MCQs. Original; every figure computed here."""
import random, math
from fractions import Fraction
from ca_qa_gen import pick, fmt, rup, Q

P1 = "Paper 1: Accounting"
C = ["Theoretical Framework", "Accounting Process", "Bank Reconciliation Statement", "Inventories", "Depreciation and Amortisation",
     "Accounting for Special Transactions", "Final Accounts of Sole Proprietors", "Partnership Accounts", "Financial Statements of Not-for-Profit Organisations", "Company Accounts"]

D = [
(0,"The accounting concept under which a business is treated as separate from its owner is the:","Business entity concept",["Going concern concept","Money measurement concept","Matching concept"],"The owner's capital is a liability of the business."),
(0,"Assets are recorded at cost and not at realisable value because of the:","Going concern concept",["Conservatism concept","Realisation concept","Materiality concept"],"The business is expected to continue."),
(0,"Expenses of a period are set against revenues of the same period under the:","Matching concept",["Dual aspect concept","Entity concept","Money measurement concept"],"Revenue–expense matching."),
(0,"The accounting equation is:","Assets = Liabilities + Capital",["Assets = Capital − Liabilities","Capital = Assets + Liabilities","Liabilities = Assets + Capital"],"Dual aspect."),
(0,"'Anticipate no profit but provide for all possible losses' reflects:","Prudence (conservatism)",["Consistency","Materiality","Accrual"],"Prudence."),
(0,"Revenue is generally recognised when:","It is earned and realisation is reasonably certain",["Cash is received only","An order is received","The year ends"],"Realisation concept."),
(0,"The three fundamental accounting assumptions in AS 1 are:","Going concern, consistency and accrual",["Prudence, materiality and substance over form","Entity, money measurement and matching","Cost, realisation and dual aspect"],"AS 1 Disclosure of Accounting Policies."),
(0,"AS 1 lists the major considerations in selecting accounting policies as:","Prudence, substance over form and materiality",["Going concern, accrual and consistency","Matching, cost and realisation","Entity, money and period"],"Selection considerations."),
(0,"Following the same accounting method from year to year is the:","Consistency principle",["Materiality principle","Full disclosure principle","Objectivity principle"],"Allows comparison."),
(0,"An item is material if its omission or misstatement could:","Influence the economic decisions of users",["Change the cash balance","Affect only internal reports","Be detected by auditors"],"Materiality."),
(0,"Under the cash basis of accounting:","Transactions are recorded only when cash is received or paid",["Outstanding expenses are recorded","Prepaid expenses are recorded","Accrued income is recorded"],"No accruals."),
(0,"Capital expenditure is expenditure that:","Gives benefit over more than one accounting period",["Is incurred for day-to-day running","Is a loss of the business","Is always paid in cash"],"Shown in the balance sheet."),
(0,"Wages paid for installation of new machinery are:","Capital expenditure",["Revenue expenditure","Deferred revenue expenditure","A capital receipt"],"Added to the cost of the asset."),
(0,"Heavy advertising whose benefit will last for some years is usually treated as:","Deferred revenue expenditure",["Capital receipt","Revenue receipt","Fixed asset"],"Written off over the benefit period."),
(0,"Sale proceeds of an old machine are a:","Capital receipt",["Revenue receipt","Revenue expenditure","Capital expenditure"],"Non-recurring receipt from a fixed asset."),
(0,"Accounting Standards in India for non-company entities are issued by:","ICAI",["SEBI","RBI","CBDT"],"ICAI's Accounting Standards Board formulates them."),
(1,"The book of original entry is the:","Journal",["Ledger","Trial balance","Balance sheet"],"Transactions are first recorded here."),
(1,"Under the modern (accounting equation) approach, an increase in an expense is:","Debited",["Credited","Not recorded","Shown as a liability"],"Expenses reduce capital."),
(1,"Under the traditional approach, 'Debit what comes in, credit what goes out' applies to:","Real accounts",["Personal accounts","Nominal accounts","Capital accounts"],"Golden rules."),
(1,"'Debit all expenses and losses, credit all incomes and gains' applies to:","Nominal accounts",["Real accounts","Personal accounts","Representative personal accounts"],"Golden rules."),
(1,"Outstanding salary account is a:","Representative personal account",["Nominal account","Real account","Natural personal account"],"It represents the persons to whom salary is due."),
(1,"Goods withdrawn by the proprietor for personal use are debited to:","Drawings account",["Purchases account","Sales account","Capital account directly as income"],"Drawings A/c Dr. To Purchases A/c."),
(1,"Goods distributed as free samples are credited to:","Purchases account",["Sales account","Advertisement account","Stock account"],"Advertisement A/c Dr. To Purchases A/c."),
(1,"A trial balance is prepared to check the:","Arithmetical accuracy of ledger accounts",["Profit of the business","Financial position","Cash balance only"],"Equality of debits and credits."),
(1,"An error that does NOT affect the agreement of the trial balance is an:","Error of principle",["Error of casting a ledger account","Posting to the wrong side","Omission to post one side"],"Errors of principle, complete omission and compensating errors are not revealed."),
(1,"When the trial balance does not agree, the difference is temporarily put in:","Suspense account",["Capital account","Drawings account","Profit and loss account"],"Pending rectification."),
(1,"Purchase of furniture on credit is recorded in the:","Journal proper",["Purchases book","Cash book","Sales book"],"Purchases book records only credit purchases of goods."),
(1,"A cash book with cash, bank and discount columns is a:","Three-column cash book",["Simple cash book","Petty cash book","Two-column cash book with bank"],"Records cash, bank and cash discount."),
(1,"Trade discount is:","Not recorded in the books of account",["Recorded as an expense","Recorded as an income","Shown in the cash book"],"Goods are recorded at net price."),
(1,"A contra entry appears in the:","Cash book",["Sales book","Purchases book","Journal proper only"],"Cash deposited into or withdrawn from bank."),
(1,"Under the imprest system, the petty cashier is reimbursed:","The amount spent during the period",["A fixed amount regardless of spending","Only at year end","Double the float"],"Restores the imprest."),
(1,"The balance of a debtor's account is shown in the balance sheet as:","An asset",["A liability","An income","An expense"],"Trade receivables."),
(2,"A Bank Reconciliation Statement is prepared by the:","Account holder (business)",["Bank","Auditor","Registrar of Companies"],"To reconcile cash book and pass book balances."),
(2,"Cheques issued but not yet presented for payment cause the pass book balance to be:","Higher than the cash book balance",["Lower than the cash book balance","Equal to the cash book balance","Overdrawn always"],"Cash book already reduced; bank not yet."),
(2,"Cheques deposited but not yet credited by the bank cause the pass book balance to be:","Lower than the cash book balance",["Higher than the cash book balance","Equal","Unaffected"],"Cash book already increased."),
(2,"Bank charges debited in the pass book only make the pass book balance:","Lower than the cash book balance",["Higher than the cash book balance","Equal","Unaffected"],"Not yet in the cash book."),
(2,"Interest credited by the bank, not yet entered in the cash book, makes the pass book balance:","Higher",["Lower","Equal","Overdrawn"],"Bank has increased the balance."),
(2,"A debit balance in the pass book indicates:","A bank overdraft",["A favourable balance","Cash in hand","Deposits not credited"],"Customer owes the bank."),
(2,"A credit balance in the cash book's bank column indicates:","A bank overdraft",["A favourable balance","Cash at bank","Interest income"],"Business owes the bank."),
(3,"Inventories are valued, as per AS 2, at:","Lower of cost and net realisable value",["Cost only","Market price only","Higher of cost and NRV"],"AS 2 Valuation of Inventories."),
(3,"Under AS 2, which cost formula is NOT permitted?","LIFO",["FIFO","Weighted average cost","Specific identification"],"LIFO is not allowed."),
(3,"Net realisable value is:","Estimated selling price less estimated costs of completion and costs to sell",["Replacement cost","Cost plus profit","Book value"],"AS 2 definition."),
(3,"Abnormal wastage of materials is:","Excluded from the cost of inventories",["Added to inventory cost","Ignored completely","Treated as capital expenditure"],"Recognised as an expense."),
(3,"Under the periodic inventory system, stock is determined by:","A physical count at the end of the period",["Continuous recording after every transaction","Bank statements","Sales invoices only"],"Perpetual system keeps running records."),
(3,"Selling costs are:","Excluded from the cost of inventories",["Included in the cost of inventories","Part of conversion cost","Part of purchase cost"],"AS 2 exclusions."),
(3,"Specific identification of cost is appropriate for:","Items not ordinarily interchangeable",["Large numbers of identical items","All inventories","Only raw materials"],"E.g., special-order goods."),
(4,"Depreciation is charged because of:","Wear and tear, passage of time and obsolescence",["Rise in market value","Inflation only","Increase in sales"],"Allocation of depreciable amount."),
(4,"Under the straight line method, the depreciation charge each year is:","The same",["Decreasing","Increasing","Zero in the last year"],"Fixed amount each year."),
(4,"Under the written down value method, the depreciation charge each year:","Decreases",["Remains constant","Increases","Becomes zero in year two"],"Fixed rate on reducing balance."),
(4,"Land is generally:","Not depreciated",["Depreciated at 10%","Depreciated by WDV only","Amortised over 5 years"],"Unlimited useful life."),
(4,"Under the WDV method, the asset's book value:","Never becomes zero",["Becomes zero at the end of useful life","Becomes negative","Remains constant"],"Rate is applied to a reducing balance."),
(4,"A provision for depreciation account has a:","Credit balance",["Debit balance","Zero balance always","Balance shown as an asset"],"Accumulated depreciation."),
(4,"Amortisation refers to writing off the cost of:","Intangible assets",["Land","Inventory","Debtors"],"E.g., patents."),
(4,"Depletion is used for:","Wasting assets such as mines",["Machinery","Buildings","Goodwill"],"Based on extraction."),
(4,"A change in the method of depreciation is treated as a change in:","Accounting estimate",["Accounting policy","Prior period item","Extraordinary item"],"AS 10 (Revised): method change is a change in estimate."),
(5,"In a consignment, the consignor is the:","Principal who sends goods",["Agent who sells goods","Customer","Banker"],"The consignee is the agent."),
(5,"Del credere commission is paid to the consignee for:","Bearing the risk of bad debts",["Selling above invoice price","Storing goods","Transporting goods"],"Guaranteeing collection."),
(5,"An account sale is sent by the:","Consignee to the consignor",["Consignor to the consignee","Customer to the consignee","Bank to the consignor"],"Statement of sales and expenses."),
(5,"Normal loss in consignment is:","Absorbed in the cost of remaining goods",["Charged to profit and loss separately","Recovered from the consignee","Ignored"],"Abnormal loss is written off separately."),
(5,"Goods sent on sale or return basis are treated as sales only when:","The customer approves or the return period expires",["They are dispatched","An order is placed","Payment is made in advance"],"Until then they are stock."),
(5,"A bill of exchange is drawn by the:","Creditor",["Debtor","Bank","Payee always"],"The drawer is the creditor."),
(5,"An accommodation bill is drawn:","Without consideration, to help a party raise funds",["For goods sold","For services rendered","By the bank"],"Financial accommodation."),
(5,"When a bill is dishonoured, the drawee's account is:","Debited with the bill amount and noting charges",["Credited","Not affected","Closed"],"Liability revives."),
(5,"In average due date calculations, the base date is usually:","The earliest due date",["The latest due date","The date of the largest payment only","The year end"],"Simplifies calculations."),
(5,"In an account current, interest is calculated using:","Products of amounts and days",["Only the closing balance","Average balance of the year","The opening balance only"],"Product method."),
(5,"Under the 'goods sent on approval' method with frequent transactions, a separate:","Sale or return journal is maintained",["Partnership deed is made","Consignment account is opened","Bill book is kept"],"Memorandum record."),
(6,"Gross profit is the balance of the:","Trading account",["Profit and loss account","Balance sheet","Capital account"],"Sales less cost of goods sold."),
(6,"Carriage inwards is shown in the:","Trading account",["Profit and loss account","Balance sheet","Capital account"],"Direct expense."),
(6,"Carriage outwards is shown in the:","Profit and loss account",["Trading account","Balance sheet","Cash flow only"],"Selling expense."),
(6,"Prepaid insurance is shown in the balance sheet as:","A current asset",["A current liability","Capital","An income"],"Benefit yet to be received."),
(6,"Outstanding rent is shown in the balance sheet as:","A current liability",["A current asset","Capital","A fixed asset"],"Expense due but unpaid."),
(6,"Closing stock, when not in the trial balance, is shown in:","Both the trading account (credit) and the balance sheet (asset)",["Only the trading account","Only the balance sheet","Only the profit and loss account"],"Adjustment entry."),
(6,"If closing stock appears in the trial balance, it is shown:","Only in the balance sheet",["Only in the trading account","In both trading account and balance sheet","Nowhere"],"Already adjusted in purchases."),
(6,"Provision for doubtful debts is created on:","Debtors remaining after writing off bad debts",["Total sales","Creditors","Cash sales"],"Good debtors only."),
(6,"Manager's commission on net profit after charging such commission at 10% is:","Net profit before commission × 10/110",["Net profit × 10/100","Net profit × 10/90","Gross profit × 10%"],"Commission = 1/11 of profit before it."),
(7,"In the absence of a partnership deed, profits are shared:","Equally",["In capital ratio","In the ratio of drawings","As decided by the senior partner"],"Section 13(b), Indian Partnership Act."),
(7,"In the absence of a deed, interest on a partner's loan is allowed at:","6% per annum",["8% per annum","12% per annum","No interest"],"Section 13(d)."),
(7,"In the absence of a deed, interest on capital is:","Not allowed",["Allowed at 6%","Allowed at 12%","Allowed at bank rate"],"Section 13."),
(7,"Under the fixed capital method, interest on capital is credited to:","Current account",["Capital account","Profit and loss account","Loan account"],"Capital stays fixed."),
(7,"The ratio in which continuing partners acquire the share of a retiring partner is the:","Gaining ratio",["Sacrificing ratio","New ratio","Old ratio"],"New share − old share."),
(7,"On admission, the sacrificing ratio is:","Old share − new share",["New share − old share","Old share + new share","Capital ratio"],"Old partners give up share."),
(7,"Goodwill brought in cash by a new partner is shared by old partners in the:","Sacrificing ratio",["Gaining ratio","New ratio","Capital ratio"],"Compensation for sacrifice."),
(7,"On revaluation, an increase in the value of assets is:","Credited to revaluation account",["Debited to revaluation account","Credited to capital directly always","Debited to goodwill"],"Gain."),
(7,"Under the average profit method, goodwill =","Average profit × number of years' purchase",["Total profit × years","Capital employed × rate","Super profit ÷ years"],"Standard method."),
(7,"Super profit is:","Average profit − normal profit",["Normal profit − average profit","Total profit of all years","Capital × rate"],"Profit above normal return."),
(7,"Under capitalisation of average profits, goodwill =","Capitalised value of average profit − net assets (capital employed)",["Average profit × years","Super profit × years","Net assets − average profit"],"Capitalisation method."),
(7,"A deceased partner's share of profit up to the date of death is credited to his:","Capital account (executors)",["Revaluation account","Realisation account","Current liabilities"],"Paid to legal representatives."),
(7,"On dissolution, assets are transferred to the:","Realisation account",["Revaluation account","Capital account","Profit and loss appropriation account"],"Closed by realisation."),
(7,"Loss on realisation is borne by partners in their:","Profit-sharing ratio",["Capital ratio","Equal ratio always","Drawings ratio"],"Normal sharing."),
(7,"In the absence of a deed, interest on drawings is:","Not charged",["Charged at 6%","Charged at 12%","Charged at bank rate"],"Section 13."),
(8,"A Receipts and Payments Account is a:","Summary of cash and bank transactions",["Statement of income and expenditure","Balance sheet","Trading account"],"Real account."),
(8,"An Income and Expenditure Account follows the:","Accrual basis",["Cash basis","Single entry","Hybrid basis only"],"Nominal account like P&L."),
(8,"The excess of income over expenditure is called:","Surplus",["Profit","Gross profit","Capital fund"],"Non-profit term."),
(8,"Life membership fees are usually:","Capitalised (added to capital fund)",["Treated as revenue income","Ignored","Shown as an expense"],"Non-recurring."),
(8,"Legacies received by a club are generally:","Capital receipts",["Revenue receipts","Expenses","Liabilities to members"],"Added to capital fund."),
(8,"The capital of a not-for-profit organisation is called the:","Capital fund (accumulated fund)",["Share capital","Partners' capital","Reserve capital"],"Excess of assets over liabilities."),
(8,"Subscriptions received in advance are shown as:","A liability in the balance sheet",["Income of the current year","An asset","Expense"],"Belong to next year."),
(8,"Specific donations (for a building) are:","Capitalised and shown on the liabilities side",["Shown as income","Shown as expenses","Ignored"],"Earmarked for a purpose."),
(8,"A Receipts and Payments Account begins with:","Opening cash and bank balances",["Capital fund","Surplus of last year","Outstanding subscriptions"],"Cash summary."),
(9,"The minimum subscription required for an issue of shares (per SEBI rules) is:","90% of the issue",["50% of the issue","75% of the issue","100% of the issue"],"Otherwise the money must be refunded."),
(9,"Securities premium can be used to:","Issue fully paid bonus shares",["Pay dividend","Pay salaries","Buy inventory"],"Section 52, Companies Act 2013."),
(9,"Calls in arrears are shown:","Deducted from called-up capital",["As an asset","As income","Added to share capital"],"Unpaid calls."),
(9,"On forfeiture, share capital account is debited with:","Called-up amount of forfeited shares",["Paid-up amount only","Nominal value always","Premium received"],"Shares are cancelled."),
(9,"The balance of share forfeiture account after re-issue is transferred to:","Capital reserve",["General reserve","Securities premium","Profit and loss"],"Capital profit."),
(9,"Maximum discount allowed on re-issue of forfeited shares is:","Amount forfeited on those shares",["10% of face value","Unlimited","Securities premium"],"Discount cannot exceed forfeited amount."),
(9,"Debentures are:","Acknowledgement of debt by a company",["Ownership capital","Reserves","Dividends"],"Creditors' instruments."),
(9,"Interest on debentures is:","A charge against profit, payable even in loss",["An appropriation of profit","Payable only from profit","Never paid"],"Contractual."),
(9,"Equity shareholders are:","Owners entitled to residual profits",["Creditors of the company","Entitled to fixed dividend","Debenture holders"],"Ordinary shares."),
(9,"Preference shareholders have priority over equity shareholders in:","Dividend and repayment of capital",["Voting on all matters","Bonus shares only","Management"],"Preferential rights."),
(9,"Oversubscription means:","Applications received exceed shares offered",["Fewer applications than offered","Shares issued at premium","Shares issued at par"],"Pro-rata allotment may follow."),
]

TS = {
0: (["Going concern is a fundamental accounting assumption.","Capital expenditure benefits more than one period.","Trade discount is not recorded in the books.","Consistency allows comparison across years.","Accrual basis records income when earned."],
    ["Revenue expenditure is shown in the balance sheet.","Prudence allows anticipating profits.","LIFO is permitted under AS 2.","Business entity concept treats owner and business as one.","Sale of an old machine is a revenue receipt."]),
1: (["A trial balance checks arithmetical accuracy.","Errors of principle do not affect the trial balance agreement.","The journal is a book of original entry.","Credit purchase of goods is recorded in the purchases book.","A contra entry affects both cash and bank columns."],
    ["Credit purchase of furniture is recorded in the purchases book.","An agreed trial balance proves the accounts are free from errors.","Trade discount is shown in the cash book.","Nominal accounts relate to persons.","Drawings increase capital."]),
2: (["Unpresented cheques make the pass book balance higher.","Bank charges not entered in the cash book make the pass book balance lower.","A debit balance in the pass book is an overdraft.","The BRS is prepared by the account holder."],
    ["The BRS is prepared by the bank.","Uncleared cheques make the pass book balance higher.","A credit balance in the pass book is an overdraft.","Interest credited by the bank lowers the pass book balance."]),
3: (["Inventories are valued at lower of cost and NRV.","Selling costs are excluded from inventory cost.","FIFO is an acceptable cost formula.","Abnormal wastage is expensed."],
    ["Inventories are valued at higher of cost and NRV.","LIFO is required by AS 2.","Selling costs are part of inventory cost.","Abnormal wastage is added to inventory cost."]),
4: (["Land is not depreciated.","SLM gives equal yearly depreciation.","WDV book value never reaches zero.","A change in depreciation method is a change in estimate."],
    ["WDV gives equal yearly depreciation.","Land is depreciated at 10%.","Depreciation is a source of cash inflow.","Provision for depreciation has a debit balance."]),
5: (["The consignee sends an account sale.","Del credere commission covers bad-debt risk.","Normal loss is absorbed in the remaining goods' value.","A bill of exchange is drawn by the creditor."],
    ["The consignor is an agent.","Abnormal loss is absorbed in the remaining stock value.","A bill of exchange is drawn by the debtor.","Goods on sale or return are sales when dispatched."]),
6: (["Carriage inwards is a direct expense.","Outstanding expenses are current liabilities.","Prepaid expenses are current assets.","Gross profit is the trading account balance."],
    ["Carriage outwards is shown in the trading account.","Prepaid expenses are current liabilities.","Closing stock in the trial balance goes to the trading account.","Net profit is the trading account balance."]),
7: (["Without a deed, profits are shared equally.","Without a deed, a partner's loan earns 6% interest.","Gaining ratio = new share − old share.","Loss on realisation is borne in profit-sharing ratio."],
    ["Without a deed, interest on capital is 6%.","Sacrificing ratio = new share − old share.","Without a deed, profits are shared in capital ratio.","Revaluation gain is debited to revaluation account."]),
8: (["Receipts and Payments Account is a real account.","Life membership fees are usually capitalised.","Subscriptions received in advance are a liability.","Income and Expenditure Account follows accrual basis."],
    ["Income and Expenditure Account follows cash basis.","Receipts and Payments Account shows surplus or deficit.","Legacies are always revenue income.","Specific donations are shown as income."]),
9: (["Securities premium can be used for fully paid bonus shares.","Calls in arrears are deducted from called-up capital.","Debenture interest is a charge against profit.","Balance of forfeiture after re-issue goes to capital reserve."],
    ["Securities premium can be used to pay dividends.","Debenture holders are owners of the company.","Equity shareholders get a fixed dividend.","Forfeiture balance after re-issue goes to general reserve."]),
}

def stmt_multi(r, ci):
    import itertools
    T, F = TS[ci]
    k = r.choice([2, 3]); ts = r.sample(T, k); fs = r.sample(F, 4 - k); allst = ts + fs; r.shuffle(allst)
    lab = "ABCD"; good = [lab[i] for i, s in enumerate(allst) if s in ts]
    corr = (", ".join(good[:-1]) + " and " + good[-1]) + " only"
    cands = [(", ".join(c[:-1]) + " and " + c[-1]) + " only" for n in (2, 3) for c in itertools.combinations(lab, n)]
    cands = [c for c in cands if c != corr]; r.shuffle(cands)
    body = "\n".join(f"{lab[i]}. {s}" for i, s in enumerate(allst))
    return Q(C[ci], P1, "Consider the following statements:\n" + body + "\nWhich of these are correct?", pick(r, corr, cands[:3]), "Correct statements: " + "; ".join(ts), "adv")

def stmt(r, ci):
    T, F = TS[ci]
    if r.random() < 0.5:
        return Q(C[ci], P1, "Which of the following statements is correct?", pick(r, r.choice(T), r.sample(F, 3)), "The other statements are incorrect.")
    f = r.choice(F)
    return Q(C[ci], P1, "Which of the following statements is NOT correct?", pick(r, f, r.sample(T, 3)), f"Incorrect: {f}")

# --------- numerical ----------
def n_equation(r):
    a = r.randint(20, 90) * 1000; l = r.randint(5, 15) * 1000 + r.randint(0, 9) * 100
    kind = r.choice(["cap", "asset"])
    if kind == "cap":
        return Q(C[0], P1, f"Total assets of a business are ₹{a:,} and outside liabilities are ₹{l:,}. Capital is:", pick(r, rup(a - l), [rup(a + l), rup(l), rup(a)]), f"Capital = Assets − Liabilities = ₹{a-l:,}.", "easy")
    cap = a - l
    return Q(C[0], P1, f"Capital is ₹{cap:,} and liabilities are ₹{l:,}. Total assets are:", pick(r, rup(a), [rup(cap - l), rup(cap), rup(l)]), f"Assets = Capital + Liabilities = ₹{a:,}.", "easy")

def n_slm(r):
    cost = r.randint(5, 60) * 10000; sv = cost // 10 * r.choice([0, 1]); life = r.choice([4, 5, 8, 10])
    d = (cost - sv) / life
    return Q(C[4], P1, f"A machine costs ₹{cost:,}, has a scrap value of ₹{sv:,} and a useful life of {life} years. Annual depreciation by SLM is:", pick(r, rup(d), [rup(cost / life), rup((cost + sv) / life), rup(d * 2)]), f"(Cost − Scrap)/Life = ({cost:,} − {sv:,})/{life} = ₹{fmt(d)}.", "easy")

def n_wdv(r):
    cost = r.randint(5, 50) * 10000; rate = r.choice([10, 15, 20, 25]); yrs = r.choice([2, 3])
    bv = cost * (1 - rate / 100) ** yrs; dep3 = cost * (1 - rate / 100) ** (yrs - 1) * rate / 100
    kind = r.choice(["bv", "dep"])
    if kind == "bv":
        return Q(C[4], P1, f"An asset costing ₹{cost:,} is depreciated at {rate}% p.a. on the WDV method. Its book value at the end of year {yrs} is:", pick(r, rup(bv), [rup(cost * (1 - rate * yrs / 100)), rup(cost - dep3), rup(bv * (1 - rate / 100))]), f"{cost:,} × (1 − {rate/100})^{yrs} = ₹{fmt(bv)}.")
    return Q(C[4], P1, f"An asset costing ₹{cost:,} is depreciated at {rate}% p.a. on the WDV method. Depreciation for year {yrs} is:", pick(r, rup(dep3), [rup(cost * rate / 100), rup(dep3 * (1 - rate / 100)), rup(bv * rate / 100)]), f"Opening WDV of year {yrs} = ₹{fmt(cost*(1-rate/100)**(yrs-1))}; × {rate}% = ₹{fmt(dep3)}.")

def n_sale_asset(r):
    cost = r.randint(4, 20) * 10000; rate = r.choice([10, 20]); yrs = r.choice([2, 3]); bv = cost * (1 - rate * yrs / 100); sp = int(bv) + r.choice([-1, 1]) * r.randint(1, 9) * 1000
    pl = sp - bv
    return Q(C[4], P1, f"A machine bought for ₹{cost:,} is depreciated at {rate}% p.a. by SLM (no scrap value). After {yrs} full years it is sold for ₹{sp:,}. The {'profit' if pl>0 else 'loss'} on sale is:", pick(r, rup(abs(pl)), [rup(abs(sp - cost)), rup(abs(pl) + cost * rate / 100), rup(abs(sp - cost * (1 - rate / 100) ** yrs))]), f"Book value = {cost:,} − {yrs}×{fmt(cost*rate/100)} = ₹{fmt(bv)}; {sp:,} − {fmt(bv)} = ₹{fmt(pl)}.")

def n_brs(r):
    cb = r.randint(10, 60) * 1000; unp = r.randint(1, 9) * 1000; unc = r.randint(1, 9) * 500; ch = r.randint(1, 9) * 50; intr = r.randint(1, 9) * 100
    pb = cb + unp - unc - ch + intr
    return Q(C[2], P1, f"Cash book shows a debit balance of ₹{cb:,}. Cheques issued but not presented ₹{unp:,}; cheques deposited but not credited ₹{unc:,}; bank charges not entered in cash book ₹{ch}; interest credited by bank not entered ₹{intr}. Balance as per pass book is:",
             pick(r, rup(pb), [rup(cb - unp + unc + ch - intr), rup(cb + unp + unc), rup(cb + unp - unc)]), f"{cb:,} + {unp:,} − {unc:,} − {ch} + {intr} = ₹{pb:,}.", "adv")

def n_fifo(r):
    q1, p1 = r.randint(10, 50) * 10, r.randint(10, 20); q2, p2 = r.randint(10, 50) * 10, p1 + r.randint(1, 5); issue = r.randint(q1 // 10 + 1, (q1 + q2) // 10 - 1) * 10
    rem = q1 + q2 - issue
    fifo = rem * p2 if rem <= q2 else (rem - q2) * p1 + q2 * p2
    wavg = rem * (q1 * p1 + q2 * p2) / (q1 + q2)
    kind = r.choice(["fifo", "wavg"])
    v = fifo if kind == "fifo" else wavg
    name = "FIFO" if kind == "fifo" else "weighted average (periodic)"
    return Q(C[3], P1, f"Opening stock {q1} units at ₹{p1}; purchases {q2} units at ₹{p2}; {issue} units issued. Value of closing stock under {name} is:", pick(r, rup(v), [rup(wavg if kind == 'fifo' else fifo), rup(rem * p1), rup(rem * p2 + 10)]), f"{rem} units remain. {name}: ₹{fmt(v)}.")

def n_nrv(r):
    cost = r.randint(20, 90) * 100; nrv = cost + r.choice([-1, 1]) * r.randint(5, 20) * 100
    return Q(C[3], P1, f"Cost of closing inventory is ₹{cost:,} and its net realisable value is ₹{nrv:,}. As per AS 2, it is valued at:", pick(r, rup(min(cost, nrv)), [rup(max(cost, nrv)), rup((cost + nrv) / 2), rup(abs(cost - nrv))]), "Lower of cost and NRV.", "easy")

def n_gp(r):
    os_, pur, cs = r.randint(10, 50) * 1000, r.randint(100, 300) * 1000, r.randint(10, 60) * 1000; dexp = r.randint(5, 30) * 1000
    cogs = os_ + pur + dexp - cs; sales = cogs + r.randint(20, 120) * 1000
    return Q(C[6], P1, f"Opening stock ₹{os_:,}; purchases ₹{pur:,}; direct expenses ₹{dexp:,}; closing stock ₹{cs:,}; sales ₹{sales:,}. Gross profit is:", pick(r, rup(sales - cogs), [rup(sales - os_ - pur + cs), rup(sales - cogs - dexp), rup(sales - pur)]), f"COGS = {os_:,} + {pur:,} + {dexp:,} − {cs:,} = ₹{cogs:,}; GP = ₹{sales-cogs:,}.")

def n_gp_rate(r):
    cogs = r.randint(20, 90) * 1000; kind = r.choice([(25, "cost"), (20, "sales"), (Fraction(100, 3), "cost"), (50, "cost")])
    pct, base = kind
    if base == "cost": sales = cogs * (1 + Fraction(pct) / 100)
    else: sales = Fraction(cogs) / (1 - Fraction(pct) / 100)
    gp = sales - cogs
    return Q(C[6], P1, f"Cost of goods sold is ₹{cogs:,} and goods are sold at a gross profit of {fmt(float(pct))}% on {base}. Sales are:", pick(r, rup(float(sales)), [rup(float(cogs * (1 + Fraction(pct) / 100))) if base == "sales" else rup(float(Fraction(cogs) / (1 - Fraction(pct) / 100))), rup(float(cogs + gp * 2)), rup(float(cogs))]), f"Sales = ₹{fmt(float(sales))}; GP = ₹{fmt(float(gp))}.")

def n_comm(r):
    np_ = r.randint(10, 99) * 1100
    kind = r.choice(["after", "before"])
    if kind == "after": v = np_ * 10 / 110; ex = "Commission after charging itself = profit × 10/110."
    else: v = np_ * 10 / 100; ex = "Commission before charging = profit × 10/100."
    return Q(C[6], P1, f"Net profit before charging manager's commission is ₹{np_:,}. The manager gets 10% commission on net profit {'after' if kind=='after' else 'before'} charging such commission. Commission is:", pick(r, rup(v), [rup(np_ * 10 / 100) if kind == "after" else rup(np_ * 10 / 110), rup(np_ * 10 / 90), rup(v + 100)]), ex)

def n_pdd(r):
    deb = r.randint(30, 99) * 1000; bd = r.randint(1, 9) * 500; rate = r.choice([2, 5, 10]); old = r.randint(1, 5) * 500
    newp = (deb - bd) * rate / 100; charge = bd + newp - old
    return Q(C[6], P1, f"Debtors ₹{deb:,}; further bad debts ₹{bd:,}; provision for doubtful debts to be kept at {rate}% of debtors; existing provision ₹{old:,}. The amount charged to profit and loss for bad debts and provision is:", pick(r, rup(charge), [rup(bd + deb * rate / 100 - old), rup(newp), rup(bd + newp + old)]), f"New provision = {rate}% × {deb-bd:,} = ₹{fmt(newp)}; charge = {bd:,} + {fmt(newp)} − {old:,} = ₹{fmt(charge)}.", "adv")

def n_ratio(r):
    a, b = r.sample([1, 2, 3, 4, 5], 2); s = Fraction(1, r.choice([4, 5, 6]))
    na, nb = Fraction(a, a + b) * (1 - s), Fraction(b, a + b) * (1 - s)
    from math import lcm
    L = lcm(na.denominator, nb.denominator, s.denominator)
    ra, rb, rc = int(na * L), int(nb * L), int(s * L); g = math.gcd(math.gcd(ra, rb), rc); ans = f"{ra//g} : {rb//g} : {rc//g}"
    return Q(C[7], P1, f"A and B share profits {a} : {b}. C is admitted for a {fmt(s)} share, taken from A and B in their profit ratio. The new ratio of A, B and C is:", pick(r, ans, [f"{a} : {b} : 1", f"{rb//g} : {ra//g} : {rc//g}", f"{ra//g+1} : {rb//g} : {rc//g}"]), f"A = {a}/{a+b} × (1 − {fmt(s)}), B similarly → {ans}.", "adv")

def n_goodwill(r):
    profits = [r.randint(20, 80) * 1000 for _ in range(r.choice([3, 4, 5]))]; yp = r.choice([2, 3, 4]); avg = sum(profits) / len(profits)
    return Q(C[7], P1, f"Profits of the last {len(profits)} years are ₹{', ₹'.join(f'{p:,}' for p in profits)}. Goodwill at {yp} years' purchase of average profit is:", pick(r, rup(avg * yp), [rup(sum(profits) * yp), rup(avg), rup(sum(profits))]), f"Average = ₹{fmt(avg)}; × {yp} = ₹{fmt(avg*yp)}.")

def n_superprofit(r):
    cap = r.randint(10, 50) * 10000; nr = r.choice([10, 12, 15]); avg = cap * nr / 100 + r.randint(5, 30) * 1000; yp = r.choice([2, 3])
    sp = avg - cap * nr / 100
    return Q(C[7], P1, f"Capital employed ₹{cap:,}; normal rate of return {nr}%; average profit ₹{fmt(avg)}. Goodwill at {yp} years' purchase of super profit is:", pick(r, rup(sp * yp), [rup(avg * yp), rup(sp), rup(cap * nr / 100 * yp)]), f"Normal profit = ₹{fmt(cap*nr/100)}; super profit = ₹{fmt(sp)}; × {yp} = ₹{fmt(sp*yp)}.")

def n_ioc(r):
    cap = r.randint(5, 30) * 10000; rate = r.choice([5, 6, 8, 10]); months = r.choice([12, 6, 9, 3])
    v = cap * rate / 100 * months / 12
    w = [rup(cap * rate / 100 * (12 - months) / 12) if months != 12 else rup(v / 2), rup(v * 2), rup(v + cap / 100)]
    return Q(C[7], P1, f"A partner's capital of ₹{cap:,} was used in the business for {months} months of the year. Interest on capital at {rate}% p.a. is:", pick(r, rup(v), w), f"{cap:,} × {rate}% × {months}/12 = ₹{fmt(v)}.", "easy")

def n_iod(r):
    d = r.randint(1, 5) * 1000; rate = r.choice([6, 10, 12])
    v = d * 12 * rate / 100 * 6.5 / 12
    return Q(C[7], P1, f"A partner withdrew ₹{d:,} at the beginning of every month for a year. Interest on drawings at {rate}% p.a. is:", pick(r, rup(v), [rup(d * 12 * rate / 100 * 6 / 12), rup(d * 12 * rate / 100 * 5.5 / 12), rup(d * 12 * rate / 100)]), f"Average period = 6.5 months; {d*12:,} × {rate}% × 6.5/12 = ₹{fmt(v)}.", "adv")

def n_npo_sub(r):
    rec = r.randint(50, 150) * 1000; oo = r.randint(1, 9) * 1000; co = r.randint(1, 9) * 1000; adv_o = r.randint(1, 5) * 500; adv_c = r.randint(1, 5) * 500
    inc = rec - oo + co + adv_o - adv_c
    return Q(C[8], P1, f"Subscriptions received during the year ₹{rec:,}; outstanding at start ₹{oo:,}; outstanding at end ₹{co:,}; received in advance at start ₹{adv_o:,}; received in advance at end ₹{adv_c:,}. Subscription income for the year is:", pick(r, rup(inc), [rup(rec + oo - co), rup(rec - oo + co - adv_o + adv_c), rup(rec)]), f"{rec:,} − {oo:,} + {co:,} + {adv_o:,} − {adv_c:,} = ₹{inc:,}.", "adv")

def n_capfund(r):
    a = r.randint(50, 200) * 1000; l = r.randint(5, 40) * 1000
    return Q(C[8], P1, f"At the beginning of the year a club has assets of ₹{a:,} and liabilities of ₹{l:,}. Its opening capital fund is:", pick(r, rup(a - l), [rup(a + l), rup(a), rup(l)]), "Capital fund = Assets − Liabilities.", "easy")

def n_shares(r):
    n = r.randint(1, 10) * 10000; prem = r.choice([2, 5]); app, allot = r.choice([(3, 4), (4, 3), (2, 5)]); first = 10 - app - allot
    kind = r.choice(["prem", "allot", "cap"])
    if kind == "prem":
        return Q(C[9], P1, f"A company issues {n:,} equity shares of ₹10 each at a premium of ₹{prem}. The amount credited to securities premium is:", pick(r, rup(n * prem), [rup(n * (10 + prem)), rup(n * 10), rup(n * prem / 2)]), f"{n:,} × ₹{prem} = ₹{n*prem:,}.", "easy")
    if kind == "allot":
        return Q(C[9], P1, f"A company issues {n:,} equity shares of ₹10 each at par, payable ₹{app} on application, ₹{allot} on allotment and ₹{first} on first and final call. The amount due on allotment is:", pick(r, rup(n * allot), [rup(n * app), rup(n * first), rup(n * 10)]), f"{n:,} × ₹{allot} = ₹{n*allot:,}.", "easy")
    k = n // 10
    return Q(C[9], P1, f"{n:,} shares of ₹10 each are fully called up. All money is received except the final call of ₹{first} per share on {k:,} shares. Paid-up capital is:", pick(r, rup(n * 10 - k * first), [rup(n * 10), rup(n * 10 - n * first), rup(k * first)]), f"Called-up ₹{n*10:,} − calls in arrears ₹{k*first:,} = ₹{n*10-k*first:,}.")

def n_forfeit(r):
    n = r.randint(1, 9) * 100; paid = r.choice([3, 5, 6, 7]); reissue = r.choice([6, 7, 8, 9])
    disc = 10 - reissue
    if disc > paid: reissue = 10 - paid; disc = paid
    cr = n * (paid - disc)
    return Q(C[9], P1, f"{n} shares of ₹10 each, on which ₹{paid} per share was paid, are forfeited and all re-issued at ₹{reissue} per share fully paid. The amount transferred to capital reserve is:", pick(r, rup(cr), [rup(n * paid), rup(n * disc), rup(n * reissue)]), f"Forfeited {n}×{paid} = ₹{n*paid:,}; discount on re-issue {n}×{disc} = ₹{n*disc:,}; capital reserve = ₹{cr:,}.", "adv")

def n_deb_int(r):
    f = r.randint(1, 20) * 10000; rate = r.choice([8, 9, 10, 12])
    return Q(C[9], P1, f"A company has ₹{f:,} of {rate}% debentures. Annual debenture interest is:", pick(r, rup(f * rate / 100), [rup(f * rate / 200), rup(f * (rate + 2) / 100), rup(f / rate)]), f"{f:,} × {rate}% = ₹{fmt(f*rate/100)}.", "easy")

def n_bill_due(r):
    import datetime, calendar
    d = datetime.date(2026, r.randint(1, 9), r.randint(1, 25)); m = r.choice([1, 2, 3])
    mm = d.month + m; y = d.year + (mm - 1) // 12; mm = (mm - 1) % 12 + 1
    day = min(d.day, calendar.monthrange(y, mm)[1]); nominal = datetime.date(y, mm, day); due = nominal + datetime.timedelta(days=3)
    s = lambda x: f"{x.day} {x.strftime('%B %Y')}"
    return Q(C[5], P1, f"A bill of exchange dated {s(d)} is drawn payable {m} month{'s' if m>1 else ''} after date. Allowing 3 days of grace, its due date is:", pick(r, s(due), [s(nominal), s(due + datetime.timedelta(days=1)), s(nominal - datetime.timedelta(days=3))]), f"{m} month(s) after {s(d)} is {s(nominal)}; adding 3 days of grace gives {s(due)} (assuming it is not a public holiday).")

def n_consign(r):
    units = r.randint(5, 20) * 10; cost = r.randint(10, 50) * 10; exp = units * r.randint(5, 30); sold = r.randint(units // 2, units - 10) if units > 20 else units // 2
    left = units - sold; val = left * (cost + exp / units)
    return Q(C[5], P1, f"{units} units costing ₹{cost} each are sent on consignment; consignor's expenses are ₹{exp:,}. The consignee sells {sold} units. Value of unsold stock with the consignee is:", pick(r, rup(val), [rup(left * cost), rup(left * cost + exp), rup(val + exp / units)]), f"Cost per unit = {cost} + {exp}/{units} = ₹{fmt(cost+exp/units)}; × {left} = ₹{fmt(val)}.")

N_GENS = [n_equation, n_slm, n_wdv, n_sale_asset, n_brs, n_fifo, n_nrv, n_gp, n_gp_rate, n_comm, n_pdd, n_ratio, n_goodwill, n_superprofit, n_ioc, n_iod, n_npo_sub, n_capfund, n_shares, n_forfeit, n_deb_int, n_consign]

def build(n=250, seed=11):
    r = random.Random(seed); out = []; seen = set()
    for ci, q, a, w, ex in D:
        it = Q(C[ci], P1, q, pick(r, a, w), ex, "easy" if len(q) < 70 else "std"); seen.add(q + "|" + a); out.append(it)
    tries = 0
    while len(out) < n:
        tries += 1; assert tries < 20000
        if r.random() < 0.72: it = r.choice(N_GENS)(r)
        else:
            ci = r.randrange(10); it = stmt(r, ci) if r.random() < 0.4 else stmt_multi(r, ci)
        key = it["q"] + "|" + it["o"][it["a"]]
        if key in seen: continue
        seen.add(key); out.append(it)
    for q in out:
        c = q["o"][q["a"]]; o = q["o"][:]; r.shuffle(o); q["o"] = o; q["a"] = o.index(c)
    return out
