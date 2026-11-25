import {assemblePrototype} from './prototype.mjs';
import {mountApplication} from './application.mjs';
import {tradeModel} from './trade-model.mjs';
import {semanticRouteId} from './route-identities.mjs';
export function applicationHtml(views,fragments,map) {
  const prepared=structuredClone(map);
  const app=prepared.app;
  const retired=new Set(['plans','wallet','recharge','payu','payment-status']);
  if(app){
    for(const route of retired){delete app.catalog?.[route];delete app.parent?.[route];}
    app.catalog.subscription={title:'Membership',copy:'Choose monthly or annual membership for Buyer and Grower modes.',dynamic:'subscription'};
    if(app.catalog.account){
      app.catalog.account.copy='Manage your business profile and shared access.';
      app.catalog.account.dynamic='account';
      app.catalog.account.items=(app.catalog.account.items??[]).filter(item=>!retired.has(item[2]));
    }
    if(app.catalog.help)app.catalog.help.items=(app.catalog.help.items??[]).map(item=>/wallet/i.test(String(item[0]))?['Membership','Understand monthly and annual contact access','@helpSubscription']:item);
  }
  const safeViews=Object.fromEntries(Object.entries(views).filter(([key])=>!retired.has(key)));
  const safeFragments=Object.fromEntries(Object.entries(fragments).filter(([key])=>!retired.has(key)));
  for(const route of retired)delete prepared.screens?.[route];
  const intact=assemblePrototype(safeViews,prepared.controls,safeFragments,prepared);
  const content=`<style>
.trade-shell {width:min(100vw,390px);height:100dvh;min-height:0;display:flex;flex-direction:column;background:var(--color-canvas);color:var(--color-text);margin:auto;box-sizing:border-box}
.trade-shell *,#action-sheet *{box-sizing:border-box}
.trade-status{height:30px;padding:6px 20px 2px;display:flex;justify-content:space-between;font:600 13px "Noto Sans",sans-serif}
.trade-header{display:flex;align-items:center;gap:4px;min-height:56px;padding:0 12px}.trade-header-spacer{flex:1}
.trade-header strong{font:750 17px Manrope,"Noto Sans",sans-serif;color:var(--color-primary)}
.trade-body{flex:1;min-height:0;overflow:auto;padding:18px 20px 24px;display:flex;flex-direction:column;gap:12px;outline:0}
.trade-body h1{margin:0;font:750 30px/1.21 Manrope,"Noto Sans",sans-serif;letter-spacing:-.4px}
.trade-body h2{margin:5px 0;font:700 19px/1.3 Manrope,"Noto Sans",sans-serif}
.trade-body img{width:100%;max-height:220px;aspect-ratio:1.75;object-fit:cover;border-radius:16px;display:block}
.trade-body img.trade-mascot-inline{width:72px;height:72px;max-height:72px;aspect-ratio:1;object-fit:contain;border-radius:0;align-self:center;flex:none}
.trade-body img.trade-mascot-membership{width:64px;height:64px;max-height:64px;align-self:flex-start;margin:0 0 0 2px}
.trade-intro,.trade-note{margin:0;color:var(--color-secondary);line-height:1.54}
.trade-field{display:grid;gap:7px;font:650 14px "Noto Sans",sans-serif}
.trade-field input,.trade-field select{height:56px;width:100%;border:1px solid var(--color-control);border-radius:12px;background:white;padding:0 14px;color:var(--color-text);font:16px "Noto Sans",sans-serif}
.trade-contact-phone{height:56px!important;min-height:56px;border:1px solid var(--color-control)!important;border-radius:12px;background:white!important}
.trade-primary,.trade-secondary,.trade-icon,.trade-nav-button{min-height:48px;padding:0 12px;border:1px solid var(--color-control);border-radius:12px;background:#fff;color:var(--color-primary);font:650 15px "Noto Sans",sans-serif;cursor:pointer}
.trade-plan-option,.trade-role-choice{width:100%;min-height:52px;padding:10px 14px;text-align:left;border:1px solid var(--color-control);border-radius:12px;background:#fff;color:var(--color-primary);font:650 15px "Noto Sans",sans-serif;cursor:pointer}
.trade-primary,#action-sheet .trade-primary{background:var(--color-primary);color:#fff;border-color:var(--color-primary);min-height:56px}
.trade-icon{padding:0 10px;min-width:48px;background:transparent;font-size:14px;border:0;border-radius:0;display:inline-flex;align-items:center;justify-content:center;gap:7px}.trade-icon svg{width:18px;height:18px}
.trade-actions{display:grid;gap:8px;padding:10px 20px;border-top:1px solid var(--color-border)}
.trade-nav{display:grid;grid-template-columns:repeat(4,1fr);padding:3px 12px max(9px,env(safe-area-inset-bottom));gap:3px;background:white;border-top:1px solid var(--color-border)}
.trade-nav-button{border:0;font-size:12px;display:grid;place-content:center;gap:3px;min-width:48px;min-height:48px}.trade-nav-icon{display:grid;place-items:center;color:var(--color-primary);line-height:20px}.trade-nav-icon svg{width:20px;height:20px}.trade-nav-button[aria-current=page] .trade-nav-icon{color:var(--color-primary)}.trade-empty{padding:28px 4px;text-align:center;color:var(--color-secondary)}.trade-empty-illustration{display:block;width:190px!important;height:120px!important;max-height:120px!important;aspect-ratio:auto!important;object-fit:contain!important;border-radius:0!important;margin:0 auto}.trade-empty h2{color:var(--color-text);margin:12px 0 4px}.trade-empty p{margin:0;line-height:1.5}
.trade-row{appearance:none;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:62px;padding:9px 0;border:0;border-bottom:1px solid var(--color-border);background:transparent;color:var(--color-text);font:16px "Noto Sans",sans-serif}
button.trade-row{cursor:pointer}
.trade-row-text{display:grid;gap:5px;min-width:0}
.trade-row small,.trade-amount-block small{font:13px/1.5 "Noto Sans",sans-serif;color:var(--color-secondary)}
.trade-amount{white-space:nowrap;color:var(--color-primary);font:750 18px Manrope,sans-serif}
.trade-chevron{padding:0 8px;color:var(--color-primary);display:grid;place-items:center}.trade-chevron svg{width:18px;height:18px}
.trade-list{display:grid;gap:8px}
.trade-lot{display:grid;grid-template-columns:78px 1fr;gap:12px;padding:6px 0;border:0;background:transparent;cursor:pointer}
.trade-lot img{height:68px;aspect-ratio:auto}
.trade-lot.featured{grid-template-columns:1fr}.trade-lot.featured img{height:165px}
.trade-amount-block{display:grid;gap:4px;padding:16px;background:var(--color-selected);border-radius:12px;text-align:left}
.trade-amount-block>strong{font:750 32px/1.2 Manrope,sans-serif;color:var(--color-primary)}
.trade-error{color:var(--color-error);background:var(--color-error-soft);padding:12px;border-radius:8px;margin:0}
.trade-success{color:var(--color-success);background:var(--color-selected);padding:12px;border-radius:8px;margin:0;line-height:1.45}
.trade-empty .trade-primary{width:min(100%,280px);margin:16px auto 0}
.trade-nav-button[aria-current=page]{background:var(--color-selected);font-weight:750}
.trade-shell :is(button,input,select,a):focus-visible{outline:2px solid #24558a;outline-offset:2px}
.trade-shell a.trade-secondary{display:flex;align-items:center;justify-content:center;text-decoration:none}
.trade-plan-option[aria-pressed=true],.trade-role-choice[aria-pressed=true]{background:var(--color-selected);border-color:var(--color-primary);box-shadow:inset 0 0 0 1px var(--color-primary)}
.account-hub{gap:0}.account-profile-summary{width:100%;min-height:76px;display:flex;align-items:center;gap:12px;padding:8px 0;border:0;border-bottom:1px solid var(--color-border);background:transparent;text-align:left;color:var(--color-text);cursor:pointer}.account-avatar{width:48px;height:48px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--color-selected);color:var(--color-primary);font:700 16px Manrope,sans-serif}.account-profile-copy{display:grid;gap:3px;min-width:0;flex:1}.account-profile-copy strong{font:700 17px/1.35 Manrope,"Noto Sans",sans-serif;overflow-wrap:anywhere}.account-profile-copy small{font:13px/1.4 "Noto Sans",sans-serif;color:var(--color-secondary)}.account-profile-copy .account-verification-status{color:var(--color-success);font-weight:650}.account-edit-chevron,.account-setting-icon,.account-setting-chevron{display:grid;place-items:center;color:var(--color-primary);flex:none}.account-edit-chevron svg,.account-setting-chevron svg{width:20px;height:20px}.account-role-panel{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0;border-bottom:1px solid var(--color-border)}.account-role-copy{display:grid;gap:4px}.account-role-copy small{font:13px "Noto Sans",sans-serif;color:var(--color-secondary)}.account-role-copy strong{font:700 18px Manrope,"Noto Sans",sans-serif}.account-role-action,.account-membership-action{min-height:48px;padding:0 15px;border:1px solid var(--color-primary);border-radius:12px;background:#fff;color:var(--color-primary);font:650 15px "Noto Sans",sans-serif;cursor:pointer}.account-membership-card{display:grid;gap:10px;padding:14px 0;margin:8px 0;border-bottom:1px solid var(--color-border)}.account-membership-head{display:flex;align-items:center;justify-content:space-between;gap:10px}.account-membership-head>strong{font:700 18px Manrope,"Noto Sans",sans-serif}.account-membership-copy{margin:0;color:var(--color-secondary);font:14px/1.5 "Noto Sans",sans-serif}.account-status-pill{padding:4px 9px;border-radius:9999px;background:var(--color-selected);color:var(--color-primary);font:650 12px "Noto Sans",sans-serif}.account-status-pill.is-pending{background:var(--color-warning-soft);color:var(--color-warning)}.account-status-pill.is-expired{background:#f1eee6;color:#5e5340}.account-status-pill.is-active{background:var(--color-selected);color:var(--color-success)}.account-membership-action{justify-self:start}.account-section{display:grid;gap:0;margin-top:18px}.account-section h2{margin:0;padding:0 0 4px;font:650 15px/1.4 "Noto Sans",sans-serif;color:var(--color-secondary)}.account-setting-row{appearance:none;width:100%;min-height:58px;display:flex;align-items:center;gap:12px;padding:7px 0;border:0;border-bottom:1px solid var(--color-border);background:transparent;color:var(--color-text);text-align:left;cursor:pointer}.account-setting-icon{width:24px;height:24px}.account-setting-icon svg{width:21px;height:21px;stroke-width:1.8}.account-setting-copy{display:grid;gap:2px;min-width:0;flex:1}.account-setting-copy strong{font:600 15px/1.35 "Noto Sans",sans-serif}.account-setting-copy small{font:13px/1.35 "Noto Sans",sans-serif;color:var(--color-secondary);overflow-wrap:anywhere}.account-setting-chevron{opacity:.8}.account-hub .account-section:last-child{padding-bottom:8px}.account-history{gap:14px}.account-history-filters{display:flex;gap:8px;overflow-x:auto;padding:2px 0}.account-history-tab{min-width:72px;min-height:44px;padding:0 13px;border:1px solid var(--color-border);border-radius:9999px;background:#fff;color:var(--color-text);font:600 14px "Noto Sans",sans-serif}.account-history-tab[aria-selected=true]{border-color:var(--color-primary);background:var(--color-selected);color:var(--color-primary)}.account-language-options{display:grid;gap:8px}.account-language-choice{min-height:56px;padding:0 14px;border:1px solid var(--color-border);border-radius:12px;background:white;text-align:left;color:var(--color-text);font:600 16px "Noto Sans",sans-serif}.account-language-choice[aria-checked=true]{border-color:var(--color-primary);background:var(--color-selected);color:var(--color-primary);box-shadow:inset 0 0 0 1px var(--color-primary)}.account-toggle-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:64px;padding:8px 0;border-bottom:1px solid var(--color-border);cursor:pointer}.account-toggle-copy{display:grid;gap:4px}.account-toggle-copy strong{font:600 15px "Noto Sans",sans-serif}.account-toggle-copy small{font:13px/1.4 "Noto Sans",sans-serif;color:var(--color-secondary)}.account-toggle-row input{appearance:none;position:relative;width:48px;height:28px;min-height:28px;flex:none;border-radius:9999px;background:#77867b;cursor:pointer;transition:background-color .16s ease}.account-toggle-row input:checked{background:var(--color-primary)}.account-toggle-row input::after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .16s ease}.account-toggle-row input:checked::after{transform:translateX(20px)}.account-toggle-row input:focus-visible{outline:3px solid #24558a;outline-offset:2px}.trade-body [name=pin]{font-variant-numeric:tabular-nums}
@media(prefers-reduced-motion:reduce){.account-toggle-row input,.account-toggle-row input::after{transition:none}}
</style>
<section id="trade-app" hidden class="trade-shell" aria-label="Trading workspace">
<div class="trade-status"><span>9:41</span><span>AgriConnect</span></div>
<header class="trade-header"></header><div class="trade-body" tabindex="-1"></div>
<div class="trade-actions"></div><nav class="trade-nav" aria-label="Main navigation"></nav>
</section>`;
  return intact.replace('</html>',content+`<script>
  (${mountApplication.toString()})(${JSON.stringify(prepared.app).replaceAll('<','\\u003c')},(${tradeModel.toString()})(),(${semanticRouteId.toString()}));
  </script></html>`);
}
