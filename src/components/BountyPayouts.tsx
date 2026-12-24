import { X } from "lucide-react";
import { useRef, useState } from "react";
import Reveal from "./ui/Reveal";

type Payout = {
  amount: string;
  from: string;
  detail: string;
  date?: string;
  image: string;
  width: number;
  height: number;
  alt: string;
};

const featured: Payout = {
  amount: "$1,000",
  from: "DoiT",
  detail: "Bounty offered by the DoiT security team for a reported security issue.",
  image: "/bounties/doit.webp",
  width: 1466,
  height: 420,
  alt: "Email from vulnerability-report@doit.com thanking Anupam and offering a $1000 bounty for a reported security issue",
};

const payouts: Payout[] = [
  {
    amount: "$250",
    from: "Private program",
    detail: "Document upload to XSS",
    date: "Sep 2023",
    image: "/bounties/private-250.webp",
    width: 853,
    height: 870,
    alt: "PayPal receipt for $250.00 USD dated 5 September 2023, with the note: Bug Report - Document Upload To XSS",
  },
  {
    amount: "$100",
    from: "Private program",
    detail: "Display name changed to admin",
    date: "Aug 2023",
    image: "/bounties/private-100.webp",
    width: 853,
    height: 912,
    alt: "PayPal receipt for $100.00 USD dated 24 August 2023, with the note: Bug Report - Manipulate User By changing display name to admin",
  },
  {
    amount: "$80",
    from: "Appy Pie",
    detail: "Bug bounty reward",
    date: "Apr 2024",
    image: "/bounties/appypie-80.webp",
    width: 853,
    height: 920,
    alt: "PayPal receipt for $80.00 USD from Appy Pie LLC dated 17 April 2024, noted as a bug bounty reward",
  },
  {
    amount: "$60",
    from: "QNAP",
    detail: "Bug bounty reward",
    date: "Apr 2024",
    image: "/bounties/qnap-60.webp",
    width: 853,
    height: 768,
    alt: "PayPal receipt for $60.00 USD from QNAP Systems, Inc. dated 2 April 2024",
  },
  {
    amount: "$55",
    from: "Appy Pie",
    detail: "Bug bounty reward",
    date: "Jul 2024",
    image: "/bounties/appypie-55.webp",
    width: 853,
    height: 920,
    alt: "PayPal receipt for $55.00 USD from Appy Pie LLC dated 6 July 2024, noted as a bug bounty reward",
  },
  {
    amount: "$15",
    from: "Appy Pie",
    detail: "Bug bounty reward",
    date: "Jun 2024",
    image: "/bounties/appypie-15.webp",
    width: 853,
    height: 920,
    alt: "PayPal receipt for $15.00 USD from Appy Pie LLC dated 26 June 2024, noted as a bug bounty reward",
  },
];

const BountyPayouts = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Payout>(featured);

  const show = (payout: Payout) => {
    setOpen(payout);
    dialog.current?.showModal();
  };

  return (
    <div>
      <h3 className="text-xl font-bold text-foreground">Bounty Payouts</h3>
      <p className="mt-2 mb-6 text-sm sm:text-base text-subtle leading-relaxed">
        A few of the real reward emails. Select one to see it in full.
      </p>

      <figure className="terminal-panel findings-panel">
        <figcaption className="terminal-bar">
          <span className="text-accent">payouts.log</span>
          <span>private details hidden</span>
        </figcaption>
        <div className="p-3 sm:p-6">
          <button
            type="button"
            onClick={() => show(featured)}
            aria-label={`${featured.amount} from ${featured.from}. View the email`}
            className="payout-card payout-featured"
          >
            <span className="payout-text">
              <span className="block text-3xl sm:text-5xl font-bold text-accent tabular-nums">{featured.amount}</span>
              <span className="block mt-3 font-bold">{featured.from}</span>
              <span className="block mt-1 text-sm text-subtle leading-relaxed">{featured.detail}</span>
            </span>
            <span className="payout-shot">
              <img src={featured.image} alt="" width={featured.width} height={featured.height} loading="lazy" />
            </span>
          </button>

          <ul className="mt-3 sm:mt-4 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {payouts.map((payout, index) => (
              <li key={payout.image}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <button
                    type="button"
                    onClick={() => show(payout)}
                    aria-label={`${payout.amount} from ${payout.from}, ${payout.date}. View the receipt`}
                    className="payout-card"
                  >
                    <span className="payout-shot">
                      <img src={payout.image} alt="" width={payout.width} height={payout.height} loading="lazy" />
                    </span>
                    <span className="payout-text">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-xl sm:text-2xl font-bold text-accent tabular-nums">{payout.amount}</span>
                        <span className="font-mono text-xs text-subtle">{payout.date}</span>
                      </span>
                      <span className="block mt-2 text-sm sm:text-base font-bold">{payout.from}</span>
                      <span className="block mt-1 text-xs sm:text-sm text-subtle">{payout.detail}</span>
                    </span>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </figure>

      <dialog
        ref={dialog}
        aria-label={`${open.amount} from ${open.from}`}
        className="payout-dialog"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="terminal-bar items-center">
          <span className="text-accent">
            {open.amount} · {open.from}
          </span>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="payout-close">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <img src={open.image} alt={open.alt} width={open.width} height={open.height} />
      </dialog>
    </div>
  );
};

export default BountyPayouts;
