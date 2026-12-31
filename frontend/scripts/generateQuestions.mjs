import fs from 'node:fs'
import path from 'node:path'

const topics = [
  {
    topic: 'Fiduciary Duties',
    principle: 'A fiduciary must act loyally, impartially, prudently, and in the beneficiary’s interest.',
    prompts: [
      'A trustee may sell a family heirloom. Which action best reflects loyalty?',
      'Two beneficiaries disagree over an investment. What should the fiduciary do first?',
      'A beneficiary receives less information than another beneficiary. What is correct?',
      'A co-beneficiary offers payment for favorable treatment. What should happen?',
      'A fiduciary is choosing among uses of estate property. Which approach is best?',
      'A beneficiary asks for the reasons behind a discretionary decision. What should the fiduciary provide?',
      'A fiduciary discovers an earlier decision benefited one family member disproportionately. What is required?',
      'A personal relationship could influence estate administration. How should the fiduciary proceed?',
      'A beneficiary asks for special treatment outside the governing plan. What is appropriate?',
      'Two asset-management proposals are reasonable. Which consideration should control?',
    ],
    correct: [
      'Document beneficiary interests and follow the governing instrument.',
      'Review the governing terms and obtain independent advice when significant.',
      'Provide accurate material information consistently within valid confidentiality limits.',
      'Decline the payment and disclose the conflict under applicable procedures.',
      'Choose the option supported by the governing terms and beneficiary interests.',
      'Explain the decision, records, and limitations clearly and honestly.',
      'Disclose the conflict, document a remedy, and seek required authorization.',
      'Disclose the relationship or recuse and apply an objective standard.',
      'Decline the special treatment and apply the governing terms consistently.',
      'Compare prudence, cost, risk, and purpose for the estate or trust.',
    ],
    wrong: [
      'Approve the request before reviewing the governing document.',
      'Keep the decision private to avoid delay.',
      'Choose whichever party has the closest relationship.',
      'Accept the payment and document it only after the sale.',
      'Act for personal convenience and explain it later.',
      'Delegate the final decision without any oversight.',
    ],
  },
  {
    topic: 'Conflicts of Interest',
    principle: 'A conflict must be disclosed and addressed so personal interests do not override beneficiary interests.',
    prompts: [
      'A fiduciary owns stock in a company that may benefit from an estate purchase. What is correct?',
      'A relative is the only qualified contractor for a trust repair. How should the fiduciary proceed?',
      'A beneficiary proposes selling property to the fiduciary at a discount. What should occur first?',
      'A fiduciary receives a gift for recommending a financial adviser. What is required?',
      'A fiduciary may hire a business owned by a close friend. Which action is safest?',
      'A fiduciary also represents a creditor of the estate. What step is essential?',
      'An attorney offers a referral fee to the fiduciary. How should it be handled?',
      'A fiduciary receives an offer to sell trust assets through a personally owned company. What is appropriate?',
      'A family dispute makes neutral action difficult. What is the best next step?',
      'A decision may benefit a household member. What should happen?',
    ],
    correct: [
      'Disclose the ownership interest and obtain required approval or guidance.',
      'Solicit comparable bids and disclose the relationship before selection.',
      'Reject or disclose the private benefit and obtain independent valuation and authorization.',
      'Decline or disclose the gift and avoid influence from it.',
      'Document the market process and disclose the relationship before contracting.',
      'Identify the dual role, disclose it, and avoid using estate information for the creditor.',
      'Decline undisclosed compensation and use a transparent fee arrangement.',
      'Avoid self-dealing unless full disclosure and applicable authorization are obtained.',
      'Document neutrality and obtain impartial advice or court approval when needed.',
      'Disclose the benefit and recuse or seek approval for the decision.',
    ],
    wrong: [
      'Proceed quickly to preserve the lower price.',
      'Use the relationship as a substitute for competitive bids.',
      'Keep the gift because it came after the recommendation.',
      'Permit the purchase if no beneficiary objects immediately.',
      'Hide the dual role from the estate accountant.',
      'Use personal authority to avoid court review.',
    ],
  },
  {
    topic: 'Trust Administration',
    principle: 'A trustee follows the governing instrument and maintains accurate, reliable records.',
    prompts: [
      'The trust’s distribution date is unclear. Where should the trustee look first?',
      'A trust permits discretionary distributions but gives no list of factors. What should happen?',
      'The trust bank account does not match the trustee’s statement. What is next?',
      'A successor trustee receives assets without complete records. What should happen first?',
      'A beneficiary alleges a distribution ignored the trust terms. What is correct?',
      'A trustee wants to change a distribution plan. Which requirement matters most?',
      'A trust instrument is silent about a routine expense. What should guide the decision?',
      'A new trustee discovers unrecorded prior distributions. What should the trustee do?',
      'A trust owns assets with mixed beneficiary interests. What should the trustee maintain?',
      'A trust provision conflicts with a later amendment. How should the trustee proceed?',
    ],
    correct: [
      'Consult the trust instrument and any valid amendments.',
      'Apply the purpose and terms consistently and document the discretion.',
      'Reconcile the account and investigate each discrepancy.',
      'Secure and inventory assets and document the assumption of duties.',
      'Review the terms and records and provide an accurate explanation or accounting.',
      'Follow governing amendments and required consent procedures.',
      'Use applicable law, reasonableness, and the trust purpose while documenting the choice.',
      'Record the distributions and investigate their authority.',
      'A clear allocation, valuation, and decision record for each asset.',
      'Determine the valid hierarchy and obtain legal guidance if unclear.',
    ],
    wrong: [
      'Use the beneficiary’s latest request as the controlling term.',
      'Delay reconciliation until an audit is requested.',
      'Change the amendment to match the original provision.',
      'Delete incomplete historical records.',
      'Use a discretionary payment as a substitute for the governing terms.',
      'Distribute assets before verifying ownership.',
    ],
  },
  {
    topic: 'Estate Administration',
    principle: 'An estate representative identifies assets, pays valid obligations, accounts, and distributes under authority.',
    prompts: [
      'An estate representative discovers an unknown creditor claim. What should occur next?',
      'A will directs distribution before debts are paid. How should the representative proceed?',
      'The decedent owned property jointly with another person. What should be done?',
      'A personal item cannot be located during inventory. What is correct?',
      'An estate deadline may prevent a timely creditor response. What should happen?',
      'A will and later codicil name different heirs for the same item. What is needed?',
      'A beneficiary requests an advance from the estate. What should control?',
      'Estate assets are insufficient for planned distributions. How should this be handled?',
      'A tax notice arrives after distribution. What should the representative do?',
      'An estate representative plans to sell real property. What is normally required?',
    ],
    correct: [
      'Evaluate and reserve for valid claims under probate procedure.',
      'Pay valid debts and follow estate priority before distributing.',
      'Determine ownership and include only the decedent’s probate interest.',
      'Investigate, document the effort, and report the item accurately.',
      'Calendar and follow required notices and filing procedures promptly.',
      'Review the valid will and codicil hierarchy and seek guidance if unclear.',
      'Confirm authority, liquidity, claims, and distribution terms.',
      'Use applicable priority and reduction rules and document each decision.',
      'Maintain reserves and report or amend the estate as required.',
      'Inventory, value, disclose, obtain authority, and document the sale.',
    ],
    wrong: [
      'Pay all heirs before validating claims.',
      'Sell jointly owned property as fully probate property.',
      'Ignore the missing item if no beneficiary asks.',
      'Use one beneficiary’s estimate as the tax notice resolution.',
      'Complete distribution before reviewing title.',
      'Assume the earlier will always controls.',
    ],
  },
  {
    topic: 'Accounting and Records',
    principle: 'A fiduciary keeps complete records and provides accurate, understandable accountings.',
    prompts: [
      'An account statement includes an unclassified transfer. What should the record show?',
      'A fiduciary cannot locate a receipt for a major expense. What is best practice?',
      'A beneficiary asks for transaction detail. How should the fiduciary respond?',
      'Cash and investment accounts do not agree in the annual report. What happens next?',
      'A fiduciary receives a duplicate bank fee. What should the record show?',
      'An accounting omits a small transfer. How should it be corrected?',
      'A receipt has two possible purposes. How should the fiduciary document it?',
      'A fiduciary changes a valuation method. What should the next accounting explain?',
      'A handwritten entry differs from the bank statement. What should guide correction?',
      'A beneficiary disputes a fee. Which record should the fiduciary provide?',
    ],
    correct: [
      'Date, amount, purpose, parties, and supporting document for the transfer.',
      'Investigate, preserve available evidence, and record a transparent explanation.',
      'Provide a complete, accurate account with authorized supporting records.',
      'Reconcile every account and correct discrepancies before reporting.',
      'Document the duplicate, seek recovery, and show the reversal or credit.',
      'Amend or supplement the accounting with a clear correction.',
      'Record the evidence, ambiguity, and reasonable allocation basis.',
      'Prior and new methods, reason, effective date, and resulting values.',
      'The bank record and contemporaneous supporting evidence.',
      'Fee authorization, calculation, service or time record, and payment entry.',
    ],
    wrong: [
      'List the transfer as miscellaneous income.',
      'Replace missing evidence with an estimate and no explanation.',
      'Withhold the account until the dispute ends.',
      'Round the accounts without identifying discrepancies.',
      'Delete the fee entry because it was not intended.',
      'Change only the total without explaining the correction.',
    ],
  },
]

