"""CA Foundation Paper 2 (Business Laws) concept-check MCQs. Original questions on settled provisions."""
import random
from ca_qa_gen import pick, Q
from ca_extra import LAW_MORE

P2 = "Paper 2: Business Laws"
C = ["Indian Regulatory Framework", "Indian Contract Act, 1872", "Sale of Goods Act, 1930", "Indian Partnership Act, 1932", "Limited Liability Partnership Act, 2008", "Companies Act, 2013", "Negotiable Instruments Act, 1881"]

D = [
(0,"The supreme law of India is the:","Constitution of India",["Companies Act, 2013","Indian Contract Act, 1872","Income-tax Act, 1961"],"All laws must conform to it."),
(0,"A law passed by Parliament is called an:","Act",["Ordinance","Rule","Notification"],"A Bill becomes an Act after assent."),
(0,"Rules and regulations made by the executive under powers given by an Act are called:","Delegated (subordinate) legislation",["Primary legislation","Customary law","Judicial precedent"],"Made under the parent Act."),
(0,"An ordinance in India is issued by the President under:","Article 123",["Article 21","Article 370","Article 356"],"When Parliament is not in session."),
(0,"The regulator of the securities market in India is:","SEBI",["RBI","IRDAI","CCI"],"Securities and Exchange Board of India."),
(0,"The Ministry that administers the Companies Act, 2013 is the:","Ministry of Corporate Affairs",["Ministry of Finance","Ministry of Commerce","Ministry of Law and Justice"],"MCA."),
(0,"The highest court of appeal in India is the:","Supreme Court",["High Court","District Court","NCLAT"],"Article 124 onwards."),
(0,"A Bill becomes law after receiving the assent of the:","President",["Prime Minister","Chief Justice","Speaker"],"Article 111."),
(0,"Judicial precedent means:","Decisions of higher courts guide later similar cases",["Laws made by Parliament","Rules framed by ministries","Customs of trade"],"Stare decisis."),
(0,"The body that regulates banks in India is the:","Reserve Bank of India",["SEBI","ICAI","NABARD only"],"Under the Banking Regulation Act, 1949."),
(1,"The Indian Contract Act came into force on:","1 September 1872",["1 July 1872","1 April 1872","26 January 1872"],"Enacted in 1872."),
(1,"An agreement enforceable by law is a:","Contract",["Promise","Proposal","Offer"],"Section 2(h)."),
(1,"Every promise and every set of promises forming the consideration for each other is an:","Agreement",["Contract","Offer","Acceptance"],"Section 2(e)."),
(1,"A proposal, when accepted, becomes a:","Promise",["Contract","Agreement void ab initio","Consideration"],"Section 2(b)."),
(1,"Consideration may move from the promisee or:","Any other person",["Only the promisee","Only the promisor","A government official"],"Section 2(d); privity of consideration is not required."),
(1,"An agreement without consideration is generally:","Void",["Valid","Voidable","Illegal"],"Section 25, subject to exceptions."),
(1,"An agreement with a minor is:","Void ab initio",["Voidable at the minor's option","Valid","Valid if beneficial and ratified on majority"],"Mohori Bibee v. Dharmodas Ghose."),
(1,"A contract induced by coercion is:","Voidable at the option of the party whose consent was so caused",["Void","Valid","Illegal"],"Section 19."),
(1,"Coercion is defined in:","Section 15",["Section 16","Section 17","Section 18"],"Committing or threatening any act forbidden by the IPC, etc."),
(1,"Undue influence is defined in:","Section 16",["Section 15","Section 17","Section 20"],"Domination of will."),
(1,"An agreement in restraint of marriage of any person other than a minor is:","Void",["Valid","Voidable","Illegal and punishable"],"Section 26."),
(1,"An agreement in restraint of trade is void except:","Sale of goodwill with reasonable local limits",["When signed by both parties","When registered","When made with a minor"],"Section 27 exception."),
(1,"Agreements by way of wager are:","Void",["Valid","Voidable","Illegal everywhere in India"],"Section 30."),
(1,"A contingent contract is defined in:","Section 31",["Section 30","Section 56","Section 73"],"Performance depends on a collateral event."),
(1,"An agreement to do an impossible act is:","Void",["Voidable","Valid","Enforceable after a delay"],"Section 56 – doctrine of frustration."),
(1,"Damages for breach of contract are dealt with in:","Section 73",["Section 10","Section 56","Section 25"],"Hadley v. Baxendale principle."),
(1,"Novation means:","Substitution of a new contract for the existing one",["Cancellation without a new contract","Alteration of one term only","Breach of contract"],"Section 62."),
(1,"A quasi-contract is:","An obligation imposed by law in the absence of an actual contract",["A contract with a minor","A wagering agreement","A void agreement"],"Sections 68–72."),
(1,"A person who finds goods belonging to another and takes them into custody is subject to the same responsibility as a:","Bailee",["Pledgee","Agent","Owner"],"Section 71."),
(1,"An invitation to offer is NOT an offer. A price list in a shop is an:","Invitation to offer",["Offer","Acceptance","Counter-offer"],"Display of goods invites offers."),
(1,"A general offer is one made to:","The public at large",["A specific person","Only companies","Only minors"],"Carlill v. Carbolic Smoke Ball Co."),
(1,"Acceptance must be:","Absolute and unqualified",["Conditional","Silent","Made after revocation"],"Section 7."),
(1,"A counter-offer amounts to:","Rejection of the original offer",["Acceptance","Novation","Ratification"],"Hyde v. Wrench."),
(1,"Communication of acceptance is complete as against the proposer when:","It is put in a course of transmission to him",["It reaches the proposer","The acceptor decides","The proposer reads it"],"Section 4."),
(1,"A contract of indemnity is defined in:","Section 124",["Section 126","Section 148","Section 172"],"Promise to save from loss."),
(1,"In a contract of guarantee, the person to whom the guarantee is given is the:","Creditor",["Surety","Principal debtor","Bailee"],"Section 126."),
(1,"Bailment of goods as security for payment of a debt is a:","Pledge",["Mortgage","Lien","Hypothecation"],"Section 172."),
(1,"A person employed to do any act for another is an:","Agent",["Principal","Bailee","Surety"],"Section 182."),
(1,"Free consent is defined in:","Section 14",["Section 10","Section 13","Section 2(h)"],"Absence of coercion, undue influence, fraud, misrepresentation, mistake."),
(1,"Consensus ad idem means:","Agreement on the same thing in the same sense",["Free consent","Lawful object","Capacity to contract"],"Section 13."),
(1,"Who can be sued for necessaries supplied to a minor?","The minor's property is liable",["The minor personally","The minor's parents always","No one"],"Section 68."),
(1,"A contract made by mistake of both parties as to a matter of fact essential to the agreement is:","Void",["Voidable","Valid","Illegal"],"Section 20."),
(1,"The remedy of 'quantum meruit' means:","Payment as much as is earned",["Specific performance","Injunction","Rescission"],"For work done."),
(1,"A contract which ceases to be enforceable becomes:","Void",["Voidable","Illegal","Quasi"],"Section 2(j)."),
(2,"The Sale of Goods Act came into force on:","1 July 1930",["1 January 1930","1 April 1930","15 August 1930"],"Enacted in 1930."),
(2,"Under the Sale of Goods Act, 'goods' do NOT include:","Actionable claims and money",["Stocks and shares","Growing crops","Goodwill"],"Section 2(7)."),
(2,"Where property in goods passes to the buyer immediately, the contract is a:","Sale",["Agreement to sell","Hire-purchase","Bailment"],"Section 4."),
(2,"An agreement to sell becomes a sale when:","The conditions are fulfilled or time elapses",["The seller delivers part goods","An advance is paid","The contract is registered"],"Section 4(4)."),
(2,"A stipulation essential to the main purpose of the contract is a:","Condition",["Warranty","Guarantee","Representation"],"Breach gives a right to repudiate."),
(2,"Breach of warranty gives the buyer the right to:","Claim damages only",["Reject the goods","Repudiate the contract","Recover the goods"],"Section 12(3)."),
(2,"'Caveat emptor' means:","Let the buyer beware",["Let the seller beware","The buyer is always right","Sale by description"],"Section 16 with exceptions."),
(2,"An unpaid seller's right of lien is a right to:","Retain possession of goods until paid",["Resell goods immediately","Stop goods in transit","Sue for damages only"],"Section 47."),
(2,"Stoppage in transit is available when the buyer:","Becomes insolvent",["Pays the price","Inspects the goods","Rejects the goods"],"Section 50."),
(2,"In an auction sale, the sale is complete when the auctioneer:","Announces completion by fall of the hammer",["Receives the first bid","Receives payment","Delivers the goods"],"Section 64."),
(2,"Delivery of the key of a godown containing goods is an example of:","Symbolic delivery",["Actual delivery","Constructive delivery by attornment","No delivery"],"Section 33."),
(2,"Goods to be manufactured or acquired after the contract are:","Future goods",["Existing goods","Specific goods","Ascertained goods"],"Section 2(6)."),
(2,"Goods identified and agreed upon at the time of the contract are:","Specific goods",["Future goods","Generic goods","Contingent goods"],"Section 2(14)."),
(2,"Who is an unpaid seller?","A seller not paid the whole price",["A seller paid in full","A buyer who has not paid","An agent of the buyer"],"Section 45."),
(2,"Unless otherwise agreed, risk passes with:","Property (ownership)",["Possession","Payment","Delivery to the carrier always"],"Section 26."),
(2,"Nemo dat quod non habet means:","No one can give a better title than he has",["Buyer beware","Let the seller beware","The goods speak for themselves"],"Section 27."),
(2,"A sale by a mercantile agent in possession with the owner's consent gives the buyer good title if the buyer acts:","In good faith without notice of lack of authority",["After the owner's objection","Without paying","Through a minor"],"Exception to nemo dat."),
(3,"The Indian Partnership Act came into force on:","1 October 1932",["1 April 1932","1 July 1932","1 January 1932"],"Section 69 came into force on 1 October 1933."),
(3,"Partnership is defined in:","Section 4",["Section 5","Section 6","Section 69"],"Relation between persons sharing profits of a business carried on by all or any acting for all."),
(3,"The relation of partnership arises from:","Contract",["Status","Inheritance","Registration"],"Section 5."),
(3,"The true test of partnership is:","Mutual agency",["Sharing of profits","Joint ownership of property","Registration"],"Business carried on by all or any acting for all."),
(3,"A partnership where no provision is made for its duration or determination is a:","Partnership at will",["Particular partnership","Limited partnership","Joint venture"],"Section 7."),
(3,"Registration of a partnership firm is:","Optional, but non-registration has disabilities",["Compulsory","Prohibited","Required only for banking firms"],"Section 69 disabilities."),
(3,"A minor can be admitted to:","The benefits of partnership with consent of all partners",["Partnership as a full partner","Partnership as a managing partner","Partnership without anyone's consent"],"Section 30."),
(3,"A minor admitted to benefits must elect within how long of attaining majority?","Six months",["One year","Three months","Two years"],"Section 30(5)."),
(3,"Implied authority of a partner is dealt with in:","Section 19",["Section 4","Section 69","Section 30"],"Acts in the usual way of business."),
(3,"A person who by words or conduct represents himself as a partner is a:","Partner by holding out (estoppel)",["Sleeping partner","Nominal partner by deed","Minor partner"],"Section 28."),
(3,"Dissolution of a firm by the court is dealt with in:","Section 44",["Section 40","Section 42","Section 69"],"Grounds such as insanity, misconduct."),
(3,"Compulsory dissolution happens when:","All partners or all but one become insolvent",["A partner retires","A new partner joins","A partner dies with a contract to continue"],"Section 41."),
(4,"The LLP Act was enacted in:","2008",["2006","2013","2002"],"Came into force in 2009."),
(4,"The minimum number of partners in an LLP is:","Two",["One","Seven","Three"],"Section 6."),
(4,"Every LLP must have at least how many designated partners?","Two, of whom at least one is resident in India",["One","Three","Seven"],"Section 7."),
(4,"An LLP is:","A body corporate with perpetual succession",["Not a legal person","A sole proprietorship","A partnership under the 1932 Act"],"Section 3."),
(4,"Liability of a partner of an LLP is generally:","Limited to the agreed contribution",["Unlimited","Joint and several always","Nil"],"Except for fraud."),
(4,"The maximum number of partners in an LLP is:","No limit",["50","100","200"],"The Act prescribes no maximum."),
(4,"The name of an LLP must end with:","'Limited Liability Partnership' or 'LLP'",["'Limited'","'Private Limited'","'& Co.'"],"Section 15."),
(4,"The rights and duties of partners in an LLP are governed mainly by the:","LLP agreement",["Memorandum of Association","Partnership deed under the 1932 Act","Articles of Association"],"First Schedule applies in its absence."),
(5,"Under the Companies Act, 2013, a private company must have a minimum of:","Two members",["Seven members","One member","Three members"],"Section 3."),
(5,"A public company must have a minimum of:","Seven members",["Two members","Fifty members","Three members"],"Section 3."),
(5,"The maximum number of members of a private company (excluding employees) is:","200",["50","100","500"],"Section 2(68)."),
(5,"A One Person Company can be formed with:","One member",["Two members","Seven members","Fifty members"],"Section 2(62)."),
(5,"The document that defines the objects and scope of a company is the:","Memorandum of Association",["Articles of Association","Prospectus","Certificate of Incorporation"],"Section 4."),
(5,"The doctrine of constructive notice applies to:","Memorandum and Articles of Association",["Internal irregularities","Board minutes only","Unregistered agreements"],"Public documents."),
(5,"The doctrine of indoor management protects:","Outsiders dealing with the company in good faith",["Directors","The company against outsiders","Promoters"],"Royal British Bank v. Turquand."),
(5,"A company is a separate legal entity from its members, as established in:","Salomon v. Salomon & Co. Ltd.",["Hyde v. Wrench","Carlill v. Carbolic Smoke Ball Co.","Mohori Bibee v. Dharmodas Ghose"],"House of Lords, 1897."),
(5,"Lifting the corporate veil means:","Looking behind the company to the persons in control",["Winding up the company","Increasing share capital","Changing the registered office"],"Exceptions to separate entity."),
(5,"A company whose members' liability is limited to the unpaid amount on their shares is a:","Company limited by shares",["Company limited by guarantee","Unlimited company","Section 8 company only"],"Section 2(22)."),
(5,"A company formed for charitable objects that prohibits payment of dividend is registered under:","Section 8",["Section 3","Section 2(87)","Section 135"],"Non-profit companies."),
(5,"A company in which at least 51% of paid-up share capital is held by the government is a:","Government company",["Holding company","Foreign company","Small company"],"Section 2(45)."),
(5,"A company is a 'subsidiary' of another if that other company controls the composition of its Board or holds:","More than one-half of its total voting power (alone or with subsidiaries)",["10% of its shares","25% of its shares","Any one share"],"Section 2(87)."),
(5,"An act beyond the powers of the company in its Memorandum is:","Ultra vires and void",["Valid if ratified","Voidable","Illegal but enforceable"],"Ashbury Railway Carriage v. Riche."),
(5,"The registered office of a company is dealt with in:","Section 12",["Section 4","Section 8","Section 2(68)"],"Within 30 days of incorporation."),
(5,"A company comes into existence on the date mentioned in the:","Certificate of incorporation",["Memorandum","Prospectus","Board resolution"],"Section 7."),
(6,"A negotiable instrument under Section 13 includes:","Promissory note, bill of exchange and cheque",["Share certificate, bond and cheque","Money order, postal order and cheque","Invoice, receipt and cheque"],"Section 13."),
(6,"A promissory note is defined in:","Section 4",["Section 5","Section 6","Section 13"],"Unconditional undertaking to pay."),
(6,"A bill of exchange is defined in:","Section 5",["Section 4","Section 6","Section 138"],"Unconditional order to pay."),
(6,"A cheque is a bill of exchange drawn on a specified banker and payable:","On demand",["After 30 days","After sight","On a fixed future date"],"Section 6; includes electronic image of truncated cheque."),
(6,"The number of parties to a promissory note is:","Two",["Three","One","Four"],"Maker and payee."),
(6,"The parties to a bill of exchange are:","Drawer, drawee and payee",["Maker and payee only","Banker and customer only","Endorser and holder only"],"Three parties."),
(6,"A holder in due course must have taken the instrument:","For consideration, before maturity and in good faith",["Without consideration","After maturity","From a thief knowingly"],"Section 9."),
(6,"Dishonour of a cheque for insufficiency of funds is an offence under:","Section 138",["Section 4","Section 13","Section 80"],"Criminal liability."),
(6,"Days of grace allowed on a bill payable after date or sight are:","Three days",["Seven days","No days","Fifteen days"],"Section 22."),
(6,"A crossing that includes the name of a banker is a:","Special crossing",["General crossing","Account payee crossing only","Not negotiable crossing"],"Section 124."),
(6,"Two parallel transverse lines on a cheque constitute a:","General crossing",["Special crossing","Restrictive endorsement","Blank endorsement"],"Section 123."),
(6,"An endorsement in which only the endorser's signature appears is a:","Blank endorsement",["Special endorsement","Restrictive endorsement","Conditional endorsement"],"Section 16."),
(6,"A bill of exchange payable on demand does NOT get:","Days of grace",["A drawee","A drawer","A payee"],"Days of grace apply only to instruments payable otherwise than on demand."),
(6,"Noting of a dishonoured bill is done by a:","Notary public",["Magistrate","Bank manager","Registrar of Companies"],"Section 99."),
(6,"The interest rate payable when no rate is specified on a negotiable instrument is:","18% per annum",["6% per annum","12% per annum","9% per annum"],"Section 80."),
]

