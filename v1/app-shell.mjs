import {assemblePrototype} from './prototype.mjs';
import {mountApplication} from './application.mjs';
import {tradeModel} from './trade-model.mjs';
export function applicationHtml(views,fragments,map) {
  const intact=assemblePrototype(views,map.controls,fragments,map);
  const content=`<style>
.trade-shell {width:min(100vw,390px);height:100dvh;max-height:900px;min-height:0;display:flex;flex-direction:column;background:var(--color-canvas);color:var(--color-text);margin:auto;box-sizing:border-box}
.trade-shell *,#action-sheet *{box-sizing:border-box}
.trade-status{height:30px;padding:6px 20px 2px;display:flex;justify-content:space-between;font:600 13px "Noto Sans",sans-serif}
.trade-header{display:flex;align-items:center;justify-content:space-between;gap:5px;min-height:62px;padding:0 12px;border-bottom:1px solid var(--color-border)}
.trade-header strong{font:750 17px Manrope,"Noto Sans",sans-serif;color:var(--color-primary)}
.trade-body{flex:1;min-height:0;overflow:auto;padding:18px 20px 24px;display:flex;flex-direction:column;gap:12px;outline:0}
.trade-body h1{margin:0;font:750 30px/1.21 Manrope,"Noto Sans",sans-serif;letter-spacing:-.4px}
.trade-body h2{margin:5px 0;font:700 19px/1.3 Manrope,"Noto Sans",sans-serif}
.trade-body img{width:100%;max-height:220px;aspect-ratio:1.75;object-fit:cover;border-radius:16px;display:block}
.trade-intro,.trade-note{margin:0;color:var(--color-secondary);line-height:1.54}
.trade-field{display:grid;gap:7px;font:650 14px "Noto Sans",sans-serif}
.trade-field input,.trade-field select{height:56px;width:100%;border:1px solid var(--color-control);border-radius:12px;background:white;padding:0 14px;color:var(--color-text);font:16px "Noto Sans",sans-serif}
.trade-primary,.trade-secondary,.trade-icon,.trade-nav-button{min-height:48px;padding:0 12px;border:1px solid var(--color-control);border-radius:12px;background:#fff;color:var(--color-primary);font:650 15px "Noto Sans",sans-serif;cursor:pointer}
.trade-primary,#action-sheet .trade-primary{background:var(--color-primary);color:#fff;border-color:var(--color-primary);min-height:56px}
.trade-icon{padding:0 7px;min-width:48px;background:transparent;font-size:13px;border-color:var(--color-border)}
.trade-actions{display:grid;gap:8px;padding:10px 20px;border-top:1px solid var(--color-border)}
.trade-nav{display:grid;grid-template-columns:repeat(4,1fr);padding:3px 12px 9px;gap:3px;background:white;border-top:1px solid var(--color-border)}
.trade-nav-button{border:0;font-size:13px}
.trade-row{appearance:none;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:62px;padding:9px 0;border:0;border-bottom:1px solid var(--color-border);background:transparent;color:var(--color-text);font:16px "Noto Sans",sans-serif}
button.trade-row{cursor:pointer}
.trade-row-text{display:grid;gap:5px;min-width:0}
.trade-row small,.trade-amount-block small{font:13px/1.5 "Noto Sans",sans-serif;color:var(--color-secondary)}
.trade-amount{white-space:nowrap;color:var(--color-primary);font:750 18px Manrope,sans-serif}
.trade-chevron{padding:0 8px;font-size:23px;color:var(--color-primary)}
.trade-list{display:grid;gap:8px}
.trade-lot{display:grid;grid-template-columns:78px 1fr;gap:12px;padding:6px 0;border:0;background:transparent;cursor:pointer}
.trade-lot img{height:68px;aspect-ratio:auto}
.trade-lot.featured{grid-template-columns:1fr}.trade-lot.featured img{height:165px}
.trade-amount-block{display:grid;gap:4px;padding:16px;background:var(--color-selected);border-radius:12px;text-align:left}
.trade-amount-block>strong{font:750 32px/1.2 Manrope,sans-serif;color:var(--color-primary)}
.plan-card{display:grid;gap:8px;width:100%;min-height:92px;padding:16px;border:1px solid var(--color-control);border-radius:16px;background:#fff;color:var(--color-text);text-align:left;font:16px/1.5 "Noto Sans",sans-serif;cursor:pointer}
.plan-card strong{font:700 18px/1.35 Manrope,"Noto Sans",sans-serif}
.plan-card b{font-size:14px;color:var(--color-secondary)}
.plan-card.selected{border:2px solid var(--color-primary);background:var(--color-selected)}
.plan-card:focus-visible{outline:3px solid #24558a;outline-offset:2px}
.trade-body img.tavi-state{display:block;width:120px;height:120px;aspect-ratio:1;max-height:120px;object-fit:contain;align-self:center;margin:4px auto}
.payment-result{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;font:700 28px Manrope,sans-serif}
.payment-result svg{width:27px;height:27px}
.success-icon{background:var(--color-success-soft,#e5f0e8);color:var(--color-success)}
.failure-icon{background:var(--color-error-soft);color:var(--color-error)}
.payment-spinner{display:grid;place-items:center;width:44px;height:44px;border:4px solid var(--color-border);border-top-color:var(--color-primary);border-radius:50%;font-size:0;animation:payment-spin .8s linear infinite;align-self:center}
@keyframes payment-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.payment-spinner{animation:none;border-top-color:var(--color-primary)}}
.trade-error{color:var(--color-error);background:var(--color-error-soft);padding:12px;border-radius:8px;margin:0}
.trade-shell button:focus-visible{outline:2px solid #24558a;outline-offset:2px}
</style>
<section id="trade-app" hidden class="trade-shell" aria-label="Trading workspace">
<div class="trade-status"><span>9:41</span><span>● ◒ ▰</span></div>
<header class="trade-header"></header><div class="trade-body" tabindex="-1"></div>
<div class="trade-actions"></div><nav class="trade-nav" aria-label="Main navigation"></nav>
</section>`;
  return intact.replace('</html>',content+`<script>
  (${mountApplication.toString()})(${JSON.stringify(map.app).replaceAll('<','\\u003c')},(${tradeModel.toString()})());
  </script></html>`);
}