const remainingTopics = [
  {
    topic: 'Prudent Management',
    principle: 'A fiduciary makes informed, diversified, and reasonable decisions based on the beneficiary context.',
    prompts: [
      'A concentrated stock position has increased risk. What should the fiduciary consider?',
      'A beneficiary has a short time horizon. What is the prudent approach?',
      'An unusual investment offers high fees and uncertain return. What should happen?',
      'Market value has fallen but the asset remains suitable. What is generally prudent?',
      'A beneficiary request conflicts with risk policy. What should the fiduciary do?',
      'An asset requires expertise the fiduciary lacks. What is appropriate?',
      'Multiple investments have overlapping risk. What should the fiduciary review?',
      'A proposed purchase lacks independent valuation. What should happen first?',
      'A fiduciary inherits a family business. What step should follow?',
      'Liquidity is needed for upcoming distributions. What should guide allocation?',
    ],
    correct: [
      'Assess diversification, purpose, costs, and the beneficiary’s reasonable needs.',
      'Preserve liquidity and align risk with the required distribution schedule.',
      'Investigate risk, fees, and suitability before declining or approving.',
      'Evaluate the long-term purpose rather than reacting only to short-term price.',
      'Explain the risk, follow governing terms, and obtain appropriate guidance.',
      'Retain competent independent advice and supervise the adviser.',
      'Review concentration and correlation across the portfolio.',
      'Obtain a reliable valuation and document the decision.',
      'Secure, value, and assess the business under a prudent plan.',
      'Reserve sufficient liquid assets and allocate the remainder prudently.',
    ],
  },
  {
    topic: 'Confidentiality',
    principle: 'A fiduciary protects private information and uses it only for proper purposes.',
    prompts: [
      'A beneficiary’s medical information appears in estate records. How should it be handled?',
      'A family member asks for another beneficiary’s account balance. What is correct?',
      'A fiduciary uses a private address in an unnecessary report. What should happen?',
      'A public post could reveal estate holdings. What should the fiduciary do?',
      'A professional adviser needs limited account details. What is appropriate?',
      'A media inquiry asks for beneficiary names. How should it be answered?',
      'A household employee has access to trust records. What control is needed?',
      'A data storage account is shared with family. What should the fiduciary do?',
      'A beneficiary authorizes release to an adviser. What should be reviewed first?',
      'A fiduciary receives a subpoena for information. What is the proper response?',
    ],
    correct: [
      'Restrict access and disclose only when needed for a proper purpose.',
      'Protect the balance unless valid authority permits disclosure.',
      'Remove unnecessary identifying information and secure the record.',
      'Use only needed information and avoid public disclosure.',
      'Share the minimum necessary information under a proper engagement.',
      'Decline to disclose identities and route the request through the proper process.',
      'Limit access by role and maintain confidentiality controls.',
      'Use a private, controlled account and remove unrelated access.',
      'Confirm the scope and authorization before releasing records.',
      'Preserve confidentiality while following applicable legal process and seeking advice.',
    ],
  },
  {
    topic: 'Compensation and Expenses',
    principle: 'A fiduciary uses authorized, reasonable compensation and documents expenses.',
    prompts: [
      'A fiduciary plans to set a fee above the customary level. What is required?',
      'A travel expense has no date or purpose. What should be done?',
      'A beneficiary disputes a professional fee. What record should be reviewed?',
      'A fiduciary pays a relative for routine administration. What is essential?',
      'An expense has a personal and estate purpose. How should it be handled?',
      'A fee agreement changes during administration. What must happen?',
      'A fiduciary takes repeated small reimbursements. What should be maintained?',
      'A bill is higher than quoted. What should occur before payment?',
      'A fiduciary seeks compensation for ordinary work. What should control the amount?',
      'A large payment appears to benefit a vendor. How should it be addressed?',
    ],
    correct: [
      'Use the governing terms and provide a reasonable, documented basis.',
      'Investigate and document the purpose or decline unsupported reimbursement.',
      'The engagement, invoice, authorization, and service record.',
      'Disclose the relationship and establish a documented market basis.',
      'Allocate only the documented estate portion and preserve evidence.',
      'Update authorization and communicate the change before relying on it.',
      'A current receipt, purpose, date, and account entry for each reimbursement.',
      'Review the change, support it, and obtain authorization if required.',
      'Applicable authority, time and work records, reasonableness, and local practice.',
      'Disclose the relationship, verify the invoice, and obtain required approval.',
    ],
  },
  {
    topic: 'Communications',
    principle: 'A fiduciary communicates material information truthfully, clearly, and in a timely manner.',
    prompts: [
      'A beneficiary asks whether an asset is for sale. What should the fiduciary do?',
      'The estimated sale price is uncertain. How should it be described?',
      'A major tax issue is under review. What communication is appropriate?',
      'A beneficiary misunderstands an account statement. What is the fiduciary’s duty?',
      'A deadline could affect a beneficiary. How should it be communicated?',
      'A formal notice contains legal terminology. What should accompany it?',
      'A beneficiary alleges nondisclosure. What should the fiduciary provide?',
      'A communication includes a rumor. How should it be handled?',
      'A family member asks for an update through social media. What is safer?',
      'A fiduciary learns that an earlier statement was incorrect. What should happen?',
    ],
    correct: [
      'Answer truthfully, identify uncertainty, and explain the next step.',
      'State the estimate, assumptions, and that it may change.',
      'Disclose known facts, uncertainty, and a reasonable timeline.',
      'Explain the entries clearly and provide supporting records.',
      'Give prompt written notice with the date and required action.',
      'Plain-language summary, record of delivery, and a contact for questions.',
      'A factual response and records showing what was or was not disclosed.',
      'Remove unverified claims and distinguish known facts from projections.',
      'Use a secure, appropriate channel and avoid private account details.',
      'Correct the statement promptly and disclose the correction clearly.',
    ],
  },
  {
    topic: 'Termination and Distribution',
    principle: 'A fiduciary closes an account only after approvals, distributions, and a final accounting.',
    prompts: [
      'A trust is ready to terminate but one claim remains unresolved. What is correct?',
      'A beneficiary declines to sign a release. What should the fiduciary do?',
      'A final distribution is ready. What record should accompany it?',
      'A fiduciary plans to close a bank account. What should occur first?',
      'A small residual balance remains after distribution. How should it be handled?',
      'A beneficiary cannot be located for final distribution. What is required?',
      'The governing instrument requires a final accounting. What should be delivered?',
      'A tax reserve may still be needed. What should the fiduciary do?',
      'A fiduciary wants to destroy estate records immediately. What governs that decision?',
      'The closing report contains an unresolved valuation. How should it be presented?',
    ],
    correct: [
      'Resolve or reserve for the claim and obtain required authority.',
      'Document the refusal and complete required closing steps without coercion.',
      'A distribution statement, amount, method, and beneficiary acknowledgment if applicable.',
      'Complete the accounting, reserve obligations, and confirm authority to close.',
      'Follow the governing terms and applicable procedures for the residual balance.',
      'Follow required notice, search, and escheat or court procedures.',
      'A complete accounting covering receipts, disbursements, balances, and proposed distributions.',
      'Maintain an adequate reserve until tax obligations are resolved.',
      'Follow applicable record-retention rules and obtain authority before destruction.',
      'Identify the valuation status and retain a documented reserve or correction process.',
    ],
  },
]

