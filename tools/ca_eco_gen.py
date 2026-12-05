"""CA Foundation Paper 4 (Business Economics) question bank. Original questions in ICAI pattern.
Numerical items are computed; conceptual items are written from standard economics."""
import random, math
from fractions import Fraction
from ca_qa_gen import pick, fmt, rup, Q
from ca_extra import ECO_MORE

P4 = "Paper 4: Business Economics"
CH = ["Introduction to Business Economics", "Theory of Demand and Supply", "Theory of Production and Cost", "Price Determination in Different Markets",
      "Determination of National Income", "Business Cycles", "Public Finance", "Money Market", "International Trade", "Indian Economy"]

# ---------- direct conceptual MCQs: (chapter index, question, correct, [3 wrong], explanation) ----------
D = [
(0,"Business Economics is mainly concerned with:","Applying economic theory to business decision-making",["Only government policy","Only national income accounting","Only the stock market"],"It integrates economic theory with business practice."),
(0,"The central problem of every economy arises because of:","Scarcity of resources relative to wants",["Abundance of resources","Excess money supply","Government regulation"],"Scarcity forces choice."),
(0,"'What, how and for whom to produce' are the:","Basic economic problems",["Functions of money","Phases of a business cycle","Objectives of fiscal policy"],"Every economy must answer them."),
(0,"Microeconomics studies:","Individual units such as a consumer or a firm",["The whole economy","Only international trade","Only money supply"],"Macro deals with aggregates."),
(0,"An economic system where resources are owned and allocated mainly by the state is a:","Socialist economy",["Capitalist economy","Mixed economy","Barter economy"],"Central planning replaces the price mechanism."),
(0,"In a capitalist economy, resource allocation is mainly done by:","The price mechanism",["A central planning authority","Religious institutions","Rationing by the government"],"Prices signal scarcity."),
(0,"India is best described as a:","Mixed economy",["Pure capitalist economy","Pure socialist economy","Traditional economy"],"Both public and private sectors operate."),
(0,"Opportunity cost is:","The value of the next best alternative forgone",["The money cost of production","The total cost of all alternatives","Always zero for free goods bought"],"The cost of choosing one option over another."),
(0,"Normative economics deals with:","What ought to be",["What is","Only facts and data","Only mathematical models"],"It involves value judgements."),
(0,"Positive economics deals with:","What is",["What ought to be","Ethical judgements","Political goals only"],"It is factual and testable."),
(0,"The production possibility curve is usually:","Concave to the origin",["Convex to the origin","A straight vertical line","Upward sloping"],"Increasing opportunity cost."),
(0,"Business Economics is also called:","Managerial Economics",["Welfare Economics","Development Economics","Econometrics"],"Applied to managerial decisions."),
(1,"The law of demand states that, other things being equal:","Quantity demanded falls as price rises",["Quantity demanded rises as price rises","Supply falls as price falls","Demand is independent of price"],"Inverse price–quantity relation."),
(1,"A Giffen good is:","An inferior good whose demand rises when its price rises",["A luxury good","A normal good with elastic demand","A good with zero income elasticity"],"Strong negative income effect outweighs substitution effect."),
(1,"Goods purchased to display wealth, whose demand may rise with price, are:","Veblen goods",["Giffen goods","Inferior goods","Complementary goods"],"Conspicuous consumption."),
(1,"A rise in the price of tea leads to a rise in the demand for coffee. Tea and coffee are:","Substitutes",["Complements","Unrelated goods","Inferior goods"],"Positive cross elasticity."),
(1,"Cars and petrol are:","Complementary goods",["Substitutes","Giffen goods","Inferior goods"],"Used together; negative cross elasticity."),
(1,"A movement along the demand curve is caused by a change in the:","Price of the good itself",["Income of the consumer","Prices of related goods","Tastes of the consumer"],"Other factors shift the curve."),
(1,"An increase in demand caused by higher income for a normal good is shown by:","A rightward shift of the demand curve",["A movement down the curve","A leftward shift","A movement up the curve"],"Non-price determinant."),
(1,"When price elasticity of demand is greater than 1, demand is:","Elastic",["Inelastic","Unitary elastic","Perfectly inelastic"],"%ΔQ exceeds %ΔP."),
(1,"A perfectly inelastic demand curve is:","Vertical",["Horizontal","A rectangular hyperbola","Downward sloping"],"Quantity does not change with price."),
(1,"A perfectly elastic demand curve is:","Horizontal",["Vertical","Upward sloping","A rectangular hyperbola"],"Infinite elasticity."),
(1,"A demand curve with unitary elasticity at all points is a:","Rectangular hyperbola",["Straight line","Vertical line","Horizontal line"],"Total expenditure stays constant."),
(1,"For an inferior good, income elasticity of demand is:","Negative",["Positive but less than one","Greater than one","Zero"],"Demand falls as income rises."),
(1,"For a luxury good, income elasticity of demand is:","Greater than one",["Negative","Zero","Between zero and one"],"Demand rises faster than income."),
(1,"If demand is inelastic, a rise in price will:","Increase total expenditure",["Decrease total expenditure","Not change total expenditure","Make demand zero"],"Quantity falls less than proportionately."),
(1,"On a straight-line demand curve, elasticity at the mid-point is:","Equal to one",["Zero","Infinite","Greater than one"],"Lower segment / upper segment = 1."),
(1,"The law of diminishing marginal utility says that as more units are consumed:","Marginal utility falls",["Total utility falls","Marginal utility rises","Total utility is constant"],"Each extra unit adds less satisfaction."),
(1,"When marginal utility is zero, total utility is:","Maximum",["Minimum","Zero","Negative"],"TU stops rising."),
(1,"Consumer surplus is the difference between:","What a consumer is willing to pay and what is actually paid",["Total and marginal utility","Price and cost","Demand and supply"],"Marshall's concept."),
(1,"The slope of an indifference curve is measured by the:","Marginal rate of substitution",["Marginal rate of technical substitution","Price ratio","Marginal utility of money"],"MRS of X for Y."),
(1,"Indifference curves are usually:","Convex to the origin",["Concave to the origin","Upward sloping","Intersecting"],"Diminishing MRS."),
(1,"Two indifference curves:","Never intersect",["Always intersect once","Intersect at the origin","Are always parallel straight lines"],"Intersection violates transitivity."),
(1,"Consumer equilibrium under the indifference curve approach occurs where:","The budget line is tangent to the highest attainable indifference curve",["MU is zero","The budget line cuts the axis","Two indifference curves meet"],"MRS = price ratio."),
(1,"The indifference curve approach was developed mainly by:","Hicks and Allen",["Marshall","Adam Smith","Keynes"],"Ordinal utility analysis."),
(1,"Revealed preference theory was given by:","Paul Samuelson",["J.R. Hicks","Alfred Marshall","Pigou"],"Based on observed choices."),
(1,"The law of supply states that, other things being equal:","Quantity supplied rises as price rises",["Quantity supplied falls as price rises","Supply is fixed","Demand equals supply always"],"Direct price–quantity relation."),
(1,"An improvement in technology usually causes the supply curve to:","Shift to the right",["Shift to the left","Become vertical","Remain unchanged"],"Lower costs raise supply."),
(1,"Market equilibrium occurs where:","Quantity demanded equals quantity supplied",["Price equals average cost","Demand is elastic","Supply is maximum"],"No excess demand or supply."),
(1,"If demand increases and supply stays the same, equilibrium price will:","Rise",["Fall","Stay the same","Become zero"],"Excess demand pushes price up."),
(1,"A demand curve for a necessity like salt is usually:","Inelastic",["Highly elastic","Perfectly elastic","Upward sloping"],"Few substitutes, small budget share."),
(1,"Cross elasticity between two unrelated goods is:","Zero",["Positive","Negative","Infinite"],"No relation between them."),
(2,"The law of variable proportions applies in the:","Short run",["Long run","Very long run","Market period only"],"At least one input is fixed."),
(2,"In stage II of the law of variable proportions:","Both AP and MP fall but MP is positive",["MP is negative","AP is rising","TP is falling"],"The rational stage of production."),
(2,"When marginal product is zero, total product is:","Maximum",["Zero","Minimum","Falling"],"TP peaks."),
(2,"When MP is greater than AP, AP is:","Rising",["Falling","Constant","Zero"],"Marginal pulls the average up."),
(2,"If all inputs are doubled and output more than doubles, there are:","Increasing returns to scale",["Constant returns to scale","Decreasing returns to scale","Diminishing returns to a factor"],"Long-run concept."),
(2,"An isoquant shows combinations of two inputs that give:","The same output",["The same cost","The same profit","The same utility"],"Equal-product curve."),
(2,"The slope of an isoquant is the:","Marginal rate of technical substitution",["Marginal rate of substitution","Price ratio of goods","Average product"],"MRTS of labour for capital."),
(2,"A producer is in equilibrium where the isocost line is:","Tangent to an isoquant",["Parallel to the X-axis","Above all isoquants","Cutting an isoquant at two points"],"MRTS = w/r."),
(2,"The average fixed cost curve is a:","Rectangular hyperbola",["U-shaped curve","Straight horizontal line","Vertical line"],"AFC × Q = TFC is constant."),
(2,"The marginal cost curve cuts the average cost curve at:","The minimum point of AC",["The maximum point of AC","Any point","The origin"],"Average–marginal relation."),
(2,"Total fixed cost:","Remains constant as output changes",["Rises with output","Falls with output","Becomes zero at maximum output"],"Does not vary with output in the short run."),
(2,"The long-run average cost curve is also called the:","Envelope curve",["Isoquant","Indifference curve","Isocost line"],"It envelops short-run AC curves."),
(2,"Economies of scale cause the long-run average cost to:","Fall as output expands",["Rise as output expands","Remain constant always","Become vertical"],"Cost advantages of large scale."),
(2,"The Cobb–Douglas production function Q = A Lᵅ Kᵝ shows constant returns to scale when:","α + β = 1",["α + β > 1","α + β < 1","α = β = 0"],"Sum of exponents equals one."),
(2,"Implicit costs are:","The cost of self-owned resources used in the business",["Payments to outsiders","Only fixed costs","Only taxes"],"Opportunity cost of own resources."),
(2,"Normal profit is:","Included in the average cost of production",["Profit above average cost","Always zero","Only earned by monopolies"],"Minimum return to keep the entrepreneur in business."),
(2,"Sunk costs are:","Costs already incurred that cannot be recovered",["Future costs","Marginal costs","Opportunity costs"],"Should not affect current decisions."),
(2,"The short-run average variable cost curve is usually:","U-shaped",["A rectangular hyperbola","Horizontal","Vertical"],"Due to variable proportions."),
(3,"Under perfect competition, the demand curve facing a firm is:","Perfectly elastic (horizontal)",["Downward sloping","Vertical","Upward sloping"],"The firm is a price taker."),
(3,"Under perfect competition, price equals:","AR = MR",["AR > MR","MR > AR","AC always"],"Horizontal demand curve."),
(3,"The profit-maximising condition for any firm is:","MR = MC and MC is rising",["AR = AC","TR = TC","MC is falling"],"Second-order condition."),
(3,"A perfectly competitive firm should shut down in the short run if price falls below:","Minimum AVC",["Minimum AC","Minimum MC","AFC"],"It cannot cover variable costs."),
(3,"In long-run equilibrium under perfect competition, firms earn:","Normal profit only",["Supernormal profit","Losses","Monopoly profit"],"Free entry and exit."),
(3,"For a monopolist, marginal revenue is:","Less than average revenue",["Equal to average revenue","More than average revenue","Always zero"],"Downward-sloping demand."),
(3,"A monopolist never operates on the:","Inelastic part of the demand curve",["Elastic part","Unit elastic point only","Upper part"],"MR is negative there."),
(3,"Price discrimination is possible when:","Markets can be separated and elasticities differ",["Demand is the same in all markets","Goods can be resold freely","There are many sellers"],"Conditions for discrimination."),
(3,"First-degree price discrimination means charging:","Each buyer the maximum they are willing to pay",["Different prices in different markets","One price for all","Lower prices for larger quantities"],"Perfect discrimination."),
(3,"Product differentiation and selling costs are features of:","Monopolistic competition",["Perfect competition","Pure monopoly","Monopsony"],"Chamberlin's model."),
(3,"The kinked demand curve model of oligopoly is associated with:","Paul Sweezy",["Cournot","Chamberlin","Marshall"],"Explains price rigidity."),
(3,"A market with only two sellers is:","Duopoly",["Monopsony","Oligopsony","Monopoly"],"Special case of oligopoly."),
(3,"A market with a single buyer is:","Monopsony",["Monopoly","Duopoly","Oligopoly"],"One buyer of a good or factor."),
(3,"A formal agreement among firms to fix prices or output is a:","Cartel",["Price leadership","Kinked demand","Free market"],"E.g., OPEC."),
(3,"Excess capacity is a feature of long-run equilibrium under:","Monopolistic competition",["Perfect competition","Pure competition","Perfect oligopoly"],"Firms produce left of minimum AC."),
(3,"Interdependence of firms in decision-making is the key feature of:","Oligopoly",["Perfect competition","Monopoly","Monopolistic competition"],"Few large sellers."),
(3,"The relation between MR, AR and price elasticity (e) is:","MR = AR (1 − 1/e)",["MR = AR (1 + e)","AR = MR (1 − e)","MR = AR × e"],"Standard formula."),
(3,"Under perfect competition, the industry is in equilibrium when:","Market demand equals market supply",["MC = 0","Firms earn supernormal profit","Price is above AC"],"Industry price is set by the market."),
(4,"GDP at market price minus depreciation equals:","NDP at market price",["GNP at market price","NNP at factor cost","GDP at factor cost"],"Depreciation = consumption of fixed capital."),
(4,"GNP equals GDP plus:","Net factor income from abroad",["Depreciation","Net indirect taxes","Subsidies"],"National vs domestic."),
(4,"NNP at factor cost is also called:","National income",["Personal income","Gross value added","Disposable income"],"Standard definition."),
(4,"Market price minus net indirect taxes gives:","Factor cost",["Basic price","Disposable income","Personal income"],"Net indirect taxes = indirect taxes − subsidies."),
(4,"The value-added method avoids:","Double counting",["Depreciation","Transfer payments","Imports"],"Only value added at each stage is counted."),
(4,"Transfer payments such as old-age pensions are:","Excluded from national income",["Included in national income","Counted as investment","Counted as exports"],"No productive service in return."),
(4,"According to Keynes, the equilibrium level of income is determined where:","Aggregate demand equals aggregate supply",["Saving exceeds investment","Money supply equals demand","Exports equal imports"],"Effective demand principle."),
(4,"MPC + MPS equals:","1",["0","Infinity","MPC × MPS"],"Every extra rupee is consumed or saved."),
(4,"The investment multiplier is:","1/(1 − MPC)",["1/MPC","1 − MPC","MPC/MPS"],"k = 1/MPS."),
(4,"The paradox of thrift says that if everyone tries to save more:","Total saving may not rise and income may fall",["Income always rises","Interest rates must rise","Exports rise"],"Keynesian result."),
(4,"Keynes's psychological law of consumption says that as income rises, consumption:","Rises but by less than the rise in income",["Falls","Rises by more than income","Stays constant"],"0 < MPC < 1."),
(4,"Say's law states that:","Supply creates its own demand",["Demand creates its own supply","Money is neutral","Prices are rigid"],"Classical view."),
(4,"An inflationary gap exists when aggregate demand is:","More than aggregate supply at full employment",["Less than aggregate supply at full employment","Equal to supply","Zero"],"Excess demand at full employment."),
(4,"In India, the official estimates of national income are prepared by the:","National Statistical Office (NSO)",["RBI","Finance Commission","SEBI"],"Under MoSPI."),
(4,"The circular flow of income in a two-sector economy involves:","Households and firms",["Government and firms only","Foreign sector only","Banks and government"],"Simplest model."),
(4,"Withdrawals (leakages) from the circular flow include:","Savings, taxes and imports",["Investment, government spending and exports","Only consumption","Only exports"],"Injections are I, G, X."),
(5,"The correct sequence of the phases of a business cycle is:","Expansion → Peak → Contraction → Trough",["Peak → Expansion → Trough → Contraction","Trough → Peak → Expansion → Contraction","Contraction → Expansion → Peak → Trough"],"Standard phases."),
(5,"The lowest point of a business cycle is the:","Trough",["Peak","Boom","Expansion"],"Activity bottoms out."),
(5,"Indicators that change before the economy changes are:","Leading indicators",["Lagging indicators","Coincident indicators","Static indicators"],"E.g., stock prices, new orders."),
(5,"Unemployment rate usually behaves as a:","Lagging indicator",["Leading indicator","Coincident indicator","Non-economic indicator"],"Changes after output changes."),
(5,"The innovation theory of trade cycles was given by:","Schumpeter",["Hawtrey","Pigou","Jevons"],"Clusters of innovation drive cycles."),
(5,"Hawtrey explained trade cycles as a:","Purely monetary phenomenon",["Result of sunspots","Result of innovations","Psychological phenomenon"],"Changes in bank credit."),
(5,"The sunspot theory of business cycles is associated with:","W.S. Jevons",["Keynes","Schumpeter","Hicks"],"Weather and harvests."),
(5,"Pigou emphasised the role of:","Psychological factors (optimism and pessimism)",["Sunspots","Innovations","Gold flows"],"Errors of optimism and pessimism."),
(5,"Keynes attributed business cycles mainly to fluctuations in:","Aggregate effective demand",["Sunspots","Money supply only","Population"],"Especially investment."),
(5,"During a recession, the government would typically:","Increase spending or cut taxes",["Raise taxes sharply","Cut spending sharply","Raise interest rates"],"Counter-cyclical fiscal policy."),
(6,"According to Musgrave, the three functions of government are:","Allocation, distribution and stabilisation",["Production, sale and saving","Taxation, borrowing and printing","Planning, licensing and control"],"Fiscal functions."),
(6,"A pure public good is:","Non-rival and non-excludable",["Rival and excludable","Rival but non-excludable","Excludable but non-rival"],"E.g., national defence."),
(6,"The free-rider problem arises mainly with:","Public goods",["Private goods","Inferior goods","Giffen goods"],"People benefit without paying."),
(6,"Goods that society thinks people should consume more of, such as education, are:","Merit goods",["Demerit goods","Inferior goods","Club goods"],"Under-consumed if left to market."),
(6,"Cigarettes and alcohol are examples of:","Demerit goods",["Merit goods","Public goods","Giffen goods"],"Over-consumed by markets."),
(6,"Pollution from a factory affecting nearby residents is a:","Negative externality",["Positive externality","Public good","Merit good"],"Cost on third parties."),
(6,"A tax imposed to correct a negative externality is a:","Pigouvian tax",["Regressive tax","Wealth tax","Corporate tax"],"Named after A.C. Pigou."),
(6,"Market failure can be caused by:","Externalities, public goods, market power and incomplete information",["Perfect competition","Full information","Zero transaction costs"],"Sources of market failure."),
(6,"Expansionary fiscal policy involves:","Higher government spending or lower taxes",["Higher CRR","Higher repo rate","Lower government spending"],"Used during recession."),
(6,"Crowding out refers to:","Government borrowing reducing private investment",["Private investment raising government spending","Exports reducing imports","Banks lending more"],"Higher interest rates reduce private investment."),
(6,"A tax in which the rate rises as income rises is:","Progressive",["Regressive","Proportional","Lump-sum"],"Higher incomes pay a higher rate."),
(6,"Fiscal deficit equals:","Total expenditure − total receipts excluding borrowings",["Revenue expenditure − revenue receipts","Total expenditure − total receipts","Interest payments only"],"Shows the government's borrowing requirement."),
(6,"Primary deficit equals:","Fiscal deficit − interest payments",["Revenue deficit − interest payments","Fiscal deficit + interest payments","Capital receipts − interest"],"Current-year borrowing excluding past interest."),
(6,"Asymmetric information leading to 'lemons' in a market was explained by:","George Akerlof",["Keynes","Adam Smith","Ricardo"],"The market for lemons."),
(7,"The main function of money that removes the double coincidence of wants is its role as a:","Medium of exchange",["Store of value","Standard of deferred payment","Unit of account"],"Barter problem solved."),
(7,"In Fisher's quantity theory, MV = PT, V stands for:","Velocity of circulation of money",["Value of money","Volume of trade","Variable cost"],"Number of times money changes hands."),
(7,"The Cambridge cash-balance equation is:","M = kPY",["MV = PT","Y = C + I","M = PT/V"],"k = proportion of income held as money."),
(7,"Keynes's three motives for holding money are:","Transactions, precautionary and speculative",["Saving, investment and consumption","Import, export and exchange","Fixed, variable and marginal"],"Liquidity preference theory."),
(7,"The speculative demand for money is inversely related to the:","Rate of interest",["Level of income","Price level","Population"],"Bond price expectations."),
(7,"The inventory-theoretic approach to the transactions demand for money was given by:","Baumol and Tobin",["Fisher","Marshall","Friedman only"],"Square-root formula."),
(7,"High-powered money (reserve money) consists of:","Currency held by the public and reserves of banks",["Time deposits only","Demand deposits only","Foreign exchange only"],"Monetary base."),
(7,"Broad money M3 equals:","M1 + net time deposits with banks",["M1 + post office savings","Currency with public only","M2 − time deposits"],"RBI definition."),
(7,"Repo rate is the rate at which:","RBI lends to commercial banks against securities",["Banks lend to the public","RBI borrows from the government","Banks borrow from each other only"],"Key policy rate."),
(7,"An increase in the cash reserve ratio will:","Reduce the money multiplier and money supply",["Increase money supply","Have no effect on lending","Reduce interest rates"],"Banks can lend less."),
(7,"Statutory Liquidity Ratio (SLR) requires banks to keep:","A share of deposits in liquid assets like government securities",["All deposits with RBI","Only cash in vaults","Only gold"],"Maintained by the bank itself."),
(7,"Open market operations refer to:","RBI buying and selling government securities",["Banks selling shares","Government printing notes","Exchange of foreign currency only"],"A quantitative tool."),
(7,"To control inflation, the RBI is likely to:","Raise the repo rate",["Cut the repo rate","Buy securities in the open market","Reduce CRR"],"Contractionary monetary policy."),
(7,"The money multiplier, ignoring currency held by the public, equals:","1/required reserve ratio",["Required reserve ratio","1 − reserve ratio","Reserve ratio × deposits"],"Simple multiplier."),
(7,"The Standing Deposit Facility (SDF) is a tool for:","Absorbing liquidity without collateral",["Lending to banks","Printing currency","Fixing exchange rates"],"Introduced by RBI in 2022."),
(8,"The theory of absolute advantage was given by:","Adam Smith",["David Ricardo","Heckscher and Ohlin","Paul Krugman"],"Wealth of Nations, 1776."),
(8,"The theory of comparative advantage was given by:","David Ricardo",["Adam Smith","J.M. Keynes","Alfred Marshall"],"Gains from trade even without absolute advantage."),
(8,"The Heckscher–Ohlin theory explains trade on the basis of differences in:","Factor endowments",["Labour productivity only","Tastes","Exchange rates"],"Countries export goods using their abundant factor."),
(8,"New trade theory, stressing economies of scale and network effects, is associated with:","Paul Krugman",["Adam Smith","Ricardo","Mun"],"Nobel 2008."),
(8,"A tariff of ₹500 per tonne is a:","Specific tariff",["Ad valorem tariff","Compound tariff","Quota"],"Fixed amount per unit."),
(8,"A tariff of 10% of the value of imports is an:","Ad valorem tariff",["Specific tariff","Import quota","Export subsidy"],"Percentage of value."),
(8,"Selling goods abroad at a price below the home price or below cost is:","Dumping",["Countervailing","Hedging","Arbitrage"],"Met by anti-dumping duty."),
(8,"A duty imposed to offset subsidies given by the exporting country is a:","Countervailing duty",["Anti-dumping duty","Specific tariff","Export duty"],"Neutralises subsidy."),
(8,"The WTO came into existence on:","1 January 1995",["1 January 1947","15 April 1994","1 July 1991"],"Replaced GATT as an institution."),
(8,"The 'Most Favoured Nation' principle means:","Treating all trading partners equally",["Favouring one partner with lower duties","Banning imports","Fixing exchange rates"],"Non-discrimination."),
(8,"A fall in the value of the rupee in a floating exchange rate system is called:","Depreciation",["Devaluation","Revaluation","Appreciation"],"Devaluation applies to fixed rates."),
(8,"A quota is a:","Quantitative limit on imports",["Tax on imports","Subsidy on exports","Exchange rate"],"Non-tariff barrier."),
(8,"Foreign Direct Investment differs from Foreign Portfolio Investment mainly because FDI involves:","Lasting interest and control in the enterprise",["Only short-term buying of shares","Only government bonds","No ownership"],"Management interest."),
(8,"Mercantilists believed a nation's wealth depended on:","Accumulating gold and silver through exports",["Free trade","Comparative advantage","Factor endowments"],"Favourable balance of trade."),
(9,"The 'drain of wealth' theory was put forward by:","Dadabhai Naoroji",["Mahatma Gandhi","Jawaharlal Nehru","R.C. Dutt alone"],"Poverty and Un-British Rule in India."),
(9,"The Permanent Settlement (Zamindari system) was introduced in Bengal in 1793 by:","Lord Cornwallis",["Lord Dalhousie","Lord Curzon","Lord Wellesley"],"Fixed land revenue."),
(9,"The New Economic Policy of liberalisation, privatisation and globalisation began in:","1991",["1951","1969","2000"],"Response to the balance of payments crisis."),
(9,"The Planning Commission was replaced by NITI Aayog on:","1 January 2015",["1 April 2014","15 August 2015","1 July 2017"],"National Institution for Transforming India."),
(9,"GST was introduced in India on:","1 July 2017",["1 April 2016","8 November 2016","1 January 2018"],"One nation, one tax."),
(9,"Major banks were first nationalised in India in:","1969",["1947","1991","1955"],"14 banks; six more in 1980."),
(9,"The Green Revolution in India in the 1960s mainly increased production of:","Wheat (and rice)",["Cotton","Pulses only","Milk"],"High-yielding varieties."),
(9,"FEMA replaced FERA in:","1999",["1991","2005","1985"],"Foreign Exchange Management Act."),
(9,"The MRTP Act was replaced by the:","Competition Act, 2002",["Companies Act, 2013","FEMA, 1999","SEBI Act, 1992"],"Competition Commission of India."),
(9,"The Insolvency and Bankruptcy Code was enacted in:","2016",["2002","2013","1991"],"Time-bound insolvency resolution."),
(9,"The 'Make in India' initiative was launched in:","2014",["2010","2017","2004"],"To promote manufacturing."),
(9,"The Fiscal Responsibility and Budget Management (FRBM) Act was passed in:","2003",["1991","2013","1999"],"Fiscal discipline."),
(9,"In 1991, India faced a crisis mainly in its:","Balance of payments",["Food supply","Population","Agriculture output only"],"Very low foreign exchange reserves."),
(9,"The first Five Year Plan of India started in:","1951",["1947","1956","1961"],"Focused on agriculture."),
]

