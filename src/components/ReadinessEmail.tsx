import { useEffect, useRef, useState } from "react";
import { enquiryBody, enquiryLink, enquiryRecipient, enquirySubject, enquiryText } from "../utils/readiness";
import type { Answers } from "../utils/readiness";

export default function ReadinessEmail({ answers }: { answers: Answers }) {
  const [body, setBody] = useState(() => enquiryBody(answers));
  const [copyStatus, setCopyStatus] = useState("");
  const draftRef = useRef<HTMLTextAreaElement>(null);
  const copyVersion = useRef(0);
  const hasBody = body.trim().length > 0;

  useEffect(() => () => { copyVersion.current += 1; }, []);

  const copyDraft = async () => {
    const version = ++copyVersion.current;
    try {
      await navigator.clipboard.writeText(enquiryText(body));
      if (version === copyVersion.current) setCopyStatus("Draft copied. Review it in your email app and send it when ready. Nothing has been sent by this page.");
    } catch {
      if (version !== copyVersion.current) return;
      draftRef.current?.focus();
      draftRef.current?.select();
      setCopyStatus("Copy is unavailable. The message is selected; use your device’s Copy command. The address and subject are shown above.");
    }
  };

  return (
    <details className="email-handoff">
      <summary>Prepare an enquiry from these answers (optional)</summary>
      <p id="enquiry-guidance">Your draft includes only the five preparation statuses above. Add general product context, your goal, connection to the owner or a preferred timeframe if useful. Do not include target URLs, credentials, customer data, findings or authorisation documents. Agree a secure channel first for sensitive details.</p>
      <p>Nothing is sent automatically. Edits stay in this page’s memory. Changing or clearing your readiness answers discards this draft; copy it first if you want to keep it.</p>
      <p className="email-address"><strong>To:</strong> <a href={`mailto:${enquiryRecipient}`}>{enquiryRecipient}</a><br /><strong>Subject:</strong> {enquirySubject}</p>
      <label htmlFor="readiness-email"><strong>Review and edit your message</strong></label>
      <textarea id="readiness-email" ref={draftRef} rows={16} maxLength={3000} autoComplete="off" spellCheck={false} value={body} aria-describedby="enquiry-guidance enquiry-next-step" onChange={(event) => {
        copyVersion.current += 1;
        setBody(event.target.value);
        setCopyStatus("");
      }} />
      <p id="enquiry-next-step">Review the message, then open it in your email app and send it yourself. This is not a security assessment, permission to test or confirmation of availability. If the email link does not open the complete draft, copy it or select the message manually and use the address above.</p>
      <div className="actions">
        {hasBody && <a className="email-action" href={enquiryLink(body)}>Open draft in email app</a>}
        <button className="secondary" type="button" onClick={copyDraft} disabled={!hasBody}>Copy email draft</button>
      </div>
      {!hasBody && <p>Add a non-sensitive message to open or copy a draft, or use the plain email address above.</p>}
      <p className="copy-status" role="status">{copyStatus}</p>
    </details>
  );
}
