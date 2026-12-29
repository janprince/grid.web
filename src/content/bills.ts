/**
 * One page per kind of bill, at /pay/[slug]. Every step matches the payment
 * flow in the GRID app.
 */
export type Bill = {
  slug: string;
  name: string;
  /** Logos in public/website. */
  logos: string[];
  title: string;
  description: string;
  headline: string;
  lead: string;
  /** One line for lists of bills. */
  preview: string;
  screen: { src: string; alt: string };
  need: string[];
  steps: [string, string][];
  faq: { q: string; a: string }[];
};

const approve: [string, string] = [
  "Approve with your MoMo PIN",
  "A prompt comes to your phone. GRID never asks for your PIN in the app, on a call or by text.",
];
const wallet = "An MTN MoMo, Telecel Cash or AT Money wallet";
const payScreen = {
  src: "/website/pay.webp",
  alt: "The GRID Pay bills screen with electricity, water, TV, airtime, data and broadband",
};

export const billFaq = [
  {
    q: "Does GRID charge a fee?",
    a: "No. GRID adds no fee to bill payments. Your network may add a charge, and the Mobile Money prompt shows the total before you approve it.",
  },
  {
    q: "What happens if a payment fails?",
    a: "If you were charged and the bill can’t be paid, GRID refunds your Mobile Money wallet. Activity in the app shows where every payment stands.",
  },
];