# ---------- statements for "which is correct / incorrect" items (chapter: true list, false list) ----------
TS = {
1: (["Demand for a good with many close substitutes tends to be elastic.","Total expenditure is maximum where price elasticity is unity.","A change in income shifts the demand curve.","Giffen goods are exceptions to the law of demand.","Cross elasticity is negative for complementary goods.","An indifference curve shows combinations giving equal satisfaction.","The budget line shifts parallel when income changes and prices are fixed."],
    ["Demand for salt is highly elastic.","Two indifference curves can intersect.","A change in the good's own price shifts its demand curve.","Income elasticity is negative for luxury goods.","A vertical demand curve has infinite elasticity.","Supply always falls when price rises."]),
2: (["AFC falls continuously as output rises.","MC cuts AVC and AC at their minimum points.","TFC does not change with output in the short run.","Increasing returns to a factor occur in stage I.","An isocost line shows input combinations with the same total cost.","LAC is flatter than SAC curves."],
    ["AFC is U-shaped.","MC cuts AC at its maximum point.","Fixed costs vary with output in the short run.","Isoquants can be concave to the origin and intersect.","Normal profit is excluded from average cost.","Stage III is the rational stage of production."]),
3: (["A competitive firm is a price taker.","A monopolist can fix either price or quantity, not both.","Selling costs are important under monopolistic competition.","Oligopoly is marked by mutual interdependence.","Price discrimination needs separate markets with different elasticities.","In the short run a competitive firm may earn losses."],
    ["A monopolist's MR equals AR.","A perfectly competitive firm faces a downward-sloping demand curve.","Firms earn supernormal profit in long-run perfect competition.","Monopolistic competition has a homogeneous product.","A monopolist always produces where demand is inelastic.","An oligopoly has a very large number of sellers."]),
4: (["GNP = GDP + net factor income from abroad.","Depreciation is the difference between gross and net values.","Transfer payments are excluded from national income.","The multiplier is larger when MPC is larger.","Investment is an injection into the circular flow.","MPC + MPS = 1."],
    ["Transfer payments are included in national income.","The multiplier is smaller when MPC is larger.","Imports are an injection into the circular flow.","Second-hand goods sales are part of current GDP.","Factor cost = market price + net indirect taxes.","MPC can never be less than 0.5."]),
5: (["A peak marks the end of expansion.","Leading indicators change before the economy changes.","Recessions usually see rising unemployment.","Schumpeter linked cycles to innovations."],
    ["The trough is the highest point of a cycle.","Unemployment is a leading indicator.","Business cycles are perfectly regular in length.","Jevons explained cycles through innovations."]),
6: (["Public goods are non-rival and non-excludable.","Pigouvian taxes can correct negative externalities.","Progressive taxes help redistribute income.","Primary deficit excludes interest payments.","Education is generally treated as a merit good."],
    ["Public goods are rival in consumption.","A regressive tax takes a higher share from the rich.","Fiscal deficit includes borrowings as receipts.","Negative externalities lead to under-production of the polluting good.","Private markets supply public goods efficiently."]),
7: (["A higher CRR reduces the money multiplier.","Repo rate is RBI's main policy rate.","Speculative demand for money falls when interest rates rise.","M3 is broad money.","Open market sale of securities reduces liquidity."],
    ["A higher CRR increases bank lending.","Cutting the repo rate is used to control inflation.","Speculative demand for money rises with interest rates.","M1 includes time deposits of banks.","RBI buying securities reduces money supply."]),
8: (["Comparative advantage explains gains from trade even when one country is better at everything.","An ad valorem tariff is a percentage of value.","Anti-dumping duties counter below-cost exports.","WTO replaced GATT as an institution in 1995.","Depreciation of the rupee makes exports cheaper abroad."],
    ["Absolute advantage was given by Ricardo.","A quota is a tax on imports.","WTO was set up in 1947.","Depreciation of the rupee makes imports cheaper.","Heckscher–Ohlin theory is based on differences in tastes."]),
9: (["NITI Aayog replaced the Planning Commission in 2015.","GST came into force on 1 July 2017.","India adopted LPG reforms in 1991.","Banks were nationalised in 1969 and 1980.","The Competition Act, 2002 replaced the MRTP Act."],
    ["GST was introduced in 2010.","The Planning Commission was set up in 1991.","FERA replaced FEMA in 1999.","The first Five Year Plan began in 1966.","Banks were privatised in 1969."]),
0: (["Business Economics applies economic theory to business decisions.","Scarcity makes choice necessary.","Opportunity cost is the value of the next best alternative.","A mixed economy has both public and private sectors."],
    ["Business Economics ignores economic theory.","Free goods are scarce.","Normative economics deals only with facts.","Socialist economies rely mainly on the price mechanism."]),
}

