// All copy comes from "Digisrupt Technologies - Website Copy.docx". Each body is an array of paragraphs.
export const industries = [
  ['Flour and Grain Milling', ['Running a mill involves keeping a close eye on grain purchases, weighbridge records, intake, production, yields, finished flour, packaging and dispatch.', 'Small discrepancies at different stages can add up to significant losses.', 'We help milling businesses keep better records of grain received, quantities processed, production output, stock and sales.']],
  ['Animal Feed Production', ['Feed manufacturers work with different raw materials, formulations, production batches and finished products.', 'Managing these processes requires accurate records of ingredients, quantities used, production output, packaging and stock.', 'We help feed producers keep track of materials and finished products, monitor production and manage orders and deliveries.']],
  ['Food Processing', ['Food processing businesses often handle multiple ingredients, production stages, packaging requirements and finished products.', 'They need to know what materials are available, what has gone into production, what has been produced and what is ready for sale.', 'We help connect these activities so that production, stock and sales records are easier to manage and reconcile.']],
  ['Agricultural Processing', ['Businesses processing agricultural products deal with changing raw material quantities, different grades, processing losses and varying finished-product yields.', 'Accurate records are important from the time produce is received to the time finished products are sold.', 'We help these businesses track purchases, intake, processing, output, stock and sales.']],
  ['Steel Manufacturing', ['Steel manufacturers manage raw materials, production processes, work-in-progress, finished products and dispatch. They also need to account for material consumption, production yields and scrap.', 'We help steel businesses track materials through production, manage stock and maintain clearer records of orders, output and deliveries.']],
  ['Cement Manufacturing', ['Cement production involves managing large volumes of raw materials, fuel, production output, packaging and bulk dispatch.', 'We help cement manufacturers keep track of material consumption, production quantities, finished stock and deliveries, giving management better visibility across the operation.']],
  ['Pharmaceutical Manufacturing', ['Pharmaceutical manufacturers work with controlled raw materials, precise formulations, production batches, quality checks and strict traceability requirements.', "We help manage the business processes and records around procurement, inventory, production, batch tracking and distribution, with solutions designed to support the company's regulatory and quality requirements."]],
  ['Vehicle Assembly', ['Vehicle assembly involves coordinating components from multiple suppliers, production stages, assembly records and finished vehicles.', 'We help businesses manage component inventory, procurement, production progress, stock and dispatch, making it easier to account for materials and monitor operations.']],
]
// image file names in /public/img, same order as `industries`
export const industryImg = ['milling', 'feed', 'food', 'agri', 'steel', 'cement', 'pharma', 'vehicle']
// Google Calendar appointment schedule URL (Calendar > Create > Appointment schedule > Share > Embed/Link)
export const CAL_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1SoI_mXmdA18IisQb4UdV_6tZoe39pSY9kdp62KbbQBYCsQraASggQhnxSpznrrgxGOzd4hzPQ?gv=true' // embeddable form of the short link below
export const CAL_LINK = 'https://calendar.app.google/ZotFaXGCsUnk3LDN9'
export const problems = [
  ['Raw materials', 'You bought 100 tonnes of raw material. Where did it all go?', "How much went into production? How much was wasted? How much should be left? You shouldn't have to guess."],
  ['Stock', 'The stock report says one thing. The storekeeper says another.', "And now someone has to stop what they're doing and spend half the day figuring out which number is right."],
  ['Management', 'You have a factory manager. So why are you still managing the factory?', "You hired people to handle the day-to-day. You shouldn't have to keep calling them to find out whether things are being done."],
  ['Cash', "Sales are good. But where's the money?", "Goods have been dispatched, invoices have been raised, and customers are taking their time paying. Meanwhile, you're trying to figure out how much money the business actually has."],
]
export const track = ['What comes into the factory', 'What goes into production', 'What comes out', "What's in stock", "What's been sold and delivered", 'Who owes you money', "Where things aren't adding up"]
export const solutions = [
  ['Know where your materials are going', ['You buy raw materials, but how much is actually being used in production? How much is left? Are the figures in the stores matching what is physically there?', 'We help you keep track of materials from the time they arrive, through production, until they become finished goods.', 'This makes it easier to spot unexplained losses, understand material usage and make better purchasing decisions.']],
  ['Understand your production', ["You need to know what your factory is producing, how much material is being used and what is coming out of each production run.", 'We help you record production and compare what went in with what came out. This gives management a clearer view of production quantities, yields and wastage.', "When something doesn't add up, you have records to investigate it."]],
  ['Keep stock figures accurate', ["Stock problems affect the whole business. You may purchase materials you already have, promise goods that aren't available, or discover a shortage when an order is ready to go.", 'We help connect stock movements to the work being done across the business, so purchases, production and dispatch are properly recorded.', 'Your team spends less time reconciling different figures, and you have a better basis for decisions.']],
  ['Make sure orders and deliveries are accounted for', ['Every order should be followed through to delivery and invoicing.', "We help businesses keep track of customer orders, goods dispatched, invoices and payments, making it easier to identify deliveries that haven't been invoiced and customers who haven't paid.", 'You can see what has been sold, what has gone out and what money is still owed.']],
  ['Get reliable information from your managers', ["You shouldn't have to call several people to find out how the business is doing.", 'We help put the information management needs in one place, with clear records and reports on the areas that matter.', "Whether you're at the factory or away, you can get a better picture of production, stock, sales and finances, and know where to look when something needs attention."]],
  ['Software that fits the way your factory works', ['No two manufacturing businesses operate in exactly the same way.', 'We first look at how your business works, where information is being lost or delayed, and what management needs to know. From there, we recommend the right approach.', "That may involve implementing an existing business system, adapting software to your processes, or developing a custom solution where existing software doesn't meet your needs.", 'The goal is to solve the problems that are costing your business time and money.']],
]
export const contact = {
  phone: '(+254) 111481958',
  email: 'contact@digisrupt.com',
  social: [
    ['WhatsApp', 'https://alvo.chat/4vmY'],
    ['Facebook', 'https://www.facebook.com/profile.php?id=61555059445465'],
    ['Instagram', 'https://www.instagram.com/digisrupt_technologies/'],
  ],
}
// Sample figures shown on the laptop dashboard (illustrative, in $M by month).
export const finance = [
  ['Total Revenue', '$20,001,000.00', 'All posted GL revenue accounts'],
  ['Total Sales', '$20,001,000.00', 'Sales revenue + transport recovered (4000-4070)'],
  ['Total Payments', '$16,601,160.00', 'Confirmed customer payments'],
  ['Total Expenses', '$4,019,008.47', 'All posted GL expense accounts'],
  ['Operating Expenses', '$133,401.47', 'Operating expenses on the income statement (7000s)'],
  ['Cost of Production', '$3,885,607.00', 'Cost of goods sold + production costs (5000s and 6000s)'],
  ['Total Profit', '$15,981,991.53', 'GL revenue − GL expenses'],
]
export const monthly = {
  revenue: [1.0, 1.2, 1.1, 1.4, 1.4, 1.6, 1.6, 1.8, 1.9, 2.0, 2.2, 2.8],
  payments: [0.8, 1.0, 0.9, 1.2, 1.1, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 2.3],
  expenses: [0.25, 0.28, 0.26, 0.31, 0.3, 0.34, 0.33, 0.36, 0.38, 0.4, 0.42, 0.39],
}
