@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
[hidden]{display:none!important}
:root{--bg:#0d1117;--side:#111720;--surface:#1a2230;--surface-hover:#242f40;--line:#293344;--text:#edf0f6;--muted:#929daf;--muted2:#7F899B;--hover:rgba(255,255,255,.06);--accent:#EA580C;--accent-soft:rgba(234,88,12,.12);--danger:#F87171;--ok:#4ADE80;--border:1px solid var(--line)}
body{font-family:'IBM Plex Sans',system-ui,sans-serif;background:var(--bg);color:var(--text);font-size:14px;line-height:1.6;overflow:hidden}
button,input,textarea,select{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}

/* SHELL AND SIDEBARS */
.shell{display:flex;height:100vh;height:100dvh;overflow:hidden}
.sidebar{width:260px;flex:0 0 260px;height:100vh;height:100dvh;background:var(--side);border-right:var(--border);padding:16px 10px;display:flex;flex-direction:column;gap:12px;overflow:hidden;transition:width .25s,padding .25s,flex-basis .25s}
.sidebar.collapsed{width:0;flex-basis:0;padding:16px 0;border-right:none}
.side-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 6px}
.brand{font-size:15px;font-weight:600;letter-spacing:-.3px;white-space:nowrap}
.brand span{color:var(--accent)}
.nav{display:flex;flex-direction:column;gap:2px}
.nav-item{background:none;border:none;text-align:left;padding:9px 10px;border-radius:6px;color:var(--muted);font-size:13px;white-space:nowrap}
.nav-item:hover{background:var(--hover);color:var(--text)}
.nav-item.active{background:var(--surface);color:var(--text)}
.btn-soft{background:var(--hover);border:none;padding:6px 10px;border-radius:6px;font-size:13px;white-space:nowrap}
.btn-soft:hover{background:var(--surface-hover)}
.btn-soft.wide{width:100%}
.field-input{width:100%;background:var(--surface);border:1px solid transparent;border-radius:8px;padding:7px 10px;font-size:13px;outline:none}
.field-input:focus{border-color:var(--accent)}
.side-link{margin-top:auto;background:none;border:none;text-align:left;padding:8px 10px;border-radius:6px;color:var(--muted);font-size:13px}
.side-link:hover{background:var(--hover);color:var(--text)}
.icon-btn{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;flex:0 0 34px;background:none;border:none;color:var(--muted);border-radius:8px}
.icon-btn svg{width:18px;height:18px;display:block}
.icon-btn:hover{color:var(--text);background:var(--hover)}
.main{flex:1;min-width:0;height:100vh;height:100dvh;display:flex;flex-direction:column}
.topbar{display:flex;align-items:center;gap:12px;padding:10px 14px;min-height:48px;border-bottom:var(--border)}
.topbar h4{font-size:14px;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.model-name{font-size:12px;color:var(--muted2);white-space:nowrap}
.top-actions{margin-left:auto;display:flex;gap:4px}
.top-actions button{background:none;border:none;color:var(--muted);padding:5px 9px;border-radius:6px;font-size:13px}
.top-actions button:hover:not(:disabled){color:var(--text);background:var(--hover)}
.top-actions button:disabled{opacity:.4;cursor:default}
.scrim{position:fixed;inset:0;z-index:35;background:rgba(0,0,0,.45)}

/* GALLERY */
.page{flex:1;min-height:0;overflow-y:auto}
#page-home{display:flex;flex-direction:column;overflow:hidden}
.home-fixed{flex:0 0 auto;background:var(--bg);border-bottom:var(--border);padding:12px 28px 12px;z-index:5}
.home-fixed-inner{max-width:1040px;margin:0 auto}
.home-fixed .search{margin-bottom:10px}
.home-fixed .chips{margin-bottom:0}
.home-scroll{flex:1;min-height:0;overflow-y:auto}
.page-inner{max-width:1040px;margin:0 auto;padding:28px 28px 60px}
.page h1{font-size:28px;font-weight:700;letter-spacing:-.5px}
.page-sub{color:var(--muted);margin:4px 0 22px}
.prose{max-width:640px;display:flex;flex-direction:column;gap:12px}
.prose p{color:var(--muted)}
.prose p.lead{color:var(--text)}
.search{display:flex;flex-direction:row;align-items:center;gap:10px}
.search input{flex:1;min-width:0;width:auto;padding:10px 14px;background:var(--surface);border:1px solid var(--line);border-radius:8px;outline:none}
.search input:focus{border-color:var(--accent)}
.search .btn{flex:0 0 auto;width:auto}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
.chip{background:var(--hover);border:1px solid var(--line);border-radius:999px;padding:5px 12px;font-size:12px;color:var(--muted);white-space:nowrap}
.chip:hover,.chip.on{color:var(--text);background:var(--surface-hover)}
.chip.on{border-color:var(--accent)}
.toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.btn{background:var(--hover);border:1px solid var(--line);padding:9px 16px;border-radius:8px;font-size:13px;white-space:nowrap}
.btn:hover:not(:disabled){background:var(--surface-hover)}
.btn:disabled{opacity:.5;cursor:default}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}
.btn.primary:hover{filter:brightness(1.1)}
.btn.danger{color:var(--danger)}
.page-status{font-size:13px;color:var(--muted);min-height:20px}
.page-status.error{color:var(--danger)}
.grid{--min:200px;--h:210px;display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--min),1fr));gap:14px}
.grid[data-size=large]{--min:320px;--h:300px}
.tile{position:relative;height:var(--h);border-radius:10px;overflow:hidden;background:var(--surface);border:var(--border)}
.tile-open{position:absolute;inset:0;border:none;padding:0;background:none}
.tile-open img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .3s}
.tile-open:hover img{transform:scale(1.04)}
.tile.broken .tile-open{display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:12px}
.tile.broken .tile-open img{display:none}
.star{position:absolute;top:6px;right:6px;z-index:2;width:30px;height:30px;border-radius:50%;border:none;background:rgba(0,0,0,.55);color:#fff;font-size:15px}
.star:hover{background:rgba(0,0,0,.8)}
.credit{position:absolute;left:0;right:0;bottom:0;z-index:1;padding:6px 8px;background:rgba(0,0,0,.7);color:#fff;font-size:11px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.credit a{color:#fff;text-decoration:underline}
.skel{height:var(--h);border-radius:10px;background:linear-gradient(90deg,var(--surface) 0%,var(--surface-hover) 50%,var(--surface) 100%);background-size:200% 100%;animation:shimmer 1.4s infinite}
@keyframes shimmer{from{background-position:200% 0}to{background-position:-200% 0}}
.more{display:flex;justify-content:center;margin:18px 0}
.sentinel{height:1px}

/* VIEWER */
.viewer{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.94);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:64px 80px}
.viewer-figure{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:100%;margin:0}
#viewer-img{max-width:100%;max-height:calc(100vh - 190px);object-fit:contain;border-radius:8px;background:var(--surface)}
.viewer-credit{font-size:12px;color:var(--muted);text-align:center}
.viewer-credit a{color:var(--text)}
.viewer-save{background:var(--hover);border:1px solid var(--line);color:var(--text);padding:6px 14px;border-radius:999px;font-size:13px}
.viewer-save:hover{background:var(--surface-hover)}
.viewer-close,.viewer-nav{position:absolute;width:42px;height:42px;border:none;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;font-size:22px;line-height:1;display:flex;align-items:center;justify-content:center}
.viewer-close:hover,.viewer-nav:hover{background:rgba(255,255,255,.2)}
.viewer-nav:disabled{opacity:.3;cursor:default}
.viewer-close{top:14px;right:14px}
.viewer-prev{left:14px;top:50%;margin-top:-21px}
.viewer-next{right:14px;top:50%;margin-top:-21px}

/* CHAT */
.chat-area{flex:1;min-height:0;overflow-y:auto;padding:20px 12px}
.welcome{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;margin-top:14vh}
.welcome p{color:var(--muted)}
.starters{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px;max-width:640px}
.messages{max-width:760px;margin:0 auto}
.history-list{display:flex;flex-direction:column;gap:2px;overflow-y:auto;min-height:0;flex:1}
.history-empty{font-size:13px;color:var(--muted2);padding:6px}
.history-item{display:flex;align-items:center;gap:4px;border-radius:6px}
.history-item:hover{background:var(--hover)}
.history-item.active{background:var(--surface)}
.history-title{flex:1;min-width:0;background:none;border:none;padding:8px 10px;color:var(--muted);font-size:13px;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.history-item:hover .history-title,.history-item.active .history-title{color:var(--text)}
.history-delete{opacity:0;background:none;border:none;color:var(--muted);padding:2px 6px;margin-right:4px;border-radius:4px;font-size:12px}
.history-item:hover .history-delete,.history-delete:focus-visible{opacity:1}
.history-delete:hover{color:var(--danger)}
.history-thinking{display:inline-flex;gap:3px;margin-right:4px}
.history-thinking i{width:4px;height:4px;border-radius:50%;background:var(--muted);animation:dot 1.2s ease-in-out infinite}
.history-thinking i:nth-child(2){animation-delay:.15s}
.history-thinking i:nth-child(3){animation-delay:.3s}
@keyframes dot{0%,100%{opacity:.3}50%{opacity:1}}
.user-turn{display:flex;flex-direction:column;align-items:flex-end;margin:24px 0 16px}
.message.user{width:fit-content;max-width:75%;padding:8px 14px;background:var(--surface);border-radius:12px 12px 2px 12px;white-space:pre-wrap;overflow-wrap:anywhere}
.message.ai{padding:6px 2px 0;line-height:1.75;overflow-wrap:anywhere;animation:appear .3s ease both}
@keyframes appear{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.message.ai.error{color:var(--danger)}
.message.ai p{margin:0 0 12px}
.message.ai p:last-child{margin-bottom:0}
.message.ai h2{font-size:18px;font-weight:600;margin:18px 0 10px;letter-spacing:-.3px}
.message.ai h3{font-size:16px;font-weight:600;margin:16px 0 8px}
.message.ai h4{font-size:15px;font-weight:600;margin:14px 0 8px}
.message.ai strong{color:var(--text);font-weight:600}
.message.ai del{color:var(--muted)}
.message.ai hr{border:none;border-top:var(--border);margin:16px 0}
.message.ai ul,.message.ai ol{padding-left:24px;margin:8px 0 12px}
.message.ai li{margin-bottom:6px}
.message.ai li::marker{color:var(--accent)}
.message.ai blockquote{margin:12px 0;padding:8px 14px;border-left:3px solid var(--accent);border-radius:0 8px 8px 0;background:var(--accent-soft);color:var(--muted)}
.message.ai code{padding:2px 6px;border-radius:5px;background:var(--surface);color:var(--accent);font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.9em}
.message.ai a{color:var(--accent);text-decoration:none}
.message.ai a:hover{text-decoration:underline}
.message.ai .katex{font-size:1.05em}
.message.ai .katex-display{margin:0;overflow-x:auto;overflow-y:hidden}
.math-block{margin:14px 0;overflow-x:auto;overflow-y:hidden;padding:4px 0}
.code-block{position:relative;margin:12px 0}
.code-lang{font-size:11px;color:var(--muted2);padding:0 4px 4px;font-family:ui-monospace,Menlo,Consolas,monospace}
.code-block pre{position:relative;padding:14px 16px;background:var(--bg);border:var(--border);border-radius:10px;overflow-x:auto}
.code-block pre code{padding:0;background:none;color:var(--text);font-size:13px;line-height:1.6}
.code-copy{position:absolute;top:8px;right:8px;width:26px;height:26px;min-width:26px;background:var(--surface);opacity:0;transition:opacity .2s}
.code-block pre:hover .code-copy{opacity:1}
.table-wrap{width:100%;margin:12px 0;overflow-x:auto;border:var(--border);border-radius:8px}
.message.ai table{width:100%;border-collapse:collapse;font-size:13px}
.message.ai th,.message.ai td{padding:8px 12px;border-bottom:var(--border);text-align:left;vertical-align:top}
.message.ai th{background:var(--surface);font-weight:600}
.message.ai tr:last-child td{border-bottom:none}
.img-row{display:flex;align-items:flex-end;gap:16px;margin:12px 0}
.reply-figure{flex:0 1 45%;min-width:180px;margin:0}
.reply-img{display:block;max-width:100%;max-height:340px;width:auto;height:auto;object-fit:contain;border:var(--border);border-radius:10px;background:var(--surface)}
.reply-figure figcaption{margin-top:6px;font-size:12px;color:var(--muted2);line-height:1.4}
.img-tag{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:4px;background:var(--surface);font-size:11px;color:var(--muted)}
.img-desc{flex:1 1 200px;min-width:0}
.img-desc p:last-child{margin-bottom:0}
.video-figure{margin:12px 0}
.video-embed{position:relative;width:100%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;border:var(--border);background:#000}
.video-embed iframe,.video-embed video{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
.video-embed video{object-fit:contain}
.video-figure figcaption{margin-top:6px;font-size:12px;color:var(--muted2);line-height:1.4}
.message-actions{display:flex;align-items:center;gap:4px;margin-top:4px;padding:4px 0 14px;opacity:0;transition:opacity .3s}
.message.ai:hover .message-actions,.user-turn:hover .message-actions,.message-actions:focus-within{opacity:1}
.user-actions{justify-content:flex-end}
.message-action-btn{width:28px;height:28px;min-width:28px;display:inline-flex;align-items:center;justify-content:center;padding:0;background:none;border:none;border-radius:6px;color:var(--muted)}
.message-action-btn svg{width:15px;height:15px;display:block}
.message-action-btn:hover{color:var(--text);background:var(--hover)}
.message-action-btn.success,.message-action-btn.speaking{color:var(--accent)}
.nova-orbit{width:38px;height:24px;perspective:180px;display:none;place-items:center}
.message.ai.pending .nova-orbit{display:grid}
.message.ai.pending .reply-body:empty{display:none}
.nova-plane{position:relative;width:38px;height:20px;transform-style:preserve-3d;animation:tilt 2s ease-in-out infinite}
.nova-plane span{position:absolute;left:50%;top:50%;width:4.5px;height:4.5px;margin:-1.25px 0 0 -1.25px;border-radius:50%;background:var(--accent);animation:orbit 1.8s linear infinite}
.nova-plane span:nth-child(2){animation-delay:-.6s}
.nova-plane span:nth-child(3){animation-delay:-1.2s}
@keyframes tilt{0%,15%{transform:rotateX(0)}25%{transform:rotateX(60deg)}35%,65%{transform:rotateX(0)}75%{transform:rotateX(-60deg)}85%,100%{transform:rotateX(0)}}
@keyframes orbit{0%{transform:translate(14px,0)}12.5%{transform:translate(9.9px,3.5px)}25%{transform:translate(0,5px)}37.5%{transform:translate(-9.9px,3.5px)}50%{transform:translate(-14px,0)}62.5%{transform:translate(-9.9px,-3.5px)}75%{transform:translate(0,-5px)}87.5%{transform:translate(9.9px,-3.5px)}100%{transform:translate(14px,0)}}
.composer{padding:6px 14px 10px}
.composer-inner{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:6px}
.edit-banner{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 14px;font-size:12px;color:var(--accent)}
.edit-banner button{background:none;border:none;color:var(--muted);text-decoration:underline}
#chat-form{display:flex;align-items:flex-end;gap:10px;padding:8px 10px;background:var(--hover);border:1px solid transparent;border-radius:18px;transition:border-color .2s,box-shadow .2s}
#chat-form:focus-within{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent-soft)}
#user-input{flex:1;min-width:0;min-height:36px;max-height:180px;padding:8px 5px;background:none;border:none;outline:none;resize:none;font-size:14px;line-height:1.6;overflow-y:auto}
#user-input::placeholder{color:var(--muted)}
#user-input:disabled{opacity:.6}
#mic-btn,#send-btn{width:36px;height:36px;min-width:36px;display:flex;align-items:center;justify-content:center;border:none;border-radius:11px;color:var(--accent);background:none;transition:.2s}
#send-btn.stop{color:var(--text);background:var(--surface-hover)}
#mic-btn:hover:not(:disabled),#send-btn:hover:not(:disabled){filter:brightness(1.3)}
#mic-btn:disabled{opacity:.4}
#mic-btn.listening{color:var(--danger);animation:mic 1.4s ease-in-out infinite}
@keyframes mic{0%,100%{opacity:1}50%{opacity:.45}}

/* SETTINGS */
.modal{position:fixed;inset:0;z-index:50;background:rgba(3,6,10,.6);display:flex;align-items:center;justify-content:center;padding:16px}
.modal-card{width:min(580px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:var(--side);border:var(--border);border-radius:14px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.modal-head,.modal-foot{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:var(--border)}
.modal-foot{justify-content:flex-end;gap:8px;border-bottom:none;border-top:var(--border)}
.modal-head h3{font-size:16px;font-weight:600}
.modal-body{overflow-y:auto;padding:4px 18px 8px}
.modal-body section{padding:14px 0;border-bottom:var(--border)}
.modal-body section:last-child{border-bottom:none}
.modal-body h4{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--muted2);margin-bottom:10px}
.field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px;font-size:13px;color:var(--muted)}
.field.check{flex-direction:row;align-items:center;gap:8px;color:var(--text)}
.field input:not([type=checkbox]):not([type=range]),.field select,.field textarea{width:100%;background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:8px 10px;font-size:13px;outline:none}
.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--accent)}
.field textarea{resize:vertical;min-height:80px}
.field input[type=checkbox]{accent-color:var(--accent);width:16px;height:16px}
.hint{font-size:12px;color:var(--muted2);margin:-4px 0 12px}
.key-row,.range-row,.btn-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.key-row input,.range-row input{flex:1}
.range-row input{accent-color:var(--accent)}
.range-val{min-width:40px;text-align:right;font-size:12px;color:var(--muted)}
.test-status{font-size:12px;color:var(--muted)}
.test-status.ok{color:var(--ok)}
.test-status.bad{color:var(--danger)}

/* RESPONSIVE */
@media (max-width:899px){
    .sidebar{position:fixed;top:0;bottom:0;left:0;z-index:40;box-shadow:8px 0 24px rgba(0,0,0,.4)}
    .sidebar.collapsed{width:260px;flex-basis:auto;padding:16px 10px;border-right:var(--border);transform:translateX(-105%);box-shadow:none}
    .home-fixed{padding:10px 14px}
    .page-inner{padding:20px 14px 40px}
    .chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-bottom:0}
    .chips::-webkit-scrollbar{display:none}
    .model-name{display:none}
    .message.user{max-width:88%}
    .composer{padding:4px 10px max(10px,env(safe-area-inset-bottom))}
    .viewer{padding:56px 12px}
    .viewer-prev,.viewer-next{top:auto;bottom:14px;margin-top:0}
}
@media (max-width:600px){
    .img-row{flex-direction:column;align-items:stretch}
    .reply-figure{flex:none;width:100%}
}
@media (prefers-reduced-motion:reduce){
    *{animation:none!important;transition:none!important}
}