def stmt_item(r, ci):
    T, F = TS[ci]
    if r.random() < 0.5:
        t = r.choice(T); fs = r.sample(F, 3)
        return Q(CH[ci], P4, "Which of the following statements is correct?", pick(r, t, fs), f"Correct: {t}", "std")
    f = r.choice(F); ts = r.sample(T, 3)
    return Q(CH[ci], P4, "Which of the following statements is NOT correct?", pick(r, f, ts), f"Incorrect statement: {f}", "std")

def stmt_multi(r, ci):
    T, F = TS[ci]
    k = r.choice([2, 3]); ts = r.sample(T, k); fs = r.sample(F, 4 - k); allst = ts + fs; r.shuffle(allst)
    lab = "ABCD"; good = [lab[i] for i, s in enumerate(allst) if s in ts]
    corr = (", ".join(good[:-1]) + " and " + good[-1]) + " only" if len(good) > 1 else good[0] + " only"
    import itertools
    cands = []
    for n in (2, 3):
        for c in itertools.combinations(lab, n):
            s = (", ".join(c[:-1]) + " and " + c[-1]) + " only"
            if s != corr: cands.append(s)
    r.shuffle(cands)
    body = "\n".join(f"{lab[i]}. {s}" for i, s in enumerate(allst))
    return Q(CH[ci], P4, "Consider the following statements:\n" + body + "\nWhich of these are correct?", pick(r, corr, cands[:3]), "Correct statements: " + "; ".join(ts), "adv")

