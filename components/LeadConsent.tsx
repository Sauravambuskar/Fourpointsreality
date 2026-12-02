export function LeadConsent({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`lead-consent${dark ? " lead-consent-dark" : ""}`}>
      <label className="lead-honeypot" aria-hidden="true">
        <span>Website</span>
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <label><input type="checkbox" name="consent_contact" required /><span>I consent to being contacted by phone or email about my enquiry.</span></label>
      <label><input type="checkbox" name="consent_privacy" required /><span>I agree to the <a href="https://bnwdevelopments.com/privacy-policy" target="_blank" rel="noreferrer">privacy policy</a> for this FourPoints × BNW enquiry.</span></label>
    </div>
  );
}