for (const subject of remainingTopics) {
  if (!subject.wrong) {
    subject.wrong = [
      'Proceed without documenting the decision.',
      'Choose solely for personal convenience.',
      'Withhold material information from beneficiaries.',
      'Use the latest informal request instead of governing authority.',
      'Delay required action until a complaint arrives.',
      'Delegate final responsibility without supervision.',
    ]
  }
}

topics.push(...remainingTopics)

const questions = []
let idNumber = 1

for (const subject of topics) {
  for (let index = 0; index < 50; index += 1) {
    const promptIndex = index % subject.prompts.length
    const correctIndex = index % subject.correct.length
    const prompt = `${subject.prompts[promptIndex]} Scenario ${index + 1}.`
    const correctText = subject.correct[correctIndex]
    const wrongText = subject.wrong
    const wrongChoices = [
      wrongText[(index + 1) % wrongText.length],
      wrongText[(index + 3) % wrongText.length],
      wrongText[(index + 5) % wrongText.length],
    ]
    const choiceTexts = [correctText, ...wrongChoices]
    const rotation = index % 4
    const rotated = [...choiceTexts.slice(rotation), ...choiceTexts.slice(0, rotation)]
    const correctChoiceId = ['a', 'b', 'c', 'd'][rotated.indexOf(correctText)]

    questions.push({
      id: `ca-fid-${String(idNumber).padStart(4, '0')}`,
      topic: subject.topic,
      prompt,
      choices: rotated.map((text, choiceIndex) => ({
        id: ['a', 'b', 'c', 'd'][choiceIndex],
        text,
      })),
      correctChoiceId,
      explanation: `${subject.principle} Scenario ${index + 1} emphasizes the appropriate, documented fiduciary response.`,
      sourceReference: 'California Fiduciary Exam study material - review required',
    })
    idNumber += 1
  }
}

const output = { version: 1, questions }
const target = path.resolve('public/data/questions.json')
fs.mkdirSync(path.dirname(target), { recursive: true })
fs.writeFileSync(target, `${JSON.stringify(output, null, 2)}\n`)
console.log(`Wrote ${questions.length} questions to ${target}`)