# ---------- numerical templates ----------
def n_elast_pct(r):
    dp = r.choice([5, 10, 20, 25]); e = r.choice([0.4, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5]); dq = dp * e
    kind = "elastic" if e > 1 else ("unitary elastic" if e == 1 else "inelastic")
    return Q(CH[1], P4, f"When the price of a good rises by {dp}%, its quantity demanded falls by {fmt(dq)}%. The price elasticity of demand is:",
             pick(r, fmt(e), [fmt(dp / dq), fmt(e + 0.5), fmt(dq), fmt(e / 2)]), f"Ed = %ΔQ/%ΔP = {fmt(dq)}/{dp} = {fmt(e)} ({kind}).", "easy")

def n_elast_point(r):
    P, Q0 = r.choice([10, 20, 25, 40, 50]), r.choice([100, 200, 400, 500, 1000]); dP = r.choice([2, 5, 10]); dQ = r.choice([10, 20, 40, 50, 100])
    e = Fraction(dQ, dP) * Fraction(P, Q0)
    return Q(CH[1], P4, f"Price falls from ₹{P} to ₹{P-dP} and quantity demanded rises from {Q0} to {Q0+dQ} units. Price elasticity of demand (proportionate method) is:",
             pick(r, fmt(float(e)), [fmt(float(Fraction(dP, dQ) * Fraction(Q0, P))), fmt(float(e) + 0.5), fmt(float(Fraction(dQ, dP))), fmt(float(e) * 2)]), f"Ed = (ΔQ/ΔP) × (P/Q) = ({dQ}/{dP}) × ({P}/{Q0}) = {fmt(float(e))}.")