TS = {
1: (["Every agreement is not a contract.","An agreement with a minor is void ab initio.","Consideration may be past, present or future.","Silence does not amount to acceptance in general.","Wagering agreements are void.","A counter-offer rejects the original offer."],
    ["Every agreement is a contract.","An agreement with a minor is voidable.","Consideration must move only from the promisee.","Silence always amounts to acceptance.","Wagering agreements are valid.","A contract induced by coercion is void."]),
2: (["A condition is essential to the main purpose of the contract.","Breach of warranty gives a right to damages only.","Goodwill is included in goods.","Unless agreed otherwise, risk passes with property.","An unpaid seller may exercise lien while in possession."],
    ["Money is included in goods.","Breach of warranty gives a right to reject the goods.","Risk always passes with delivery.","An auction sale is complete when the first bid is made.","Actionable claims are goods."]),
3: (["Mutual agency is the true test of partnership.","Registration of a firm is optional.","A minor can be admitted to the benefits of partnership.","Partnership arises from contract, not status."],
    ["Registration of a firm is compulsory.","A minor can become a full partner.","Sharing of profits alone proves partnership.","Partnership arises from status."]),
4: (["An LLP is a body corporate.","An LLP needs at least two partners.","There is no maximum number of partners in an LLP.","At least one designated partner must be resident in India."],
    ["An LLP is not a separate legal entity.","An LLP must have at least seven partners.","An LLP can have at most 50 partners.","LLP partners always have unlimited liability."]),
5: (["A company is a separate legal entity.","A private company needs at least two members.","A public company needs at least seven members.","The Memorandum defines the company's objects."],
    ["A company is not separate from its members.","A private company may have up to 500 members.","A public company needs only two members.","Ultra vires acts can be ratified by shareholders."]),
6: (["A cheque is always payable on demand.","A promissory note has two parties.","Section 138 deals with dishonour of cheques.","Three days of grace apply to bills payable after date."],
    ["A cheque can be payable after 30 days of sight.","A promissory note has three parties.","Days of grace apply to cheques.","A bill of exchange is drawn by the debtor."]),
0: (["The Constitution is the supreme law of India.","SEBI regulates the securities market.","Delegated legislation is made under an Act.","The Supreme Court is the highest court of appeal."],
    ["RBI regulates the stock exchanges directly as the main regulator.","An ordinance is passed by the Supreme Court.","Rules made by ministries are primary legislation.","A Bill becomes law on approval of the Prime Minister alone."]),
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
    return Q(C[ci], P2, "Consider the following statements:\n" + body + "\nWhich of these are correct?", pick(r, corr, cands[:3]), "Correct statements: " + "; ".join(ts), "adv")

def stmt(r, ci):
    T, F = TS[ci]
    if r.random() < 0.5:
        return Q(C[ci], P2, "Which of the following statements is correct?", pick(r, r.choice(T), r.sample(F, 3)), "The other statements are incorrect.")
    f = r.choice(F)
    return Q(C[ci], P2, "Which of the following statements is NOT correct?", pick(r, f, r.sample(T, 3)), f"Incorrect: {f}")

# short case-based items: (chapter, scenario, answer, wrongs, explanation)
CASES = [
(1,"{A} (aged 16) borrows ₹50,000 from {B} by mortgaging a house. {B} sues to recover the loan. The agreement is:","Void; {B} cannot recover",["Voidable at {B}'s option","Valid and enforceable","Valid only if {A} ratifies on majority"],"A minor's agreement is void ab initio and cannot be ratified."),
(1,"{A} offers to sell a car to {B} for ₹3 lakh. {B} replies, 'I accept if you reduce it to ₹2.8 lakh.' There is:","No contract; it is a counter-offer",["A valid contract at ₹3 lakh","A valid contract at ₹2.8 lakh","A contingent contract"],"Acceptance must be absolute."),
(1,"{A} promises to pay {B} ₹10,000 if a particular ship returns. The ship sinks. The contract:","Becomes void",["Must be performed","Becomes voidable","Is converted to a quasi-contract"],"Contingent contract on an event that becomes impossible – Section 32."),
(1,"{A} threatens to kill {B}'s son unless {B} sells a plot of land to {A}. The contract is:","Voidable at {B}'s option",["Void","Valid","Illegal and void for both"],"Consent obtained by coercion – Section 19."),
(1,"{A} agrees to pay {B} ₹1,000 if it rains tomorrow, and {B} agrees to pay {A} ₹1,000 if it does not. This agreement is:","A wagering agreement and void",["A contingent contract and valid","A quasi-contract","Voidable"],"Section 30."),
(1,"{A} leaves goods at {B}'s shop by mistake. {B} uses them. {B} must:","Pay for or return the goods",["Keep them free","Pay a penalty only","Nothing, since there was no contract"],"Quasi-contract – Section 70."),
(2,"{A} sells a car to {B}. Before delivery, the car is destroyed by fire without fault of either party, and property had already passed to {B}. The loss falls on:","{B}",["{A}","Both equally","The insurer always"],"Risk prima facie passes with property – Section 26."),
(2,"{A} buys a 'tonic' described as fit for hair growth from a seller dealing in such goods, relying on the seller's skill. It is unfit. {A} can rely on the implied condition of:","Fitness for purpose",["Caveat emptor","Warranty of quiet possession only","Sale by sample"],"Section 16(1)."),
(2,"Goods are in transit to an insolvent buyer who has not paid. The seller can exercise the right of:","Stoppage in transit",["Lien","Resale without notice always","Specific performance"],"Section 50."),
(3,"{A}, {B} and {C} are partners. {A}, in the usual course of business, buys goods on credit for the firm without consulting others. The firm is:","Bound by the purchase",["Not bound","Bound only if registered","Bound only with written consent"],"Implied authority – Section 19."),
(3,"{A} is not a partner of a firm but knowingly allows the firm to present {A} as one. A supplier gives credit on that faith. {A} is:","Liable as a partner by holding out",["Not liable","Liable only to the firm","Liable only if registered"],"Section 28."),
(5,"{A} transfers a sole business to a company in which he holds almost all shares and becomes a secured creditor. On winding up, {A} as secured creditor:","Is paid in priority, as the company is a separate person",["Cannot be paid as he is the company","Ranks after unsecured creditors","Is personally liable for all debts"],"Salomon v. Salomon."),
(5,"A company's directors borrow money beyond the limit set by an internal resolution that outsiders cannot see. A lender who acted in good faith:","Can enforce the loan under the doctrine of indoor management",["Cannot enforce it","Must sue the directors only","Is deemed to know the irregularity"],"Turquand's rule."),
(6,"A cheque issued by {A} to {B} is returned unpaid for insufficient funds. {B} sends a notice within 30 days and {A} does not pay within 15 days of receiving it. {A} can be prosecuted under:","Section 138",["Section 4","Section 13","Section 80"],"Dishonour of cheque."),
]
NAMES = ["Arjun", "Bhavna", "Chetan", "Deepa", "Ravi", "Meena", "Sameer", "Kavya", "Naveen", "Priya"]

def case(r):
    ci, t, a, w, ex = r.choice(CASES); n = dict(zip("AB", r.sample(NAMES, 2))); n["C"] = r.choice([x for x in NAMES if x not in n.values()])
    f = lambda s: s.format(**n)
    return Q(C[ci], P2, f(t), pick(r, f(a), [f(x) for x in w]), f(ex), "adv")

def build(n=250, seed=21):
    r = random.Random(seed); out = []; seen = set()
    for ci, q, a, w, ex in D + LAW_MORE:
        it = Q(C[ci], P2, q, pick(r, a, w), ex, "easy" if len(q) < 60 else "std"); out.append(it); seen.add(q + "|" + a)
    for ci, t, a, w, ex in CASES:  # each case once
        nm = dict(zip("AB", r.sample(NAMES, 2))); nm["C"] = r.choice([x for x in NAMES if x not in nm.values()])
        f = lambda s, nm=nm: s.format(**nm)
        out.append(Q(C[ci], P2, f(t), pick(r, f(a), [f(x) for x in w]), f(ex), "adv")); seen.add(f(t) + "|" + f(a))
    tries = 0
    while len(out) < n:
        tries += 1; assert tries < 20000
        ci = r.randrange(7); it = stmt(r, ci) if r.random() < 0.4 else stmt_multi(r, ci)
        key = it["q"] + "|" + it["o"][it["a"]]
        if key in seen: continue
        seen.add(key); out.append(it)
    for q in out:
        c = q["o"][q["a"]]; o = q["o"][:]; r.shuffle(o); q["o"] = o; q["a"] = o.index(c)
    return out
