import { PRICE_UPSELL, PRICE_REGULAR, CURRENCY } from '../config/integration'
import './UpsellBanner.css'

/**
 * Shown only on /upsell — the page buyers land on right after paying for
 * Quick Tips (set as the success URL in Cardcom). Tells them the payment
 * went through, then frames Profit Boost as a one-time add-on offer.
 */
export default function UpsellBanner() {
  return (
    <div className="upsell-banner" role="region" aria-label="הצעה מיוחדת">
      <div className="upsell-banner__ok">✅ התשלום התקבל, והקורס Quick Tips בדרך אלייך במייל</div>
      <div className="upsell-banner__title">רגע, לפני שאת הולכת לצפות בקורס…</div>
      <div className="upsell-banner__sub">
        יש לי הצעה חד־פעמית, <b>רק למי שהצטרפה עכשיו</b>
      </div>
      <div className="upsell-banner__price">
        Profit Boost ב־<b>{PRICE_UPSELL} {CURRENCY}</b> במקום <s>{PRICE_REGULAR} {CURRENCY}</s>, רק בדף הזה
      </div>
      <div className="upsell-banner__arrow" aria-hidden="true">↓</div>
    </div>
  )
}