def n_elast_arc(r):
    P1, P2 = r.choice([(10, 8), (20, 15), (12, 10), (50, 40), (6, 4)]); Q1, Q2 = r.choice([(100, 120), (40, 60), (200, 260), (30, 50), (500, 600)])
    e = abs((Q2 - Q1) / (Q2 + Q1)) / abs((P2 - P1) / (P2 + P1))
    return Q(CH[1], P4, f"When price changes from ₹{P1} to ₹{P2}, demand changes from {Q1} to {Q2} units. The arc elasticity of demand is:",
             pick(r, f"{e:.2f}", [f"{abs((Q2-Q1)/Q1)/abs((P2-P1)/P1):.2f}", f"{1/e:.2f}", f"{e+0.3:.2f}", f"{e/2:.2f}"]), f"Arc Ed = [ΔQ/(Q₁ + Q₂)] ÷ [ΔP/(P₁ + P₂)] = {e:.2f}.", "adv")

def n_income_el(r):
    Y1, Y2 = r.choice([(20000, 25000), (10000, 12000), (40000, 50000), (30000, 36000)]); Q1 = r.choice([10, 20, 50, 100]); g = r.choice([-0.1, 0.05, 0.1, 0.3, 0.5]); Q2 = round(Q1 * (1 + g))
    if Q2 == Q1: Q2 = Q1 + 1
    e = ((Q2 - Q1) / Q1) / ((Y2 - Y1) / Y1)
    kind = "inferior" if e < 0 else ("luxury" if e > 1 else "normal necessity")
    return Q(CH[1], P4, f"When a consumer's income rises from ₹{Y1:,} to ₹{Y2:,}, her purchase of a good changes from {Q1} to {Q2} units. Income elasticity of demand is:",
             pick(r, f"{e:.2f}", [f"{-e:.2f}", f"{1/e:.2f}" if e else "1.00", f"{e+0.5:.2f}", f"{e*2:.2f}"]), f"Ey = %ΔQ/%ΔY = {(Q2-Q1)/Q1*100:.1f}%/{(Y2-Y1)/Y1*100:.1f}% = {e:.2f} — a {kind} good.")