export const bills: Bill[] = [
  {
    slug: "ecg-prepaid",
    name: "ECG prepaid",
    logos: ["ecg"],
    title: "Buy ECG prepaid credit with Mobile Money",
    description:
      "Buy ECG prepaid from your phone with MTN MoMo, Telecel Cash or AT Money. No GRID fee, no token to type, and a receipt for every top-up. Works for postpaid bills too.",
    headline: "Buy ECG prepaid with MoMo.",
    lead: "Top up your meter from bed, from work or from the trotro home. The credit goes to the meter, so there’s no token to type in.",
    preview: "Top up a prepaid meter or pay a postpaid bill.",
    screen: {
      src: "/website/ecg-confirm.webp",
      alt: "Confirming a GH₵ 100 ECG prepaid top-up in GRID, with no GRID fee",
    },
    need: [
      "Your ECG meter number",
      wallet,
      "The GRID app on an Android phone",
    ],
    steps: [
      [
        "Choose Electricity and enter your meter number",
        "If your phone number is linked to more than one meter, GRID asks which one. Save it for next time.",
      ],
      [
        "Check the name, then enter an amount",
        "The name on the meter shows before you pay, when ECG can confirm it.",
      ],
      approve,
      [
        "Get a text when it’s done",
        "Most payments finish in under a minute. Your receipt stays in Activity.",
      ],
    ],
    faq: [
      {
        q: "Will I get a token to type into my meter?",
        a: "No. The credit is sent to your meter. You’ll get a text when the payment is complete, and a receipt in the app.",
      },
      {
        q: "Where do I find my ECG meter number?",
        a: "Look on the meter itself or on an old ECG receipt. Some meter numbers start with a letter, like P191177631. Enter the letter too.",
      },
      {
        q: "Can I buy credit for someone else’s meter?",
        a: "Yes. Enter their meter number and check the name that appears. If ECG can’t confirm a name, read the number back to them before you pay.",
      },
      {
        q: "Can I pay an ECG postpaid bill?",
        a: "Yes. Choose Electricity, enter the number and mark it as a postpaid meter.",
      },
    ],
  },
  {
    slug: "ghana-water",
    name: "Ghana Water",
    logos: ["gwcl"],
    title: "Pay your Ghana Water bill with Mobile Money",
    description:
      "Pay your Ghana Water bill from your phone with MTN MoMo, Telecel Cash or AT Money. See the name and amount due before you pay, with no GRID fee.",
    headline: "Pay your Ghana Water bill with MoMo.",
    lead: "Enter the account number on your bill, check what you owe and pay it. No trip to the office and no queue.",
    preview: "See what you owe and pay it from your phone.",
    screen: payScreen,
    need: [
      "The account number printed on your bill",
      wallet,
      "The GRID app on an Android phone",
    ],
    steps: [
      [
        "Choose Water and enter your account number",
        "It’s printed on your Ghana Water bill. Save it and you won’t need the paper again.",
      ],
      [
        "Check the name and the amount due",
        "Pay what you owe, or enter a different amount.",
      ],
      approve,
      [
        "Get a text when it’s done",
        "Keep the receipt in Activity in case you need to show proof of payment.",
      ],
    ],
    faq: [
      {
        q: "Where do I find my Ghana Water account number?",
        a: "It’s printed on your water bill, and it’s 8 to 12 digits long. If you’ve lost the bill, ask Ghana Water or your landlord for the number.",
      },
      {
        q: "Can I pay part of my water bill?",
        a: "Yes. GRID shows the amount due, and you choose how much to pay.",
      },
      {
        q: "Can I pay for another house?",
        a: "Yes. Enter that home’s account number and check the name. You can save more than one account, for a rental or your parents’ home.",
      },
    ],
  },
  {
    slug: "tv-subscriptions",
    name: "DStv, GOtv and StarTimes",
    logos: ["dstv", "gotv", "startimes"],
    title: "Pay DStv, GOtv and StarTimes in Ghana with MoMo",
    description:
      "Renew DStv, GOtv or StarTimes in Ghana with MTN MoMo, Telecel Cash or AT Money. Enter your smartcard or IUC number, check the name and pay. No GRID fee.",
    headline: "Pay DStv, GOtv and StarTimes with MoMo.",
    lead: "Renew before the match, not at half-time. All you need is the number on your decoder.",
    preview: "Renew your TV subscription with your decoder number.",
    screen: payScreen,
    need: [
      "Your smartcard number for DStv or StarTimes, or IUC number for GOtv",
      wallet,
      "The GRID app on an Android phone",
    ],
    steps: [
      [
        "Choose TV, then your provider",
        "Enter your smartcard or IUC number, or pick a decoder you’ve saved.",
      ],
      [
        "Check the name, then enter an amount",
        "Enter the full price of your package. Paying less may not renew it.",
      ],
      approve,
      [
        "Get a text when it’s done",
        "Leave the decoder switched on so it can pick up the renewal.",
      ],
    ],
    faq: [
      {
        q: "Where do I find my smartcard or IUC number?",
        a: "Look for the sticker on your decoder or its box. DStv and StarTimes call it a smartcard number. GOtv calls it an IUC number.",
      },
      {
        q: "I’ve paid, but my channels aren’t back. What should I do?",
        a: "Check Activity to see that the payment is complete. Then switch the decoder off at the socket, wait a minute and switch it on again. If the channels are still missing, send us the reference from your receipt.",
      },
      {
        q: "Can I pay for someone else’s decoder?",
        a: "Yes. Enter their smartcard or IUC number and check the name before you pay.",
      },
    ],
  },
  {
    slug: "airtime-and-data",
    name: "Airtime and data",
    logos: ["mtn", "telecel", "at"],
    title: "Buy MTN, Telecel and AT airtime and data with MoMo",
    description:
      "Buy airtime and data bundles for MTN, Telecel and AT in Ghana with Mobile Money. Compare daily, weekly, monthly and no-expiry bundles. No GRID fee.",
    headline: "Buy airtime and data with MoMo.",
    lead: "For your own number or anyone else’s, on MTN, Telecel or AT. See every bundle side by side and choose by size, price or how long it lasts.",
    preview: "Top up any MTN, Telecel or AT number.",
    screen: {
      src: "/website/data.webp",
      alt: "Choosing an MTN data bundle in GRID, with daily, weekly, monthly and no-expiry options",
    },
    need: [
      "The phone number you’re topping up",
      wallet,
      "The GRID app on an Android phone",
    ],
    steps: [
      [
        "Choose Airtime or Data, then the network",
        "Use your own number, pick a contact or type one in.",
      ],
      [
        "Check the name, then choose a bundle or amount",
        "GRID shows who the number is registered to when the network can confirm it, so you can catch a wrong digit before you pay.",
      ],
      approve,
      [
        "They get a text too",
        "If it’s for someone else, GRID texts them to say the top-up came from you.",
      ],
    ],
    faq: [
      {
        q: "Can I buy data for a number on another network?",
        a: "Yes. Choose the recipient’s network. The wallet you pay from can be on a different one.",
      },
      {
        q: "The person kept their number but changed network. Which do I choose?",
        a: "Choose the network they use now, not the one the number started on.",
      },
      {
        q: "Which data bundles can I buy?",
        a: "GRID lists the bundles each network offers for that number, at the network’s price. You can filter them by daily, weekly, monthly and no expiry.",
      },
    ],
  },
];

export const billBySlug = (slug: string) => bills.find((b) => b.slug === slug);