def n_cross(r):
    dpy = r.choice([10, 20, 25]); dqx = r.choice([-15, -10, 5, 10, 20, 30]); e = dqx / dpy
    rel = "substitutes" if e > 0 else "complements"
    return Q(CH[1], P4, f"A {dpy}% rise in the price of good Y changes the demand for good X by {dqx:+d}%. The cross elasticity and the relation between X and Y are:",
             pick(r, f"{e:.2f}, {rel}", [f"{-e:.2f}, {'complements' if e>0 else 'substitutes'}", f"{e:.2f}, {'complements' if e>0 else 'substitutes'}", f"{dpy/dqx:.2f}, {rel}", "0.00, unrelated goods"]), f"Exy = %ΔQx/%ΔPy = {dqx}/{dpy} = {e:.2f}; {'positive → substitutes' if e>0 else 'negative → complements'}.")

def n_cs(r):
    w = [r.randint(40, 60), r.randint(30, 39), r.randint(22, 29), r.randint(15, 21)]; p = r.randint(14, 20)
    bought = [x for x in w if x >= p]; cs = sum(x - p for x in bought)
    return Q(CH[1], P4, f"A consumer is willing to pay ₹{w[0]}, ₹{w[1]}, ₹{w[2]} and ₹{w[3]} for the 1st to 4th units of a good. The market price is ₹{p}. Consumer surplus is:",
             pick(r, rup(cs), [rup(sum(w)), rup(sum(w) - 4 * p + 5), rup(cs - p), rup(p * len(bought))]), f"She buys {len(bought)} units; CS = Σ(willingness − price) = ₹{cs}.")

def n_tu_mu(r):
    tu = [0]; mus = []
    m = r.randint(18, 30)
    for i in range(5): mm = m - i * r.randint(3, 6); mus.append(mm); tu.append(tu[-1] + mm)
    k = r.randint(2, 5)
    return Q(CH[1], P4, f"Total utility from 1 to 5 units is {', '.join(map(str, tu[1:]))}. Marginal utility of unit {k} is:",
             pick(r, str(mus[k - 1]), [str(tu[k]), str(mus[k - 2]), str(tu[k] // k), str(mus[k - 1] + 2)]), f"MU = TU{k} − TU{k-1} = {tu[k]} − {tu[k-1]} = {mus[k-1]}.", "easy")

def n_cost(r):
    tfc = r.choice([100, 200, 300, 500]); q = r.randint(4, 10); avc = r.randint(10, 40); tvc = avc * q; tc = tfc + tvc
    kind = r.choice(["AFC", "AC", "TVC"])
    if kind == "AFC": v = Fraction(tfc, q); ex = f"AFC = TFC/Q = {tfc}/{q} = {fmt(v)}."; w = [fmt(Fraction(tc, q)), fmt(avc), fmt(tfc)]
    elif kind == "AC": v = Fraction(tc, q); ex = f"AC = TC/Q = ({tfc} + {tvc})/{q} = {fmt(v)}."; w = [fmt(Fraction(tfc, q)), fmt(avc), fmt(tc)]
    else: v = tvc; ex = f"TVC = AVC × Q = {avc} × {q} = {tvc}."; w = [fmt(tc), fmt(tfc), fmt(avc + q)]
    return Q(CH[2], P4, f"A firm's total fixed cost is ₹{tfc} and average variable cost is ₹{avc} at an output of {q} units. Its {kind} is:", pick(r, "₹" + fmt(v), ["₹" + x for x in w]), ex, "easy")

def n_mc(r):
    tc = [r.randint(100, 200)]; q = r.randint(2, 5)
    for i in range(6): tc.append(tc[-1] + r.randint(10, 40))
    v = tc[q] - tc[q - 1]
    return Q(CH[2], P4, f"Total cost at output 0 to 6 units is ₹{', '.join(map(str, tc))}. The marginal cost of unit {q} is:",
             pick(r, rup(v), [rup(tc[q]), rup(round(tc[q] / q, 2)), rup(tc[q] - tc[0]), rup(tc[q + 1] - tc[q]) if tc[q + 1] - tc[q] != v else rup(v + 5)]), f"MC = TC{q} − TC{q-1} = {tc[q]} − {tc[q-1]} = ₹{v}.", "easy")

def n_ap_mp(r):
    tp = [0]; q = r.randint(2, 5)
    for i in range(6): tp.append(tp[-1] + r.randint(4, 20))
    kind = r.choice(["MP", "AP"])
    if kind == "MP": v = tp[q] - tp[q - 1]; ex = f"MP = TP{q} − TP{q-1} = {v}."; w = [fmt(Fraction(tp[q], q)), str(tp[q]), str(v + 3)]
    else: v = Fraction(tp[q], q); ex = f"AP = TP/L = {tp[q]}/{q} = {fmt(v)}."; w = [str(tp[q] - tp[q - 1]), str(tp[q]), fmt(v + 2)]
    return Q(CH[2], P4, f"Total product with 1 to 6 workers is {', '.join(map(str, tp[1:]))}. The {kind} of worker {q} is:", pick(r, fmt(v) if not isinstance(v, int) else str(v), w), ex, "easy")

def n_mr_ar(r):
    ar = r.choice([20, 30, 40, 50, 60]); e = r.choice([2, 3, 4, 5, 1.5]); mr = ar * (1 - 1 / e)
    return Q(CH[3], P4, f"Average revenue is ₹{ar} and price elasticity of demand is {fmt(e)}. Marginal revenue is:", pick(r, rup(mr), [rup(ar * (1 + 1 / e)), rup(ar / e), rup(ar), rup(ar * e)]), f"MR = AR(1 − 1/e) = {ar}(1 − 1/{fmt(e)}) = ₹{fmt(mr)}.")

def n_tr(r):
    P = [r.randint(40, 60)]; q = r.randint(2, 5)
    for i in range(5): P.append(P[-1] - r.randint(2, 6))
    tr = [ (i + 1) * P[i] for i in range(6)]; mr = tr[q - 1] - tr[q - 2]
    return Q(CH[3], P4, f"A firm sells 1, 2, 3, 4, 5, 6 units at prices ₹{', '.join(map(str, P))} respectively. The marginal revenue from unit {q} is:",
             pick(r, rup(mr), [rup(P[q - 1]), rup(tr[q - 1]), rup(mr + 5), rup(round(tr[q - 1] / q))]), f"TR{q} = {q} × {P[q-1]} = {tr[q-1]}; TR{q-1} = {tr[q-2]}; MR = ₹{mr}.")

def n_shutdown(r):
    avc = r.randint(20, 40); ac = avc + r.randint(5, 15); p = r.choice([avc - 3, avc + 2, ac + 3])
    if p < avc: ans = "Shut down, since price is below minimum AVC"
    elif p < ac: ans = "Continue production, covering variable costs and part of fixed costs"
    else: ans = "Continue production and earn supernormal profit"
    opts = ["Shut down, since price is below minimum AVC", "Continue production, covering variable costs and part of fixed costs", "Continue production and earn supernormal profit", "Shut down, since price is below minimum AC"]
    wr = [o for o in opts if o != ans]
    return Q(CH[3], P4, f"A perfectly competitive firm has minimum AVC = ₹{avc} and minimum AC = ₹{ac}. If the market price is ₹{p}, in the short run the firm should:", pick(r, ans, wr), "Compare price with minimum AVC (shutdown point) and minimum AC (break-even point).", "adv")

def n_multiplier(r):
    mpc = r.choice([0.5, 0.6, 0.75, 0.8, 0.9]); di = r.choice([100, 200, 500, 1000]); k = 1 / (1 - mpc)
    kind = r.choice(["k", "dy"])
    if kind == "k": return Q(CH[4], P4, f"If MPC = {mpc}, the investment multiplier is:", pick(r, fmt(k), [fmt(1 / mpc), fmt(1 - mpc), fmt(k + 1), fmt(mpc * 10)]), f"k = 1/(1 − MPC) = 1/{fmt(1-mpc)} = {fmt(k)}.", "easy")
    return Q(CH[4], P4, f"With MPC = {mpc}, investment rises by ₹{di} crore. The increase in national income is:", pick(r, f"₹{fmt(di*k)} crore", [f"₹{fmt(di/mpc)} crore", f"₹{fmt(di*mpc)} crore", f"₹{fmt(di*(k+1))} crore", f"₹{di} crore"]), f"ΔY = k × ΔI = {fmt(k)} × {di} = ₹{fmt(di*k)} crore.")

def n_mps(r):
    y1, y2 = r.choice([(1000, 1200), (2000, 2500), (500, 700)]); c1 = int(y1 * r.choice([0.7, 0.8, 0.9])); mpc = r.choice([0.6, 0.75, 0.8]); c2 = int(c1 + mpc * (y2 - y1))
    mps = 1 - (c2 - c1) / (y2 - y1)
    return Q(CH[4], P4, f"When income rises from ₹{y1} to ₹{y2}, consumption rises from ₹{c1} to ₹{c2}. The MPS is:", pick(r, fmt(mps), [fmt(1 - mps), fmt(1 - c2 / y2), fmt(c2 / y2), fmt(mps + 0.1)]), f"MPC = ΔC/ΔY = {c2-c1}/{y2-y1} = {fmt(1-mps)}; MPS = 1 − MPC = {fmt(mps)}.")

def n_eq_income(r):
    a = r.choice([50, 100, 150, 200]); b = r.choice([0.5, 0.6, 0.75, 0.8]); I = r.choice([50, 100, 150, 200]); y = (a + I) / (1 - b)
    return Q(CH[4], P4, f"In a two-sector economy, C = {a} + {b}Y and investment I = {I}. Equilibrium income is:", pick(r, fmt(y), [fmt((a + I) / b), fmt(a + I), fmt(y * b), fmt((a + I) * (1 + b))]), f"Y = C + I ⇒ Y = ({a} + {I})/(1 − {b}) = {fmt(y)}.")

def n_ni(r):
    gdp = r.randint(800, 2000) * 10; dep = r.randint(50, 150) * 2; nfia = r.randint(-60, 60); nit = r.randint(60, 200)
    kind = r.choice(["NNPfc", "GNPmp", "NDPfc"])
    if kind == "NNPfc": v = gdp - dep + nfia - nit; ex = f"NNPfc = GDPmp − Dep + NFIA − NIT = {v}."
    elif kind == "GNPmp": v = gdp + nfia; ex = f"GNPmp = GDPmp + NFIA = {v}."
    else: v = gdp - dep - nit; ex = f"NDPfc = GDPmp − Dep − NIT = {v}."
    return Q(CH[4], P4, f"GDP at market price = ₹{gdp:,} crore, depreciation = ₹{dep} crore, net factor income from abroad = {'₹' + str(nfia) if nfia >= 0 else '−₹' + str(-nfia)} crore, net indirect taxes = ₹{nit} crore. {kind[:3]} at {'factor cost' if kind.endswith('fc') else 'market price'} is:",
             pick(r, f"₹{v:,} crore", [f"₹{gdp-dep+nfia+nit:,} crore", f"₹{gdp+dep+nfia-nit:,} crore", f"₹{gdp-nfia:,} crore", f"₹{gdp-dep:,} crore"]), ex)

def n_mm(r):
    crr = r.choice([0.04, 0.05, 0.1, 0.2, 0.25]); dep = r.choice([100, 500, 1000, 2000])
    kind = r.choice(["mult", "credit"])
    if kind == "mult": return Q(CH[7], P4, f"If the required reserve ratio is {fmt(crr*100)}% and the public holds no currency, the money multiplier is:", pick(r, fmt(1 / crr), [fmt(crr * 100), fmt(1 - crr), fmt(1 / crr + 1), fmt(1 / (1 - crr))]), f"m = 1/r = 1/{crr} = {fmt(1/crr)}.", "easy")
    return Q(CH[7], P4, f"A bank receives a fresh deposit of ₹{dep:,}. With a reserve ratio of {fmt(crr*100)}%, the maximum total deposits the banking system can create are:", pick(r, rup(dep / crr), [rup(dep * crr), rup(dep / crr - dep), rup(dep * (1 - crr)), rup(dep * 2)]), f"Total deposits = initial deposit × 1/r = {dep:,} × {fmt(1/crr)} = ₹{fmt(dep/crr)}.")

def n_mm_c(r):
    c = r.choice([0.2, 0.25, 0.5]); rr = r.choice([0.1, 0.2, 0.25]); m = (1 + c) / (c + rr)
    return Q(CH[7], P4, f"Currency–deposit ratio = {c} and reserve–deposit ratio = {rr}. The money multiplier is:", pick(r, f"{m:.2f}", [f"{1/rr:.2f}", f"{1/(c+rr):.2f}", f"{(1+rr)/(c+rr):.2f}", f"{m+1:.2f}"]), f"m = (1 + c)/(c + r) = {1+c}/{c+rr} = {m:.2f}.", "adv")

def n_fisher(r):
    M = r.choice([1000, 2000, 5000]); V = r.choice([4, 5, 6, 8]); T = r.choice([1000, 2000, 4000, 5000]); P = M * V / T
    return Q(CH[7], P4, f"Using MV = PT, if M = ₹{M:,}, V = {V} and T = {T:,} units, the price level P is:", pick(r, rup(P), [rup(T / (M * V)), rup(M * V), rup(P * 2), rup(M / T)]), f"P = MV/T = {M}×{V}/{T} = ₹{fmt(P)}.", "easy")

def n_deficit(r):
    rr = r.randint(250, 500) * 10; nd = r.randint(20, 60) * 10; ip = r.randint(100, 300) * 10; te = rr + nd + ip + r.randint(20, 150) * 10
    fd = te - rr - nd; pd = fd - ip
    kind = r.choice(["fd", "pd"])
    v = fd if kind == "fd" else pd
    return Q(CH[6], P4, f"Total expenditure = ₹{te:,} crore, revenue receipts = ₹{rr:,} crore, non-debt capital receipts = ₹{nd:,} crore, interest payments = ₹{ip:,} crore. The {'fiscal' if kind=='fd' else 'primary'} deficit is:",
             pick(r, f"₹{v:,} crore", [f"₹{te-rr:,} crore", f"₹{fd+ip:,} crore" if kind=='pd' else f"₹{pd:,} crore", f"₹{te-nd:,} crore", f"₹{v+nd:,} crore"]), f"Fiscal deficit = TE − RR − non-debt capital receipts = ₹{fd:,} crore; primary deficit = FD − interest = ₹{pd:,} crore.")

def n_real_gdp(r):
    nom = r.randint(100, 400) * 10; defl = r.choice([110, 120, 125, 150, 160, 200]); real = nom * 100 / defl
    return Q(CH[4], P4, f"Nominal GDP is ₹{nom:,} crore and the GDP deflator is {defl}. Real GDP is:", pick(r, f"₹{fmt(real)} crore", [f"₹{fmt(nom*defl/100)} crore", f"₹{fmt(nom-defl)} crore", f"₹{fmt(real+50)} crore", f"₹{nom:,} crore"]), f"Real GDP = Nominal GDP × 100/deflator = {fmt(real)}.")

def n_tariff(r):
    price = r.choice([200, 500, 800, 1000]); rate = r.choice([5, 10, 15, 20]); units = r.choice([100, 200, 500])
    spec = r.choice([20, 50, 100])
    kind = r.choice(["adv", "comp"])
    if kind == "adv": v = price * rate / 100 * units; q = f"An ad valorem tariff of {rate}% is levied on {units} units imported at ₹{price} each. Total duty is:"; ex = f"{rate}% × {price} × {units} = ₹{fmt(v)}."
    else: v = (price * rate / 100 + spec) * units; q = f"A compound tariff of {rate}% ad valorem plus ₹{spec} per unit is levied on {units} units imported at ₹{price} each. Total duty is:"; ex = f"({rate}% × {price} + {spec}) × {units} = ₹{fmt(v)}."
    return Q(CH[8], P4, q, pick(r, rup(v), [rup(price * units), rup(v / units), rup(v + spec * units), rup(v * 1.1)]), ex)

N_GENS = [n_elast_pct, n_elast_point, n_elast_arc, n_income_el, n_cross, n_cs, n_tu_mu, n_cost, n_mc, n_ap_mp, n_mr_ar, n_tr, n_shutdown, n_multiplier, n_mps, n_eq_income, n_ni, n_mm, n_mm_c, n_fisher, n_deficit, n_real_gdp, n_tariff]

def direct_items(r):
    out = []
    for ci, q, a, w, ex in D + ECO_MORE:
        out.append(Q(CH[ci], P4, q, pick(r, a, w), ex, "easy" if len(q) < 60 else "std"))
    return out

# target chapter weights for a 100-question paper (sums to 100)
WEIGHT = [8, 14, 12, 14, 12, 6, 10, 10, 8, 6]

def build_all(n_practice=250, n_papers=10, seed=40):
    """Returns practice list and list of papers. Direct items are spread so none repeats."""
    r = random.Random(seed); seen = set()
    directs = direct_items(r); r.shuffle(directs)
    by_ch = {i: [d for d in directs if d["chap"] == CH[i]] for i in range(10)}
    def take_direct(ci):
        lst = by_ch[ci]
        while lst:
            d = lst.pop()
            k = d["q"] + "|" + d["o"][d["a"]]
            if k not in seen: seen.add(k); return d
        return None
    def gen_for(ci):
        # numeric for this chapter if available, else statement item
        nums = [g for g in N_GENS if g(random.Random(0))["chap"] == CH[ci]]
        for _ in range(200):
            roll = r.random()
            if nums and roll < 0.55: q = r.choice(nums)(r)
            elif roll < 0.8 or ci not in TS: q = stmt_item(r, ci)
            else: q = stmt_multi(r, ci)
            key = q["q"] + "|" + q["o"][q["a"]]
            if key in seen: continue
            seen.add(key); return q
        raise RuntimeError("exhausted " + CH[ci])
    def make(count_by_ch, direct_share):
        out = []
        for ci, cnt in enumerate(count_by_ch):
            nd = round(cnt * direct_share)
            for _ in range(cnt):
                q = take_direct(ci) if nd > 0 else None
                if q: nd -= 1
                else: q = gen_for(ci)
                out.append(q)
        return out
    practice = make([round(w * n_practice / 100) for w in WEIGHT], 0.3)
    papers = [make(WEIGHT, 0.3) for _ in range(n_papers)]
    for lst in [practice] + papers:
        for q in lst:
            corr = q["o"][q["a"]]; o = q["o"][:]; r.shuffle(o); q["o"] = o; q["a"] = o.index(corr)
    return practice, papers
